import assert from "node:assert/strict";
import { test } from "node:test";
import { getMissingMedicalFields } from "@/lib/patient-profile-validation";

test("getMissingMedicalFields accepts complete medical profile fields", () => {
  assert.deepEqual(getMissingMedicalFields({ speciality_id: "3", professional_id: "12", motif: "Suivi" }), []);
  assert.deepEqual(getMissingMedicalFields({ speciality_id: 1, professional_id: 2, motif: " Suivi " }), []);
});

test("getMissingMedicalFields flags empty, unknown and whitespace-only values", () => {
  assert.deepEqual(getMissingMedicalFields({ speciality_id: "", professional_id: "unknown", motif: "   " }), [
    "speciality_id",
    "professional_id",
    "motif",
  ]);
  assert.deepEqual(getMissingMedicalFields({}), ["speciality_id", "professional_id", "motif"]);
  assert.deepEqual(getMissingMedicalFields({ speciality_id: null, professional_id: undefined, motif: null }), [
    "speciality_id",
    "professional_id",
    "motif",
  ]);
});
