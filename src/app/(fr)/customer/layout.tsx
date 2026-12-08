import LegalFooter from "@/components/legal/LegalFooter";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <LegalFooter locale="fr" />
    </>
  );
}
