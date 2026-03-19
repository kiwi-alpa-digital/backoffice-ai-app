import type { Metadata } from "next";
import { SharedLegalLayout } from "@/components/legal/shared-legal-layout";

export const metadata: Metadata = {
  title: "Política de Privacidad — Fia",
  description:
    "Política de privacidad de Fia. Responsable del tratamiento, finalidades, base legal, plazos de conservación, derechos ARCO y contacto.",
};

export default function PrivacidadLayout({ children }: { children: React.ReactNode }) {
  return <SharedLegalLayout>{children}</SharedLegalLayout>;
}
