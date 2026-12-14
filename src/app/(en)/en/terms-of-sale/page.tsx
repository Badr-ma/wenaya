import SalesTermsPage, { salesTermsMetadata } from "@/components/legal/SalesTermsPage";

export const metadata = salesTermsMetadata("en");

export default function Page() {
  return <SalesTermsPage locale="en" />;
}
