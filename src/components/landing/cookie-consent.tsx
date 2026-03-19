"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, BarChart2, Megaphone, ChevronDown, Check } from "lucide-react";

// ─── Types ─────────────────────────────────────────────────────────────────────

export type CookiePreferences = {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
};

export type Consent = "accepted" | "rejected" | "custom" | null;

const STORAGE_KEY = "bo_cookie_consent";

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useCookieConsent() {
  const [consent, setConsent] = useState<Consent>(null);
  const [preferences, setPreferences] = useState<CookiePreferences>({
    necessary: true,
    analytics: false,
    marketing: false,
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      setConsent(null);
      return;
    }
    try {
      const parsed = JSON.parse(stored) as {
        consent: Consent;
        preferences: CookiePreferences;
      };
      setConsent(parsed.consent);
      setPreferences(parsed.preferences);
    } catch {
      setConsent(null);
    }
  }, []);

  const saveConsent = (
    newConsent: Consent,
    newPreferences?: CookiePreferences
  ) => {
    const prefs = newPreferences ?? preferences;
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ consent: newConsent, preferences: prefs })
    );
    setConsent(newConsent);
    if (newPreferences) setPreferences(newPreferences);
  };

  const acceptAll = () => saveConsent("accepted", {
    necessary: true,
    analytics: true,
    marketing: true,
  });

  const rejectAll = () => saveConsent("rejected", {
    necessary: true,
    analytics: false,
    marketing: false,
  });

  const saveCustom = (prefs: CookiePreferences) =>
    saveConsent("custom", prefs);

  return {
    consent,
    preferences,
    mounted,
    acceptAll,
    rejectAll,
    saveCustom,
    hasConsented: consent !== null,
  };
}

// ─── Category config ───────────────────────────────────────────────────────────

const CATEGORIES: Array<{
  key: keyof CookiePreferences;
  label: string;
  description: string;
  icon: React.ReactNode;
  locked?: boolean;
}> = [
  {
    key: "necessary",
    label: "Cookies necesarias",
    description:
      "Imprescindibles para que la web funcione correctamente. No pueden desactivarse porque el servicio no funcionaría sin ellas (autenticación, seguridad, sesiones).",
    icon: <Shield className="w-4 h-4 text-blue-400" />,
    locked: true,
  },
  {
    key: "analytics",
    label: "Cookies analíticas",
    description:
      "Nos ayudan a entender cómo los usuarios interactúan con la plataforma para que podamos mejorar la experiencia. Usamos Google Analytics de forma anonimizada.",
    icon: <BarChart2 className="w-4 h-4 text-emerald-400" />,
  },
  {
    key: "marketing",
    label: "Cookies de marketing",
    description:
      "Se usan para mostrarte anuncios relevantes en otras plataformas y medir la eficacia de nuestras campañas. Incluyen Meta Pixel y pixel de LinkedIn.",
    icon: <Megaphone className="w-4 h-4 text-purple-400" />,
  },
];

// ─── CookieCategoryRow ─────────────────────────────────────────────────────────

function CookieCategoryRow({
  category,
  checked,
  onChange,
}: {
  category: (typeof CATEGORIES)[number];
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] transition-colors hover:border-white/[0.1]">
      <div className="mt-0.5 shrink-0">{category.icon}</div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-sm font-semibold text-white">{category.label}</span>
          {category.locked && (
            <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
              Siempre activas
            </span>
          )}
        </div>
        <p className="text-xs text-gray-400 leading-relaxed">{category.description}</p>
      </div>
      {/* Toggle */}
      <button
        role="switch"
        aria-checked={checked}
        onClick={() => !category.locked && onChange(!checked)}
        disabled={category.locked}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 ${
          checked ? "bg-blue-600" : "bg-white/10"
        } ${category.locked ? "opacity-60 cursor-not-allowed" : ""}`}
      >
        <span
          className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ${
            checked ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
}

// ─── SettingsModal ────────────────────────────────────────────────────────────

function SettingsModal({
  preferences,
  onChange,
  onAccept,
  onReject,
  onAcceptAll,
}: {
  preferences: CookiePreferences;
  onChange: (p: CookiePreferences) => void;
  onAccept: () => void;
  onReject: () => void;
  onAcceptAll: () => void;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onReject();
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.97 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="w-full max-w-lg bg-slate-900/95 border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
      >
        {/* Header */}
        <div className="px-6 pt-6 pb-4 border-b border-white/[0.06]">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-white">Configurar cookies</h2>
              <p className="text-xs text-gray-400 mt-0.5">
                Elige qué cookies quieres activar. Las necesarias no pueden desactivarse.
              </p>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="px-6 py-4 space-y-3 max-h-[60vh] overflow-y-auto">
          {CATEGORIES.map((cat) => (
            <CookieCategoryRow
              key={cat.key}
              category={cat}
              checked={preferences[cat.key]}
              onChange={(v) => onChange({ ...preferences, [cat.key]: v })}
            />
          ))}
        </div>

        {/* Cookie table accordion */}
        <div className="px-6 pb-2">
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 transition-colors mb-3"
          >
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
            />
            Ver tabla completa de cookies
          </button>
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <table className="w-full text-xs border border-white/[0.06] rounded-lg overflow-hidden mb-4">
                  <thead>
                    <tr className="bg-white/[0.03]">
                      <th className="text-left px-3 py-2 text-gray-400 font-medium">Nombre</th>
                      <th className="text-left px-3 py-2 text-gray-400 font-medium">Tipo</th>
                      <th className="text-left px-3 py-2 text-gray-400 font-medium">Duración</th>
                      <th className="text-left px-3 py-2 text-gray-400 font-medium">Propósito</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.04]">
                    <tr><td className="px-3 py-2 text-white font-mono">_ga</td><td className="px-3 py-2 text-gray-400">Analítica</td><td className="px-3 py-2 text-gray-400">2 años</td><td className="px-3 py-2 text-gray-400">Distingue usuarios</td></tr>
                    <tr><td className="px-3 py-2 text-white font-mono">_gid</td><td className="px-3 py-2 text-gray-400">Analítica</td><td className="px-3 py-2 text-gray-400">24h</td><td className="px-3 py-2 text-gray-400">Distingue usuarios</td></tr>
                    <tr><td className="px-3 py-2 text-white font-mono">_gat_*</td><td className="px-3 py-2 text-gray-400">Analítica</td><td className="px-3 py-2 text-gray-400">1 min</td><td className="px-3 py-2 text-gray-400">Rate limiting</td></tr>
                    <tr><td className="px-3 py-2 text-white font-mono">_fbp</td><td className="px-3 py-2 text-gray-400">Marketing</td><td className="px-3 py-2 text-gray-400">3 meses</td><td className="px-3 py-2 text-gray-400">Meta Pixel</td></tr>
                    <tr><td className="px-3 py-2 text-white font-mono">_gcl_*</td><td className="px-3 py-2 text-gray-400">Marketing</td><td className="px-3 py-2 text-gray-400">90 días</td><td className="px-3 py-2 text-gray-400">Google Ads</td></tr>
                    <tr><td className="px-3 py-2 text-white font-mono">li_fat_id</td><td className="px-3 py-2 text-gray-400">Marketing</td><td className="px-3 py-2 text-gray-400">30 días</td><td className="px-3 py-2 text-gray-400">LinkedIn Insight</td></tr>
                    <tr><td className="px-3 py-2 text-white font-mono">session_id</td><td className="px-3 py-2 text-gray-400">Necesaria</td><td className="px-3 py-2 text-gray-400">Sesión</td><td className="px-3 py-2 text-gray-400">Autenticación</td></tr>
                    <tr><td className="px-3 py-2 text-white font-mono">csrf_token</td><td className="px-3 py-2 text-gray-400">Necesaria</td><td className="px-3 py-2 text-gray-400">Sesión</td><td className="px-3 py-2 text-gray-400">Protección CSRF</td></tr>
                  </tbody>
                </table>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Actions */}
        <div className="px-6 pb-6 pt-2 flex flex-col sm:flex-row items-center gap-3">
          <button
            onClick={onReject}
            className="w-full sm:w-auto px-4 py-2.5 text-sm text-gray-400 hover:text-white border border-white/10 hover:border-white/20 rounded-lg transition-all"
          >
            Rechazar todo
          </button>
          <button
            onClick={onAccept}
            className="w-full sm:flex-1 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <Check className="w-4 h-4" />
            Guardar preferencias
          </button>
          <button
            onClick={onAcceptAll}
            className="w-full sm:w-auto text-xs text-gray-500 hover:text-gray-300 transition-colors"
          >
            Aceptar todo
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── CookieConsent ─────────────────────────────────────────────────────────────

export function CookieConsent({
  preferences,
  onAcceptAll,
  onRejectAll,
  onSaveCustom,
}: {
  preferences: CookiePreferences;
  onAcceptAll: () => void;
  onRejectAll: () => void;
  onSaveCustom: (p: CookiePreferences) => void;
}) {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [localPrefs, setLocalPrefs] = useState(preferences);

  // Sync when preferences change from outside
  useEffect(() => {
    setLocalPrefs(preferences);
  }, [preferences]);

  return (
    <>
      {/* Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed bottom-0 left-0 right-0 z-[150] px-4 pb-4 sm:pb-6"
      >
        <div className="max-w-3xl mx-auto">
          <div
            className="relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl"
            style={{
              background: "rgba(15, 23, 42, 0.95)",
              backdropFilter: "blur(20px)",
            }}
          >
            {/* Blue accent bar */}
            <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: "linear-gradient(90deg, #3b82f6, #14b8a6)" }} />

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 px-5 py-4">
              {/* Text */}
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white leading-relaxed">
                  Usamos cookies para mejorar tu experiencia, analizar el tráfico y mostrarte anuncios relevantes.{" "}
                  <a
                    href="/cookies"
                    className="text-blue-400 hover:text-blue-300 underline underline-offset-2 transition-colors"
                  >
                    Más información
                  </a>
                </p>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  onClick={onRejectAll}
                  className="px-4 py-2 text-xs text-gray-400 hover:text-white border border-white/10 hover:border-white/20 rounded-lg transition-all whitespace-nowrap"
                >
                  Rechazar
                </button>
                <button
                  onClick={() => setSettingsOpen(true)}
                  className="px-4 py-2 text-xs text-gray-300 hover:text-white border border-white/10 hover:border-white/20 rounded-lg transition-all whitespace-nowrap"
                >
                  Configurar
                </button>
                <button
                  onClick={onAcceptAll}
                  className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors shadow-lg shadow-blue-600/25 whitespace-nowrap"
                >
                  Aceptar todo
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Settings Modal */}
      <AnimatePresence>
        {settingsOpen && (
          <SettingsModal
            preferences={localPrefs}
            onChange={setLocalPrefs}
            onAccept={() => {
              onSaveCustom(localPrefs);
              setSettingsOpen(false);
            }}
            onReject={() => {
              onRejectAll();
              setSettingsOpen(false);
            }}
            onAcceptAll={() => {
              onAcceptAll();
              setSettingsOpen(false);
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
}
