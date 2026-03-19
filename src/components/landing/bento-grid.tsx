"use client";

import { ReactNode } from "react";
import { ArrowRight, Shield, Brain, BarChart3, Globe, Zap, FileCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const BentoCard = ({
  name,
  className,
  Icon,
  description,
  cta,
}: {
  name: string;
  className?: string;
  Icon?: React.ComponentType<{ className?: string }>;
  description: string;
  cta?: string;
}) => (
  <div
    className={cn(
      "group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-blue-900/30 bg-blue-950/20 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-blue-700/50 hover:shadow-xl hover:shadow-blue-900/20",
      className
    )}
  >
    <div className="relative z-10 flex flex-col gap-6 h-full">
      <div>
        {Icon && (
          <div className="w-14 h-14 rounded-2xl bg-blue-900/40 border border-blue-700/30 flex items-center justify-center mb-5">
            <Icon className="w-7 h-7 text-blue-400" />
          </div>
        )}
        <h3 className="text-xl font-semibold text-white mb-3">{name}</h3>
        <p className="text-gray-400 leading-relaxed text-sm">{description}</p>
      </div>
      {cta && (
        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-auto">
          <Button variant="ghost" size="sm" className="gap-2 text-blue-400 hover:text-blue-300">
            {cta} <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      )}
    </div>
    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-blue-950/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
  </div>
);

const features = [
  {
    Icon: Brain,
    name: "IA que aprende de ti",
    description: "Cada corrección que haces mejora el modelo. La IA aprende tu plan de cuentas, tus proveedores favoritos y cómo categorizas cada gasto. Con el tiempo, apenas tendrás que revisar.",
    cta: "Saber más",
    className: "md:col-start-1 md:row-start-1",
  },
  {
    Icon: Shield,
    name: "Compatible con tu gestoría",
    description: "Exporta directamente a A3, ContaPlus y Sage. Los datos llegan en el formato exacto que espera tu software de siempre.",
    cta: "Ver integraciones",
    className: "md:col-start-2 md:row-start-1",
  },
  {
    Icon: FileCheck,
    name: "Lee cualquier factura",
    description: "Español, inglés, francés, alemán. Facturas de autónomos, SL, empresas europeas. Detección automática de idioma y formato.",
    cta: "Ver ejemplos",
    className: "md:col-start-3 md:row-start-1",
  },
  {
    Icon: BarChart3,
    name: "Know your numbers",
    description: "Dashboard en tiempo real con tus gastos por categoría, proveedor y mes. Sin hojas de cálculo. Sin exportar a Excel. Todo visto de un vistazo.",
    cta: "Explorar dashboard",
    className: "md:col-start-1 md:row-span-2 md:row-start-2",
  },
  {
    Icon: Globe,
    name: "Cumple normativa AEAT",
    description: "Compatible con FACTURA-e y todos los requisitos fiscales españoles. Siempre al día con la normativa de Hacienda.",
    cta: "Ver certificaciones",
    className: "md:col-start-2 md:row-start-2",
  },
  {
    Icon: Zap,
    name: "Gratis para siempre",
    description: "10 facturas al mes sin pagar nada. Sin tarjeta. Sin límite de tiempo. Si necesitas más, el plan Profesional son 19€/mes.",
    cta: "Empezar gratis",
    className: "md:col-start-3 md:row-start-2",
  },
];

export function BentoFeatures() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-900/50 to-gray-950" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-medium text-blue-400 mb-4 tracking-wider uppercase">Por qué Backoffice AI</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-white">
            Hecho para el autónomo <span className="shimmer-text">español</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Diseñado para la contabilidad española real. Sin complicaciones.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-auto">
          {features.map((feature) => (
            <BentoCard key={feature.name} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
