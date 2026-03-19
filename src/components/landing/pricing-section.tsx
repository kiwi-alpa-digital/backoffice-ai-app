"use client";

import { Check, Minus, ArrowRight, PhoneCall } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Básico",
    price: "0€",
    period: "/mes",
    description: "Para probar sin compromiso.",
    cta: "Empezar gratis",
    variant: "outline" as const,
    features: [
      { text: "10 facturas/mes", included: true },
      { text: "Extracción básica", included: true },
      { text: "Exportación CSV", included: true },
      { text: "Soporte por email", included: true },
      { text: "IA avanzada", included: false },
      { text: "Dashboard gastos", included: false },
      { text: "Integración gestoría", included: false },
    ],
  },
  {
    name: "Profesional",
    price: "19€",
    period: "/mes",
    description: "Para autónomos quevan en serio.",
    cta: "Prueba 14 días",
    variant: "default" as const,
    featured: true,
    features: [
      { text: "Facturas ilimitadas", included: true },
      { text: "IA avanzada", included: true },
      { text: "Dashboard gastos", included: true },
      { text: "Integración gestoría", included: true },
      { text: "Exportación Excel/PDF", included: true },
      { text: "Soporte prioritario", included: true },
      { text: "Usuarios ilimitados", included: false },
    ],
  },
  {
    name: "Empresa",
    price: "49€",
    period: "/mes",
    description: "Para equipos y gestorías.",
    cta: "Contactar",
    variant: "outline" as const,
    features: [
      { text: "Todo en Profesional", included: true },
      { text: "Usuarios ilimitados", included: true },
      { text: "API completa", included: true },
      { text: "Facturación electrónica", included: true },
      { text: "Gestor de cuenta dedicado", included: true },
      { text: "Soporte 24/7", included: true },
      { text: "SSO", included: true },
    ],
  },
];

export function PricingSection() {
  return (
    <section id="precios" className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">Precios</Badge>
          <h2 className="text-3xl md:text-5xl tracking-tighter font-bold max-w-xl mx-auto mb-4">
            Precios claros
          </h2>
          <p className="text-lg leading-relaxed tracking-tight text-gray-400 max-w-xl mx-auto">
            Sin letra pequeña. Sin permanencia. Cancela cuando quieras.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-20">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl border p-8 transition-all ${
                plan.featured
                  ? "border-blue-600/60 bg-blue-950/30 shadow-xl shadow-blue-900/20"
                  : "border-white/[0.06] bg-white/[0.02]"
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="bg-blue-600 shadow-lg border-blue-500">⭐ Más elegido</Badge>
                </div>
              )}

              <div className="mb-6">
                <p className="text-sm text-gray-400 font-medium mb-2">{plan.name}</p>
                <div className="flex items-end gap-1">
                  <span className={`text-5xl font-bold tracking-tight ${plan.featured ? "shimmer-text" : "text-white"}`}>
                    {plan.price}
                  </span>
                  <span className="text-gray-500 mb-1">{plan.period}</span>
                </div>
                <p className="text-sm text-gray-500 mt-2">{plan.description}</p>
              </div>

              <Button
                variant={plan.variant}
                className={`w-full mb-8 gap-2 ${plan.featured ? "shadow-lg shadow-primary-600/20" : ""}`}
              >
                {plan.cta} <ArrowRight className="w-4 h-4" />
              </Button>

              <div className="space-y-3 flex-1">
                {plan.features.map((f) => (
                  <div key={f.text} className="flex items-center gap-3 text-sm">
                    <Check className={`w-4 h-4 flex-shrink-0 ${f.included ? "text-green-400" : "text-gray-700"}`} />
                    <span className={f.included ? "text-gray-300" : "text-gray-600"}>
                      {f.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Comparison table */}
        <div className="max-w-4xl mx-auto overflow-x-auto">
          <div className="min-w-[600px]">
            {/* Header */}
            <div className="grid grid-cols-4 gap-0 border-b border-white/10 pb-4 mb-4">
              <div className="col-span-1" />
              <div className="text-center text-sm font-medium text-gray-400">Básico</div>
              <div className="text-center text-sm font-medium text-primary-400">Profesional</div>
              <div className="text-center text-sm font-medium text-gray-400">Empresa</div>
            </div>

            {/* Rows */}
            {[
              { label: "Facturas/mes", basic: "10", pro: "Ilimitadas", ent: "Ilimitadas" },
              { label: "IA extracción", basic: "Básica", pro: "Avanzada", ent: "Avanzada" },
              { label: "Dashboard gastos", basic: false, pro: true, ent: true },
              { label: "Integración gestoría", basic: false, pro: true, ent: true },
              { label: "Exportación Excel/PDF", basic: false, pro: true, ent: true },
              { label: "API", basic: false, pro: false, ent: true },
              { label: "Usuarios", basic: "1", pro: "1", ent: "Ilimitados" },
              { label: "Soporte", basic: "Email", pro: "Prioritario", ent: "24/7" },
            ].map((row) => (
              <div key={row.label} className="grid grid-cols-4 gap-0 border-b border-white/[0.04] py-3">
                <div className="text-sm text-gray-400">{row.label}</div>
                {[
                  { v: row.basic, featured: false },
                  { v: row.pro, featured: true },
                  { v: row.ent, featured: false },
                ].map((cell, i) => (
                  <div key={i} className="flex justify-center items-center">
                    {typeof cell.v === "boolean" ? (
                      cell.v ? (
                        <Check className={`w-4 h-4 ${cell.featured ? "text-primary-400" : "text-green-400"}`} />
                      ) : (
                        <Minus className="w-4 h-4 text-gray-700" />
                      )
                    ) : (
                      <span className={`text-sm ${cell.featured ? "text-white font-medium" : "text-gray-400"}`}>
                        {cell.v}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
