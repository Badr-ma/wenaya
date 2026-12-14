import SalesTermsPage, { salesTermsMetadata } from "@/components/legal/SalesTermsPage";

export const metadata = salesTermsMetadata("fr");

export default function Page() {
  return <SalesTermsPage locale="fr" />;
}
