import type { Metadata } from "next";
import { SharedLegalLayout } from "@/components/legal/shared-legal-layout";

export const metadata: Metadata = {
  title: "Contacto — Fia",
  description:
    "Ponte en contacto con el equipo de Fia. Resolvemos tus dudas sobre facturación, IA contable y gestión para autónomos.",
};

export default function ContactoLayout({ children }: { children: React.ReactNode }) {
  return <SharedLegalLayout>{children}</SharedLegalLayout>;
}
