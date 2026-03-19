"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import { AnimatedOrbs } from "@/components/landing/animated-orbs";

const navLinks = [
  { label: "Inicio", href: "/" },
  { label: "Precios", href: "/#precios" },
  { label: "Cómo funciona", href: "/#como-funciona" },
  { label: "FAQ", href: "/#faq" },
];

function LegalNavbar({ onOpenModal }: { onOpenModal: () => void }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center w-full px-4 pt-4">
      <motion.div
        className="relative z-50 flex items-center justify-between px-6 py-3.5 w-full max-w-3xl"
        animate={{
          backgroundColor: "rgba(15, 23, 42, 0.9)",
          backdropFilter: "blur(20px)",
          borderColor: "rgba(59, 130, 246, 0.15)",
          paddingTop: "10px",
          paddingBottom: "10px",
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        style={{
          borderRadius: "9999px",
          border: "1px solid",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255,255,255,0.05)",
        }}
      >
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #1d4ed8, #14b8a6)" }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <rect x="2" y="3" width="14" height="12" rx="2" stroke="white" strokeWidth="1.5" />
              <path d="M5 7h8M5 10h5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="13" cy="10" r="1.5" fill="white" />
            </svg>
          </div>
          <span className="text-base font-bold text-white tracking-tight">Fia</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
          {navLinks.map((link) => (
            <Link key={link.label} href={link.href}
              className="text-sm text-gray-400 hover:text-white transition-colors font-medium">
              {link.label}
            </Link>
          ))}
        </nav>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} className="hidden md:block">
          <button onClick={onOpenModal}
            className="flex items-center gap-2 px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-full transition-colors shadow-lg shadow-blue-600/25">
            Empezar gratis <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </motion.div>

        <button className="md:hidden flex items-center p-1" onClick={() => setIsOpen(true)}>
          <Menu className="w-6 h-6 text-white" />
        </button>
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <motion.div className="fixed inset-0 z-[100] flex flex-col"
            style={{ background: "rgba(15, 23, 42, 0.98)" }}
            initial={{ opacity: 0, x: "100%" }} animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }} transition={{ type: "spring", damping: 25, stiffness: 300 }}>
            <div className="flex justify-end px-6 pt-6">
              <button onClick={() => setIsOpen(false)} className="p-2"><X className="w-7 h-7 text-white" /></button>
            </div>
            <div className="flex flex-col gap-6 px-8 pt-8">
              {navLinks.map((link, i) => (
                <motion.div key={link.label} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 + 0.1 }}>
                  <Link href={link.href} className="text-2xl text-white font-semibold" onClick={() => setIsOpen(false)}>
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>
            <div className="px-8 pt-10">
              <button onClick={() => { setIsOpen(false); onOpenModal(); }}
                className="w-full flex items-center justify-center gap-2 py-4 bg-blue-600 text-white font-semibold rounded-full text-base">
                Empezar gratis <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-auto px-8 pb-10 flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #1d4ed8, #14b8a6)" }}>
                <svg width="14" height="14" viewBox="0 0 18 18" fill="none">
                  <rect x="2" y="3" width="14" height="12" rx="2" stroke="white" strokeWidth="1.5" />
                  <path d="M5 7h8M5 10h5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                  <circle cx="13" cy="10" r="1.5" fill="white" />
                </svg>
              </div>
              <span className="text-sm font-semibold text-gray-400">Fia</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function LegalFooter() {
  return (
    <footer className="py-8 border-t border-white/[0.06] mt-24">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-gray-600 text-sm">© 2026 Fia. Para autónomos españoles.</div>
        <div className="flex gap-6">
          <Link href="/privacidad" className="text-gray-600 hover:text-white transition text-sm">Privacidad</Link>
          <Link href="/terminos" className="text-gray-600 hover:text-white transition text-sm">Términos</Link>
          <Link href="/contacto" className="text-gray-600 hover:text-white transition text-sm">Contacto</Link>
        </div>
      </div>
    </footer>
  );
}

interface SharedLegalLayoutProps {
  children: React.ReactNode;
}

export function SharedLegalLayout({ children }: SharedLegalLayoutProps) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main className="min-h-screen bg-gray-900 overflow-x-hidden">
      <AnimatedOrbs />
      <LegalNavbar onOpenModal={() => setModalOpen(true)} />
      <LegalWaitlistModal open={modalOpen} onClose={() => setModalOpen(false)} />
      {children}
      <LegalFooter />
    </main>
  );
}

function LegalWaitlistModal({ open, onClose }: { open: boolean; onClose: () => void }) {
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
        setTimeout(() => { window.location.href = "/gracias"; }, 1200);
      }
    } catch (error) { console.error(error); }
    finally { setLoading(false); }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4" onClick={onClose}>
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            className="relative bg-gray-900 border border-white/10 rounded-2xl p-10 max-w-md w-full shadow-2xl">
            <button onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition">
              <X className="w-5 h-5" />
            </button>
            {!submitted ? (
              <>
                <div className="text-center mb-8">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-600/20 border border-blue-500/30 rounded-full text-blue-400 text-xs font-medium mb-4">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500" />
                    </span>
                    Beta — plazas limitadas
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Prueba tu primera factura</h3>
                  <p className="text-gray-400 text-sm">Sin coste. Sin compromiso. En 30 segundos.</p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@email.com" required autoFocus
                    className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all text-base" />
                  <button type="submit" disabled={loading}
                    className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-semibold rounded-xl transition-colors shadow-lg shadow-blue-600/25 text-base">
                    {loading ? "Enviando..." : "Probar gratis →"}
                  </button>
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
