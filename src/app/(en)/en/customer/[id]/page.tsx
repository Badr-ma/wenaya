import type { Metadata } from "next";
import PatientProfileForm from "@/components/patient-profile/PatientProfileForm";

export const metadata: Metadata = {
  title: "Edit a patient profile — Wenaya",
  robots: { index: false, follow: false },
};

export default async function EnglishEditPatientProfilePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ company?: string; company_id?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  const company = query.company || query.company_id || "1";
  return <PatientProfileForm mode="edit" profileId={id} locale="en" company={company} />;
}
