/**
 * Group Sessions API client — typed access to the Wenaya backend ACTIVE
 * group-appointment feed. Server-side only: consumed by SSR during
 * prerender/ISR, never by the browser directly.
 *
 * Transport handled by the shared server read client (`./api/client.ts`);
 * this module owns the endpoint constant, the domain types and the
 * envelope/paginator validation. The business rules (which slots are
 * listable) live in `./group-sessions-active.ts`.
 *
 * Endpoint: GET /api/v1/getAppointmentsGroupsWithPagination (Laravel 11
 * backend). Verified behavior (2026-09-10, see
 * `wenaya-group-sessions-api-contract.md` §4):
 *   - returns a Laravel paginator whose `data` holds PARENT programs, each
 *     embedding its `children[]` = currently-active dated slots
 *   - `page` is 1-based (paginator shows `current_page`/`last_page`/
 *     `per_page`/`total`); walk pages until the backend ends
 *   - response envelope: `{ error, message, data: Laravel paginator }`
 *   - all other group endpoints are NOT used here: bySlug is a dead route;
 *     byPracticeSlug is keyed by *company* slug; the flat feed
 *     (`getAllAppointmentsGroup`) is the alternate / validation source.
 */
import { wenayaApiGet } from "./api/client";
import type { LaravelEnvelope } from "./api/types";
import { withTransientRetry, RETRY_DELAY_MS } from "./api/retry";

/** Back-compat alias — the shared base owns env resolution (see client.ts). */

export const GROUP_SESSIONS_API_ENDPOINT = "/api/v1/getAppointmentsGroupsWithPagination";

/** Data Cache revalidation window for the active feed (20 seconds). */
export const GROUP_SESSIONS_API_REVALIDATE = 20;

export interface GroupSessionsFetchOptions {
  /** Bypass Next's Data Cache for the live browser-refresh endpoint. */
  fresh?: boolean;
}

/** Runaway guard when paging through the entire dataset. */
const MAX_FETCH_PAGES = 50;

export interface ApiGroupCompany {
  id?: number;
  slug?: string | null;
  name?: string | null;
}

export interface ApiGroupProfessional {
  id?: number;
  slug?: string | null;
  name?: string | null;
  /** User first name (verified present on the endpoint-2 programme records). */
  first_name?: string | null;
  /** User last name (verified present on the endpoint-2 programme records). */
  last_name?: string | null;
  /** User avatar URL when present (absolute storage URL). */
  avatar?: string | null;
}

export interface ApiGroupProgramChild {
  id: number;
  title: string | null;
  description: string | null;
  /** Program-event logo URL (children carry the same logo as their parent). */
  logo: string | null;
  parent: number | null;
  nbr_of_participants: number | null;
  capacity: number | null;
  event_key: string | null;
  event_slug: string | null;
  event_date: string | null;
  event_time: string | null;
  event_status: string | null;
  price: string | null;
  firstUseprice: string | null;
  duration: string | null;
}

export interface WorkshopSession {
  id: number;
  date: string;
  start_time: string;
  end_time: string;
}

export interface ApiGroupProgram extends ApiGroupProgramChild {
  /** Backend format; only the exact `workshop` value activates workshop rules. */
  format?: string;
  sessions?: WorkshopSession[];
  organizers?: ApiGroupProfessional[];
  company_id?: number;
  timezone?: string;
  /** May be absent for standalone classes; absence is not an explicit closure. */
  registration_open?: boolean;
  logo: string | null;
  professional?: ApiGroupProfessional | null;
  company?: ApiGroupCompany | null;
  /** Active dated slots belonging to this parent program. */
  children: ApiGroupProgramChild[];
}

/** Only a child record is a verified booking slot; parent and workshop schedule IDs are display data. */
export function findBookableGroupChild(program: ApiGroupProgram, slotId: number): ApiGroupProgramChild | null {
  if (program.format === "workshop") return null;
  return program.children.find((child) => child.id === slotId) ?? null;
}

export interface ApiGroupProgramsPaginator {
  current_page: number;
  data: ApiGroupProgram[];
  last_page: number;
  per_page: number;
  total: number;
  links: unknown[];
}

export type ApiGroupProgramsResponse = LaravelEnvelope<ApiGroupProgramsPaginator>;

function isValidPaginator(value: unknown): value is ApiGroupProgramsPaginator {
  if (!value || typeof value !== "object") return false;
  const p = value as Record<string, unknown>;
  return (
    Array.isArray(p.data) &&
    typeof p.current_page === "number" &&
    typeof p.last_page === "number" &&
    typeof p.total === "number"
  );
}

function isValidResponse(value: unknown): value is ApiGroupProgramsResponse {
  if (!value || typeof value !== "object") return false;
  const v = value as Record<string, unknown>;
  return v.error === false && isValidPaginator(v.data);
}

/** The backend's documented empty-feed signal is an HTTP 200 envelope. */
function isNoDataFoundResponse(value: unknown): boolean {
  if (!value || typeof value !== "object") return false;
  const v = value as Record<string, unknown>;
  return v.error === true && v.message === "no_data_found";
}

function emptyProgramsResponse(page: number): ApiGroupProgramsResponse {
  return {
    error: false,
    message: "",
    data: {
      current_page: page,
      last_page: page,
      per_page: 0,
      total: 0,
      data: [],
      links: [],
    },
  };
}

/**
 * Coerce a numeric field that may arrive as number OR numeric string, while
 * PRESERVING a real `0` (a count of zero registered participants is
 * meaningful). Returns null only for genuinely absent/unparseable values —
 * unlike `Number(v) || null`, which collapsed `0` → null.
 */
function toIntOrNull(value: unknown): number | null {
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  if (typeof value === "string" && value.trim() !== "") {
    const n = Number(value);
    return Number.isFinite(n) ? n : null;
  }
  return null;
}

/** Coerce one raw program row to the typed shape (defensive unions). */
function toProgram(value: Record<string, unknown>): ApiGroupProgram | null {
  // A row without a usable numeric id cannot be identified (slug, booking href
  // and slot selection all key on it). Drop it rather than coercing to `0`,
  // which would collide with every other malformed row and can resolve the
  // wrong program.
  const id = toIntOrNull(value.id);
  if (id === null) return null;
  const children = Array.isArray(value.children)
    ? value.children.filter(
        (c): c is Record<string, unknown> => Boolean(c) && typeof c === "object"
      )
    : [];
  const child = (c: Record<string, unknown>): ApiGroupProgramChild | null => {
    const childId = toIntOrNull(c.id);
    if (childId === null) return null;
    return {
      id: childId,
      title: typeof c.title === "string" ? c.title : null,
      description: typeof c.description === "string" ? c.description : null,
      logo: typeof c.logo === "string" ? c.logo : null,
      parent: toIntOrNull(c.parent),
      nbr_of_participants: toIntOrNull(c.nbr_of_participants),
      capacity: toIntOrNull(c.capacity),
      event_key: typeof c.event_key === "string" ? c.event_key : null,
      event_slug: typeof c.event_slug === "string" ? c.event_slug : null,
      event_date: typeof c.event_date === "string" ? c.event_date : null,
      event_time: typeof c.event_time === "string" ? c.event_time : null,
      event_status: typeof c.event_status === "string" ? c.event_status : null,
      price: typeof c.price === "string" ? c.price : null,
      firstUseprice: typeof c.firstUseprice === "string" ? c.firstUseprice : null,
      duration: typeof c.duration === "string" ? c.duration : null,
    };
  };

  const isWorkshop = value.format === "workshop";
  const sessions: WorkshopSession[] = isWorkshop && Array.isArray(value.sessions)
    ? value.sessions.flatMap((entry): WorkshopSession[] => {
        if (!entry || typeof entry !== "object") return [];
        const session = entry as Record<string, unknown>;
        const id = toIntOrNull(session.id);
        if (id === null || typeof session.date !== "string"
          || typeof session.start_time !== "string" || typeof session.end_time !== "string") return [];
        return [{ id, date: session.date, start_time: session.start_time, end_time: session.end_time }];
      })
    : [];

  return {
    ...(typeof value.format === "string" ? { format: value.format } : {}),
    ...(isWorkshop ? {
      sessions,
      organizers: Array.isArray(value.organizers) ? value.organizers.filter(person => person && typeof person === "object") as ApiGroupProfessional[] : [],
      company_id: toIntOrNull(value.company_id) ?? undefined,
      timezone: typeof value.timezone === "string" ? value.timezone : undefined,
    } : {}),
    ...(typeof value.registration_open === "boolean" ? { registration_open: value.registration_open } : {}),
    id,
    title: typeof value.title === "string" ? value.title : null,
    description: typeof value.description === "string" ? value.description : null,
    parent: toIntOrNull(value.parent),
    nbr_of_participants: toIntOrNull(value.nbr_of_participants),
    capacity: toIntOrNull(value.capacity),
    event_key: typeof value.event_key === "string" ? value.event_key : null,
    event_slug: typeof value.event_slug === "string" ? value.event_slug : null,
    event_date: typeof value.event_date === "string" ? value.event_date : null,
    event_time: typeof value.event_time === "string" ? value.event_time : null,
    event_status: typeof value.event_status === "string" ? value.event_status : null,
    price: typeof value.price === "string" || typeof value.price === "number" ? String(value.price) : null,
    firstUseprice: typeof value.firstUseprice === "string" ? value.firstUseprice : null,
    duration: typeof value.duration === "string" ? value.duration : null,
    logo: typeof value.logo === "string" ? value.logo : null,
    professional: value.professional && typeof value.professional === "object" ? value.professional as ApiGroupProfessional : null,
    company: value.company && typeof value.company === "object" ? value.company as ApiGroupCompany : null,
    children: children
      .map(child)
      .filter((c): c is ApiGroupProgramChild => c !== null),
  };
}

/**
 * Fetch a single 1-based page of parent group programs from the backend.
 * Throws on network error, non-2xx, or an unexpected payload shape.
 * Result is cached for `GROUP_SESSIONS_API_REVALIDATE` seconds (Data Cache).
 *
 * Transient transport failures (network reset, 5xx, timeout) are retried
 * once after `RETRY_DELAY_MS` (2 attempts total); shape-validation failures
 * are NOT retried — they indicate a contract change, not a blip.
 */
export async function fetchGroupProgramsPage(
  rawPage: number,
  options: GroupSessionsFetchOptions = {},
): Promise<ApiGroupProgramsResponse> {
  const page = Math.max(1, Math.trunc(rawPage) || 1);

  // Only the transport call is retried; payload-shape validation below is
  // deterministic and must fail fast on a contract change.
  const json = await withTransientRetry(
    () =>
      wenayaApiGet<unknown>(GROUP_SESSIONS_API_ENDPOINT, {
        query: { page },
        ...(options.fresh
          ? { cache: "no-store" as const }
          : { revalidate: GROUP_SESSIONS_API_REVALIDATE }),
      }),
    { delayMs: RETRY_DELAY_MS, attempts: options.fresh ? 1 : undefined }
  );

  // `wenayaApiGet` has already rejected non-2xx statuses. Only this exact
  // backend envelope means the public feed is empty; other error envelopes
  // and malformed payloads still fail validation below.
  if (isNoDataFoundResponse(json)) return emptyProgramsResponse(page);

  if (!isValidResponse(json)) {
    throw new Error("Unexpected Wenaya group-sessions API payload");
  }
  return json;
}

/**
 * Fetch the whole ACTIVE group-program set by walking every page until the
 * backend reports the end (current_page >= last_page). Each program embeds
 * its active children — no further request needed for the listing.
 */
let freshProgramsInFlight: Promise<ApiGroupProgram[]> | undefined;

export async function fetchGroupPrograms(
  options: GroupSessionsFetchOptions = {},
): Promise<ApiGroupProgram[]> {
  if (options.fresh && freshProgramsInFlight) return freshProgramsInFlight;

  const request = fetchGroupProgramsUnshared(options);
  if (!options.fresh) return request;

  freshProgramsInFlight = request;
  try {
    return await request;
  } finally {
    if (freshProgramsInFlight === request) freshProgramsInFlight = undefined;
  }
}

async function fetchGroupProgramsUnshared(
  options: GroupSessionsFetchOptions,
): Promise<ApiGroupProgram[]> {
  const programs: ApiGroupProgram[] = [];
  let page = 1;

  while (page <= MAX_FETCH_PAGES) {
    const res = await fetchGroupProgramsPage(page, options);
    for (const raw of res.data.data) {
      const program = toProgram(raw as unknown as Record<string, unknown>);
      if (program) programs.push(program);
    }
    if (res.data.data.length === 0) break;
    if (res.data.current_page >= res.data.last_page) break;
    page += 1;
  }

  return programs;
}
