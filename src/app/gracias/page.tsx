"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Menu, X, ArrowRight, Twitter, Linkedin, Copy, Check } from "lucide-react";
import { AnimatedOrbs } from "@/components/landing/animated-orbs";

function ConfettiPiece({ delay, x }: { delay: number; x: number }) {
  const colors = ["#3b82f6", "#14b8a6", "#8b5cf6", "#ec4899", "#06b6d4"];
  const color = colors[Math.floor(Math.random() * colors.length)];
  return (
    <motion.div
      initial={{ opacity: 1, y: -20, x: 0, rotate: 0 }}
      animate={{ opacity: 0, y: "100vh", x: x * 1.5, rotate: 360 }}
      transition={{ duration: 3 + Math.random() * 2, delay, ease: "easeIn" }}
      className="absolute top-0 w-2 h-2 rounded-sm"
      style={{ left: `${x}%`, backgroundColor: color }}
    />
  );
}

const navLinks = [
  { label: "Inicio", href: "/" },
  { label: "Precios", href: "/#precios" },
  { label: "Cómo funciona", href: "/#como-funciona" },
];

function GraciasNavbar({ onOpenModal }: { onOpenModal: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center w-full px-4 pt-4">
      <motion.div
        className="relative z-50 flex items-center justify-between px-6 py-3.5 w-full max-w-3xl"
        animate={{ backgroundColor: "rgba(15, 23, 42, 0.9)", backdropFilter: "blur(20px)", borderColor: "rgba(59, 130, 246, 0.15)", paddingTop: "10px", paddingBottom: "10px" }}
        transition={{ duration: 0.3 }}
        style={{ borderRadius: "9999px", border: "1px solid", boxShadow: "0 8px 32px rgba(0,0,0,0.3)" }}
      >
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, #1d4ed8, #14b8a6)" }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <rect x="2" y="3" width="14" height="12" rx="2" stroke="white" strokeWidth="1.5" />
              <path d="M5 7h8M5 10h5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="13" cy="10" r="1.5" fill="white" />
            </svg>
          </div>
          <span className="text-base font-bold text-white tracking-tight">Backoffice AI</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
          {navLinks.map((link) => (
            <Link key={link.label} href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors font-medium">{link.label}</Link>
          ))}
        </nav>
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} className="hidden md:block">
          <button onClick={onOpenModal} className="flex items-center gap-2 px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-full transition-colors shadow-lg shadow-blue-600/25">
            Empezar gratis <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </motion.div>
        <button className="md:hidden" onClick={() => setIsOpen(true)}><Menu className="w-6 h-6 text-white" /></button>
      </motion.div>
      <AnimatePresence>
        {isOpen && (
          <motion.div className="fixed inset-0 z-[100] flex flex-col" style={{ background: "rgba(15, 23, 42, 0.98)" }}
            initial={{ opacity: 0, x: "100%" }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: "100%" }}>
            <div className="flex justify-end px-6 pt-6"><button onClick={() => setIsOpen(false)}><X className="w-7 h-7 text-white" /></button></div>
            <div className="flex flex-col gap-6 px-8 pt-8">
              {navLinks.map((link, i) => (
                <motion.div key={link.label} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 + 0.1 }}>
                  <Link href={link.href} className="text-2xl text-white font-semibold" onClick={() => setIsOpen(false)}>{link.label}</Link>
                </motion.div>
              ))}
            </div>
            <div className="px-8 pt-10">
              <button onClick={() => { setIsOpen(false); onOpenModal(); }}
                className="w-full flex items-center justify-center gap-2 py-4 bg-blue-600 text-white font-semibold rounded-full text-base">
                Empezar gratis <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function WaitlistModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      const res = await fetch("/api/waitlist", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
      if (res.ok) { setSubmitted(true); setTimeout(() => { window.location.href = "/gracias"; }, 1200); }
    } catch (error) { console.error(error); }
    finally { setLoading(false); }
  };
  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4" onClick={onClose}>
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />
          <motion.div initial={{ opacity: 0, scale: 0.92, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.3 }} onClick={(e) => e.stopPropagation()}
            className="relative bg-gray-900 border border-white/10 rounded-2xl p-10 max-w-md w-full shadow-2xl">
            <button onClick={onClose} className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition"><X className="w-5 h-5" /></button>
            {!submitted ? (
              <>
                <div className="text-center mb-8">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-600/20 border border-blue-500/30 rounded-full text-blue-400 text-xs font-medium mb-4">
                    <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" /><span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500" /></span>
                    Beta — plazas limitadas
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Invita a un amigo y sube en la lista</h3>
                  <p className="text-gray-400 text-sm">Cada amigo que se apunte te da puntos extra para acceder antes.</p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="tu@email.com" required autoFocus
                    className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all text-base" />
                  <button type="submit" disabled={loading}
                    className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-semibold rounded-xl transition-colors shadow-lg shadow-blue-600/25 text-base">
                    {loading ? "Enviando..." : "Generar enlace de invitación →"}
                  </button>
                </form>
              </>
            ) : (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8">
                <div className="text-5xl mb-4">🎉</div>
                <h3 className="text-2xl font-bold mb-2">¡Enlace generado!</h3>
                <p className="text-gray-400">Compártelo para subir puestos.</p>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function InnerGracias() {
  const searchParams = useSearchParams();
  const positionParam = searchParams.get("pos");
  const position = positionParam ? parseInt(positionParam) : Math.floor(Math.random() * 401) + 100;

  const [modalOpen, setModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const shareTextTwitter = "He conseguido la posición " + position + " en la lista de espera de @BackofficeAI 🏆 La contabilidad con IA para autónomos suena brutal. ¡Pide acceso tú también! 👉";
  const shareTextLinkedIn = "Acabo de apuntarme a la lista de espera de Backoffice AI, una herramienta de contabilidad con IA para autónomos españoles. Ya estoy en la posición " + position + ". ¡Merece la pena echarle un vistazo!";

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.origin);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen bg-gray-900 overflow-x-hidden">
      <AnimatedOrbs />
      <GraciasNavbar onOpenModal={() => setModalOpen(true)} />
      <WaitlistModal open={modalOpen} onClose={() => setModalOpen(false)} />

      {/* Confetti */}
      {Array.from({ length: 50 }, (_, i) => (
        <ConfettiPiece key={i} delay={Math.random() * 0.8} x={Math.random() * 100} />
      ))}

      {/* Hero milestone */}
      <section className="pt-40 pb-16 px-4 relative">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8"
            style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.3)" }}
          >
            <span className="text-blue-400 text-sm font-medium">✅ Registro completo</span>
          </motion.div>

          {/* Big celebration emoji */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-7xl mb-6"
          >
            🎉
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight"
          >
            ¡Estás dentro!
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="text-gray-400 text-lg md:text-xl mb-12 max-w-lg mx-auto"
          >
            Te has registrado correctamente. Esto es lo que viene ahora.
          </motion.p>

          {/* Position card */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl p-8 md:p-12 mb-8 relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgba(30,64,175,0.5) 0%, rgba(13,148,136,0.4) 50%, rgba(30,64,175,0.5) 100%)",
              border: "1px solid rgba(59,130,246,0.3)",
              boxShadow: "0 0 80px rgba(59,130,246,0.15)",
            }}
          >
            {/* Glow orbs inside */}
            <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-20" style={{ background: "radial-gradient(circle, #3b82f6, transparent)" }} />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full opacity-20" style={{ background: "radial-gradient(circle, #14b8a6, transparent)" }} />

            <div className="relative z-10">
              <p className="text-blue-300 text-sm font-semibold uppercase tracking-widest mb-4">Tu posición en la lista</p>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="text-7xl md:text-9xl font-bold text-white leading-none mb-4"
                style={{ fontFamily: "var(--font-space-grotesk)", letterSpacing: "-0.04em" }}
              >
                #{position}
              </motion.div>
              <div className="h-px w-24 mx-auto mb-4" style={{ background: "linear-gradient(90deg, transparent, rgba(59,130,246,0.5), transparent)" }} />
              <p className="text-gray-300 text-sm">
                Acceso estimado: <span className="text-white font-semibold">Q2 2026</span>
              </p>
            </div>
          </motion.div>

          {/* What to expect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12"
          >
            {[
              { emoji: "📧", title: "Email de confirmación", desc: "Recibirás un email en tu bandeja de entrada confirmando tu plaza." },
              { emoji: "🔔", title: "Notificación prioritaria", desc: "Te avisaremos por email antes que nadie cuando abras plazas." },
              { emoji: "🚀", title: "Acceso ранний", desc: "Los primeros de la lista acceden antes y con condiciones especiales." },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-5 text-left"
              >
                <span className="text-2xl mb-3 block">{item.emoji}</span>
                <h3 className="text-white font-semibold text-sm mb-1">{item.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Share section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 md:p-8 mb-6"
          >
            <h2 className="text-white font-bold text-xl mb-1">🎯 Sube en la lista</h2>
            <p className="text-gray-500 text-sm mb-6">
              Invita a otros autónomos. Cada invitación te da puntos extra que te hacen subir puestos.
            </p>

            {/* Share buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-5">
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTextTwitter)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#1DA1F2]/20 border border-[#1DA1F2]/30 text-[#1DA1F2] hover:bg-[#1DA1F2]/30 transition-colors text-sm font-semibold"
              >
                <Twitter className="w-4 h-4" />
                Compartir en Twitter
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(typeof window !== "undefined" ? window.location.origin : "https://backofficeai.es")}&summary=${encodeURIComponent(shareTextLinkedIn)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0A66C2]/20 border border-[#0A66C2]/30 text-[#0A66C2] hover:bg-[#0A66C2]/30 transition-colors text-sm font-semibold"
              >
                <Linkedin className="w-4 h-4" />
                Compartir en LinkedIn
              </a>
            </div>

            {/* Copy link */}
            <button
              onClick={handleCopyLink}
              className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-gray-400 hover:text-white transition-colors text-sm border border-white/[0.08] hover:border-white/[0.15] w-full sm:w-auto"
            >
              {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
              {copied ? "¡Copiado!" : "Copiar enlace"}
            </button>
          </motion.div>

          {/* Invite friend CTA */}
          <motion.button
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => setModalOpen(true)}
            className="w-full flex items-center justify-center gap-3 px-8 py-4 rounded-2xl text-base font-semibold cursor-pointer transition-all"
            style={{
              background: "linear-gradient(135deg, rgba(139,92,246,0.3) 0%, rgba(236,72,153,0.3) 100%)",
              border: "1px solid rgba(139,92,246,0.3)",
            }}
          >
            <span>Invita a un amigo y sube en la lista →</span>
          </motion.button>

          {/* Back home */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.9 }}
            className="mt-10"
          >
            <Link href="/" className="text-gray-600 hover:text-gray-400 transition-colors text-sm">
              ← Volver al inicio
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-white/[0.06]">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-gray-600 text-sm">© 2026 Backoffice AI. Para autónomos españoles.</div>
          <div className="flex gap-6">
            <Link href="/privacidad" className="text-gray-600 hover:text-white transition text-sm">Privacidad</Link>
            <Link href="/terminos" className="text-gray-600 hover:text-white transition text-sm">Términos</Link>
            <Link href="/contacto" className="text-gray-600 hover:text-white transition text-sm">Contacto</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default function GraciasPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white">Cargando...</div>
      </main>
    }>
      <InnerGracias />
    </Suspense>
  );
}
