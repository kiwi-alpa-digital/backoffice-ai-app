"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, X, Upload, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Hero } from "@/components/landing/animated-hero";
import { BentoFeatures } from "@/components/landing/bento-grid";
import { PricingSection } from "@/components/landing/pricing-section";
import { TestimonialsSection } from "@/components/landing/testimonials-section";
import { StepsSection } from "@/components/landing/steps-section";
import { FinalCTA } from "@/components/landing/final-cta";
import { Navbar } from "@/components/landing/navbar";
import { VideoDemoSection } from "@/components/landing/video-demo-section";

// ─── AnimatedOrbs ─────────────────────────────────────────────────────────────
function AnimatedOrbs() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
      <div className="bg-orb bg-orb-1 top-[-200px] left-[-100px] animate-float" />
      <div className="bg-orb bg-orb-2 bottom-[-150px] right-[-100px] animate-float" style={{animationDelay: "-3s"}} />
      <div className="bg-orb bg-orb-3 top-[40%] left-[60%] animate-float" style={{animationDelay: "-5s"}} />
    </div>
  );
}

// ─── ScrollProgress ────────────────────────────────────────────────────────────
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] z-[100] origin-left"
      style={{ scaleX: scrollYProgress, background: "linear-gradient(90deg, #7c3aed, #ec4899, #a78bfa)" }}
    />
  );
}

// ─── Modal ─────────────────────────────────────────────────────────────────────
function WaitlistModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setSubmitted(true);
        if (typeof window !== "undefined" && (window as any).fbq) {
          (window as any).fbq("track", "Lead");
        }
        setTimeout(() => { window.location.href = "/gracias-lista-espera.html"; }, 1200);
      }
    } catch (error) { console.error(error); }
    finally { setLoading(false); }
  };

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    if (open) document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, onClose]);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4" onClick={onClose}>
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            className="relative bg-gray-900 border border-white/10 rounded-2xl p-10 max-w-md w-full shadow-2xl">
            <button onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition">
              <X className="w-5 h-5" />
            </button>
            {!submitted ? (
              <>
                <div className="text-center mb-8">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary-600/20 border border-primary-500/30 rounded-full text-primary-400 text-xs font-medium mb-4">
                    <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75" /><span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500" /></span>
                    Beta — plazas limitadas
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Prueba tu primera factura</h3>
                  <p className="text-gray-400 text-sm">Sin coste. Sin compromiso. En 30 segundos.</p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@email.com" required autoFocus
                    className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 transition-all text-base" />
                  <Button type="submit" disabled={loading} className="w-full gap-2" size="lg">
                    {loading ? "Enviando..." : "Probar gratis →"}
                  </Button>
                </form>
                <p className="text-center text-gray-500 text-xs mt-5">Sin spam. Te avisamos cuando lancemos.</p>
              </>
            ) : (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8">
                <div className="text-5xl mb-4">🎉</div>
                <h3 className="text-2xl font-bold mb-2">¡Hecho!</h3>
                <p className="text-gray-400">Redirigiéndote...</p>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── FAQ Accordion ─────────────────────────────────────────────────────────────
function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const faqs = [
    { q: "¿Es seguro? ¿Qué pasa con mis datos?", a: "Tus datos están encriptados y nunca se comparten. Cumplimos con RGPD y la normativa española." },
    { q: "¿Funciona con cualquier factura?", a: "Sí. Autónomos, SL, empresas españolas y europeas. Si no la reconoce, te avisamos." },
    { q: "¿Tengo que instalar algo?", a: "No. Es 100% web. Móvil, tablet u ordenador. Solo un navegador." },
    { q: "¿Puedo probar antes de pagar?", a: "El plan Básico es gratis (10 facturas/mes). Profesional tiene 14 días de prueba." },
    { q: "¿Puedo cancelar cuando quiera?", a: "Sí. Sin permanencia. Cancela cuando quieras." },
    { q: "¿Con qué gestorías es compatible?", a: "A3, ContaPlus y Sage. Exporta al formato exacto que necesitan." },
  ];
  return (
    <section id="faq" className="py-24 bg-white/[0.01]">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Preguntas frecuentes</h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {faqs.map((faq, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }} viewport={{ once: true }}
              className="rounded-xl border border-white/[0.06] bg-white/[0.02] overflow-hidden">
              <button className="w-full flex items-center justify-between p-5 text-left font-medium text-sm"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}>
                {faq.q}
                <span className={`w-5 h-5 flex items-center justify-center text-gray-500 transition-transform text-xs ${openIndex === i ? "rotate-180" : ""}`}>↓</span>
              </button>
              {openIndex === i && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                  className="px-5 pb-5">
                  <p className="text-gray-500 leading-relaxed text-sm">{faq.a}</p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [waitlistCount] = useState(127);
  const { scrollY } = useScroll();
  const glowX = useTransform(scrollY, [0, 500], [0, 30]);
  const glowY = useTransform(scrollY, [0, 500], [0, -20]);

  return (
    <main className="min-h-screen bg-gray-900 overflow-x-hidden">
      <AnimatedOrbs />
      <ScrollProgress />
      <WaitlistModal open={modalOpen} onClose={() => setModalOpen(false)} />
      <Navbar onOpenModal={() => setModalOpen(true)} />

      {/* Hero */}
      <Hero onOpenModal={() => setModalOpen(true)} />

      {/* Video demo */}
      <VideoDemoSection />

      {/* How it works */}
      <StepsSection />

      <div className="divider-gradient max-w-4xl mx-auto" />

      {/* Bento Features */}
      <BentoFeatures />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Pricing */}
      <PricingSection />

      {/* FAQ */}
      <FAQSection />

      {/* Final CTA */}
      <FinalCTA onOpenModal={() => setModalOpen(true)} />

      {/* Marquee */}
      <section className="py-8 border-y border-white/[0.04]">
        <div className="marquee-container">
          <div className="marquee-content gap-16 items-center py-4">
            {["Compatible con A3", "Compatible con ContaPlus", "Compatible con Sage", "RGPD Compliant", "Certificado AEAT", "Encriptación 256-bit",
              "Compatible con A3", "Compatible con ContaPlus", "Compatible con Sage", "RGPD Compliant", "Certificado AEAT", "Encriptación 256-bit"].map((item, i) => (
              <span key={i} className="text-gray-500 text-sm font-medium whitespace-nowrap flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-500/50" />{item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-white/[0.06]">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-gray-600 text-sm">© 2026 Fia. Para autónomos españoles.</div>
          <div className="flex gap-6">
            <a href="/privacidad" className="text-gray-600 hover:text-white transition text-sm">Privacidad</a>
            <a href="/terminos" className="text-gray-600 hover:text-white transition text-sm">Términos</a>
            <a href="/contacto" className="text-gray-600 hover:text-white transition text-sm">Contacto</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
