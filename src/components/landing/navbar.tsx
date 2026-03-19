"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";

const navLinks = [
  { label: "Inicio", href: "#" },
  { label: "Precios", href: "#precios" },
  { label: "Cómo funciona", href: "#como-funciona" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar({ onOpenModal }: { onOpenModal: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [shrunk, setShrunk] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShrunk(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center w-full px-4 pt-4">
      <motion.div
        className="relative z-50 flex items-center justify-between px-6 py-3.5 w-full max-w-3xl"
        animate={{
          backgroundColor: shrunk ? "rgba(15, 23, 42, 0.9)" : "rgba(15, 23, 42, 0.8)",
          backdropFilter: shrunk ? "blur(20px)" : "blur(16px)",
          borderColor: shrunk ? "rgba(59, 130, 246, 0.15)" : "rgba(255, 255, 255, 0.08)",
          paddingTop: shrunk ? "10px" : "14px",
          paddingBottom: shrunk ? "10px" : "14px",
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        style={{
          borderRadius: "9999px",
          border: "1px solid",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255,255,255,0.05)",
        }}
      >
        {/* Logo */}
        <motion.div
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-2.5 cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          {/* Logo mark — gradient circle */}
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #1d4ed8, #14b8a6)" }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <rect x="2" y="3" width="14" height="12" rx="2" stroke="white" strokeWidth="1.5" />
              <path d="M5 7h8M5 10h5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="13" cy="10" r="1.5" fill="white" />
            </svg>
          </div>
          <span className="text-base font-bold text-white tracking-tight">Backoffice AI</span>
        </motion.div>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
          {navLinks.map((link) => (
            <motion.a
              key={link.label}
              href={link.href}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
              className="text-sm text-gray-400 hover:text-white transition-colors font-medium"
            >
              {link.label}
            </motion.a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="hidden md:block"
        >
          <button
            onClick={onOpenModal}
            className="flex items-center gap-2 px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-full transition-colors shadow-lg shadow-blue-600/25"
          >
            Empezar gratis
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </motion.div>

        {/* Mobile menu button */}
        <motion.button
          className="md:hidden flex items-center p-1"
          onClick={() => setIsOpen(true)}
          whileTap={{ scale: 0.9 }}
        >
          <Menu className="w-6 h-6 text-white" />
        </motion.button>
      </motion.div>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-[100] flex flex-col"
            style={{ background: "rgba(15, 23, 42, 0.98)" }}
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            {/* Close button */}
            <div className="flex justify-end px-6 pt-6">
              <motion.button
                className="p-2"
                onClick={() => setIsOpen(false)}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <X className="w-7 h-7 text-white" />
              </motion.button>
            </div>

            {/* Menu links */}
            <div className="flex flex-col gap-6 px-8 pt-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 + 0.1 }}
                  exit={{ opacity: 0, x: 30 }}
                >
                  <a
                    href={link.href}
                    className="text-2xl text-white font-semibold"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </a>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              exit={{ opacity: 0, y: 20 }}
              className="px-8 pt-10"
            >
              <button
                onClick={() => { setIsOpen(false); onOpenModal(); }}
                className="w-full flex items-center justify-center gap-2 py-4 bg-blue-600 text-white font-semibold rounded-full text-base"
              >
                Empezar gratis
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>

            {/* Logo at bottom */}
            <div className="mt-auto px-8 pb-10 flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #1d4ed8, #14b8a6)" }}>
                <svg width="14" height="14" viewBox="0 0 18 18" fill="none">
                  <rect x="2" y="3" width="14" height="12" rx="2" stroke="white" strokeWidth="1.5" />
                  <path d="M5 7h8M5 10h5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                  <circle cx="13" cy="10" r="1.5" fill="white" />
                </svg>
              </div>
              <span className="text-sm font-semibold text-gray-400">Backoffice AI</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
