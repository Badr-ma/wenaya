export const PRIVACY_SECTION_KEYS = [
  "intro", "collectedData", "purposes", "legalBasis", "sharing", "security",
  "retention", "rights", "cookies", "policyChanges", "contactConf",
] as const;

/** Pair every localized heading with its own content, including the legal-basis section. */
export function getPrivacySections(headings: readonly string[], content: Record<string, string>) {
  return PRIVACY_SECTION_KEYS.map((key, index) => ({ key, title: headings[index], body: content[key] }));
}
