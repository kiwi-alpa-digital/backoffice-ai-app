import type { Metadata } from "next";
import { SharedLegalLayout } from "@/components/legal/shared-legal-layout";

export const metadata: Metadata = {
  title: "Términos y Condiciones — Fia",
  description:
    "Términos y condiciones de uso de Fia. Objeto, aceptación, uso del servicio, propiedad intelectual, limitaciones y modificaciones.",
};

export default function TerminosLayout({ children }: { children: React.ReactNode }) {
  return <SharedLegalLayout>{children}</SharedLegalLayout>;
}
