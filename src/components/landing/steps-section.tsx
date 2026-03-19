"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Check, ArrowRight, Zap } from "lucide-react";

const steps = [
  {
    num: "01",
    title: "Sube la factura",
    desc: "15 segundos. Foto desde el móvil, PDF o arrástralo. La IA detecta automáticamente proveedor, importe, IVA y más.",
  },
  {
    num: "02",
    title: "La IA trabaja",
    desc: "Procesa, categoriza según tu plan de cuentas y prepara todo para tu gestoría. Aprende de cada corrección.",
  },
  {
    num: "03",
    title: "Tú solo apruebas",
    desc: "Revisa con un click. Confirma. Se envía automáticamente a tu software de contabilidad. Hecho.",
  },
];

const invoiceLines = [
  { desc: "Diseño web mensual", amount: "850,00 €", category: "Marketing", highlight: true },
  { desc: "Hosting y dominio", amount: "29,90 €", category: "Infraestructura", highlight: true },
  { desc: "Licencia Canva Pro", amount: "12,99 €", category: "Herramientas", highlight: false },
  { desc: "Desplazamientos cliente XYZ", amount: "67,40 €", category: "Gastos", highlight: false },
  { desc: "Asesoramiento fiscal", amount: "250,00 €", category: "Servicios", highlight: true },
];

// Animated invoice document
function InvoiceDoc({ phase }: { phase: number }) {
  return (
    <div className="relative">
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden w-[300px]">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-800 to-blue-900 px-4 py-3">
          <div className="flex justify-between items-center">
            <div>
              <div className="text-white font-bold text-base">Factura</div>
              <div className="text-blue-200 text-[10px]">#2024-0891 · 15/03/2024</div>
            </div>
            <div className="text-right">
              <div className="text-white font-semibold text-xs">Tu Empresa S.L.</div>
              <div className="text-blue-200 text-[10px]">ES12345678A · Madrid</div>
            </div>
          </div>
        </div>
        {/* Meta */}
        <div className="px-4 py-2 border-b border-gray-100 flex gap-4">
          <div>
            <div className="text-gray-400 text-[9px] uppercase tracking-wider">Fecha</div>
            <div className="text-gray-800 text-[11px] font-medium">15/03/2024</div>
          </div>
          <div>
            <div className="text-gray-400 text-[9px] uppercase tracking-wider">Vto.</div>
            <div className="text-gray-800 text-[11px] font-medium">15/04/2024</div>
          </div>
          <div>
            <div className="text-gray-400 text-[9px] uppercase tracking-wider">Estado</div>
            <div className="text-green-700 text-[11px] font-medium flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500" /> Pendiente pago
            </div>
          </div>
        </div>
        {/* Line items */}
        <div className="px-4 py-2 space-y-1.5">
          {invoiceLines.map((line, i) => {
            const visible = phase >= 1;
            const categorized = phase >= 2;
            const confirmed = phase >= 3;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -12 }}
                animate={visible ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
                transition={{ delay: i * 0.2, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className={`flex justify-between items-center py-1.5 border-b border-gray-50 rounded px-1 -mx-1 transition-colors ${
                  confirmed ? "bg-green-50" : ""
                }`}
              >
                <div className="flex items-center gap-1.5 flex-wrap">
                  {categorized && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={categorized ? { scale: 1 } : { scale: 0 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className={`text-[9px] px-1.5 py-0.5 rounded font-medium ${
                        line.highlight ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {line.category}
                    </motion.span>
                  )}
                  <span className={`text-[11px] ${confirmed ? "text-green-800 font-medium" : "text-gray-700"}`}>
                    {line.desc}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  {confirmed && <Check className="w-3 h-3 text-green-500" />}
                  <span className={`text-[11px] font-mono ${confirmed ? "text-green-700" : "text-gray-600"}`}>
                    {line.amount}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
        {/* Footer */}
        <div className="px-4 py-2.5 bg-blue-900/90 flex justify-between items-center">
          <div>
            <div className="text-[9px] text-blue-200 uppercase tracking-wider">Total IVA incl.</div>
            <div className="text-base font-bold text-green-300">✓ Procesado</div>
          </div>
          <div className="text-right">
            <span className="text-[10px] text-green-400 font-medium flex items-center gap-1">
              <Check className="w-3 h-3" /> Enviado a gestoría
            </span>
          </div>
        </div>
      </div>
      {/* Glow behind */}
      <div className="absolute -inset-6 bg-gradient-to-r from-blue-500/10 to-teal-500/10 rounded-3xl blur-xl -z-10" />
    </div>
  );
}

// Single step card
function StepCard({ step, index }: { step: typeof steps[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex gap-4 p-5 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors"
    >
      {/* Left accent bar */}
      <div className="absolute left-0 top-4 bottom-4 w-0.5 rounded-full bg-gradient-to-b from-blue-500/60 to-transparent" />

      <div className="w-11 h-11 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center font-bold text-blue-400 text-sm flex-shrink-0">
        {step.num}
      </div>

      <div className="pt-0.5">
        <h3 className="text-base font-semibold text-white mb-1">{step.title}</h3>
        <p className="text-gray-500 text-xs leading-relaxed">{step.desc}</p>
      </div>
    </motion.div>
  );
}

export function StepsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const phase0to1 = useTransform(scrollYProgress, [0.08, 0.25], [0, 1]);
  const phase1to2 = useTransform(scrollYProgress, [0.25, 0.45], [0, 1]);
  const phase2to3 = useTransform(scrollYProgress, [0.45, 0.65], [0, 1]);

  const [p0, setP0] = [0, () => {}];
  const [p1, setP1] = [0, () => {}];
  const [p2, setP2] = [0, () => {}];

  // We use a trick: show the invoice once when scrolling into view
  // and advance the phase based on scroll position
  const containerPhase = useTransform(scrollYProgress, [0.05, 0.2, 0.4, 0.6], [0, 1, 2, 3]);

  return (
    <section ref={sectionRef} id="como-funciona" className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px]">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-600/8 to-transparent rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="inline-block text-sm font-medium text-blue-400 mb-4 tracking-wider uppercase">
            Así funciona
          </span>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-4 text-white">
            Listo en <span className="shimmer-text">3 pasos</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-md mx-auto">
            Sin formación. Sin curva de aprendizaje. Mira cómo funciona.
          </p>
        </motion.div>

        {/* Main content */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-16 lg:gap-24">

          {/* LEFT: Single confirmed invoice */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="flex-shrink-0"
          >
            <InvoiceDoc phase={3} />
          </motion.div>

          {/* RIGHT: Steps */}
          <div className="flex flex-col gap-5 max-w-md w-full">
            {steps.map((step, i) => (
              <StepCard key={step.num} step={step} index={i} />
            ))}

            {/* CTA */}
            <motion.button
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-2 flex items-center justify-center gap-2 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-colors shadow-lg shadow-blue-600/25"
            >
              <Zap className="w-4 h-4" />
              Ver demo en directo — 30 segundos
            </motion.button>
          </div>
        </div>

        {/* Bottom flow */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-20 flex flex-wrap items-center justify-center gap-3"
        >
          {steps.map((step, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl border border-white/5 bg-white/[0.02]">
                <Check className="w-4 h-4 text-blue-400" />
                <span className="text-gray-300 text-sm font-medium">{step.title}</span>
              </div>
              {i < 2 && <ArrowRight className="w-4 h-4 text-gray-600" />}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
