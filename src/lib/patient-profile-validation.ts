export type MedicalProfileFields = {
  speciality_id?: unknown;
  professional_id?: unknown;
  motif?: unknown;
};

export function getMissingMedicalFields(fields: MedicalProfileFields): string[] {
  const missing: string[] = [];
  const specialty = fields.speciality_id == null ? "" : String(fields.speciality_id).trim();
  const professional = fields.professional_id == null ? "" : String(fields.professional_id).trim();
  const motif = fields.motif == null ? "" : String(fields.motif).trim();
  if (!specialty) missing.push("speciality_id");
  if (!professional || professional === "unknown") missing.push("professional_id");
  if (!motif) missing.push("motif");
  return missing;
}
