import type { Metadata } from "next";
import PatientProfileForm from "@/components/patient-profile/PatientProfileForm";

export const metadata: Metadata = {
  title: "Create a patient profile — Wenaya",
  robots: { index: false, follow: false },
};

export default async function EnglishPersonalInfoPage({ searchParams }: { searchParams: Promise<{ company?: string; company_id?: string }> }) {
  const params = await searchParams;
  const company = params.company || params.company_id || "1";
  return <PatientProfileForm mode="create" locale="en" company={company} />;
}
