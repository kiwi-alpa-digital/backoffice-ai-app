import type { Metadata } from "next";
import Link from "next/link";
import { CookieManagerButton } from "./cookie-manager-button";

export const metadata: Metadata = {
  title: "Política de Cookies - Fia",
  description:
    "Información completa sobre las cookies que utiliza Fia, cómo las usamos y cómo puedes gestionarlas.",
};

export default function CookiesPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="border-b border-white/[0.06]">
        <div className="max-w-3xl mx-auto px-4 py-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #1d4ed8, #14b8a6)" }}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <rect x="2" y="3" width="14" height="12" rx="2" stroke="white" strokeWidth="1.5" />
                <path d="M5 7h8M5 10h5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="13" cy="10" r="1.5" fill="white" />
              </svg>
            </div>
            <span className="text-base font-bold text-white">Fia</span>
          </Link>
          <Link
            href="/"
            className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-1.5"
          >
            ← Volver al inicio
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-3xl mx-auto px-4 py-12">
        {/* Title */}
        <div className="mb-10">
          <div
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium mb-4"
            style={{
              background: "rgba(59, 130, 246, 0.1)",
              border: "1px solid rgba(59, 130, 246, 0.2)",
              color: "#60a5fa",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
            Legal
          </div>
          <h1 className="text-3xl font-bold text-white mb-3">Política de Cookies</h1>
          <p className="text-gray-400 text-sm">
            Última actualización: 19 de marzo de 2026. En cumplimiento con el RGPD (Reglamento General de Protección de Datos) y la Ley de Servicios de la Sociedad de la Información.
          </p>
        </div>

        {/* Index */}
        <nav className="mb-10 p-5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Índice</p>
          <ul className="space-y-1.5">
            {[
              ["1", "¿Qué son las cookies?"],
              ["2", "Tipos de cookies que usamos"],
              ["3", "Tabla completa de cookies"],
              ["4", "Cómo gestionar tus preferencias"],
              ["5", "Cookies de terceros"],
              ["6", "Actualizaciones de esta política"],
            ].map(([num, label]) => (
              <li key={num}>
                <a
                  href={`#seccion-${num}`}
                  className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
                >
                  {num}. {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Sections */}
        <div className="space-y-12">

          {/* 1. ¿Qué son las cookies? */}
          <section id="seccion-1">
            <h2 className="text-xl font-bold text-white mb-3">1. ¿Qué son las cookies?</h2>
            <p className="text-gray-300 leading-relaxed text-sm">
              Las cookies son pequeños archivos de texto que se almacenan en tu dispositivo (ordenador, tableta o móvil) cuando visitas una página web. Sirven para que el sitio recuerde tus preferencias, entienda cómo navegas y pueda ofrecerte una experiencia personalizada. También existen otras tecnologías similares como localStorage, sessionStorage o píxeles de seguimiento.
            </p>
          </section>

          {/* 2. Tipos de cookies */}
          <section id="seccion-2">
            <h2 className="text-xl font-bold text-white mb-3">2. Tipos de cookies que usamos</h2>
            <p className="text-gray-300 leading-relaxed text-sm mb-5">
              Utilizamos tres categorías de cookies. Solo las cookies estrictamente necesarias están activas por defecto; las demás requieren tu consentimiento explícito.
            </p>

            <div className="space-y-4">
              {[
                {
                  color: "#3b82f6",
                  label: "Cookies necesarias",
                  badge: "Siempre activas",
                  badgeColor: "#3b82f6",
                  desc: "Son esenciales para que la web funcione correctamente. No requieren tu consentimiento porque el servicio no podría prestarse sin ellas. Incluyen la gestión de sesiones, autenticación, seguridad (protección CSRF) y preferencias básicas.",
                  examples: "Gestión de sesión, token CSRF, preferencias de idioma",
                },
                {
                  color: "#10b981",
                  label: "Cookies analíticas",
                  badge: "Requieren consentimiento",
                  badgeColor: "#10b981",
                  desc: "Nos ayudan a entender cómo los usuarios interactúan con Fia para que podamos mejorar la plataforma. Los datos se procesan de forma anonimizada siempre que es posible.",
                  examples: "Google Analytics (anonimizado), LinkedIn Insight Tag",
                },
                {
                  color: "#a855f7",
                  label: "Cookies de marketing",
                  badge: "Requieren consentimiento",
                  badgeColor: "#a855f7",
                  desc: "Se usan para mostrarte anuncios personalizados en otras plataformas (Meta, Google Ads) y medir la eficacia de nuestras campañas. También permiten retargeting.",
                  examples: "Meta Pixel, Google Ads Conversion, LinkedIn Matched Audiences",
                },
              ].map((cat) => (
                <div
                  key={cat.label}
                  className="p-5 rounded-xl bg-white/[0.03] border border-white/[0.06]"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ background: cat.color }}
                    />
                    <span className="text-sm font-semibold text-white">{cat.label}</span>
                    <span
                      className="text-[10px] font-medium px-1.5 py-0.5 rounded-full"
                      style={{
                        background: `${cat.badgeColor}15`,
                        border: `1px solid ${cat.badgeColor}30`,
                        color: cat.badgeColor,
                      }}
                    >
                      {cat.badge}
                    </span>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed mb-3">{cat.desc}</p>
                  <p className="text-xs text-gray-500">
                    <span className="font-medium text-gray-400">Ejemplos: </span>
                    {cat.examples}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 3. Tabla completa */}
          <section id="seccion-3">
            <h2 className="text-xl font-bold text-white mb-3">3. Tabla completa de cookies</h2>
            <div className="overflow-x-auto rounded-xl border border-white/[0.06]">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-white/[0.06] bg-white/[0.02]">
                    <th className="text-left px-4 py-3 text-gray-400 font-medium">Nombre</th>
                    <th className="text-left px-4 py-3 text-gray-400 font-medium">Categoría</th>
                    <th className="text-left px-4 py-3 text-gray-400 font-medium">Duración</th>
                    <th className="text-left px-4 py-3 text-gray-400 font-medium">Proveedor</th>
                    <th className="text-left px-4 py-3 text-gray-400 font-medium">Propósito</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.04]">
                  {[
                    // Necessary
                    ["session_id", "Necesaria", "Sesión", "Fia", "Autenticación y seguridad de la sesión"],
                    ["csrf_token", "Necesaria", "Sesión", "Fia", "Protección contra ataques CSRF"],
                    ["preferences", "Necesaria", "30 días", "Fia", "Guardar preferencias del usuario"],
                    ["consent_version", "Necesaria", "1 año", "Fia", "Recordar versión del consentimiento aceptada"],
                    // Analytics
                    ["_ga", "Analítica", "2 años", "Google Analytics", "Distingue usuarios únicos (anonimizada)"],
                    ["_gid", "Analítica", "24 horas", "Google Analytics", "Distingue usuarios (anonimizada)"],
                    ["_gat_*", "Analítica", "1 minuto", "Google Analytics", "Limitación de tasa de solicitudes"],
                    ["_gat", "Analítica", "1 minuto", "Google Analytics", "Limitación de tasa de solicitudes"],
                    ["li_fat_id", "Analítica", "30 días", "LinkedIn", "LinkedIn Insight Tag (anonimizada)"],
                    // Marketing
                    ["_fbp", "Marketing", "3 meses", "Meta", "Meta Pixel — seguimiento de conversiones"],
                    ["_gcl_*", "Marketing", "90 días", "Google Ads", "Conversiones y remarketing"],
                    ["_gcl_au", "Marketing", "90 días", "Google Ads", "Conocimiento del cliente potenciales"],
                    ["li_mc_*", "Marketing", "6 meses", "LinkedIn", "LinkedIn Matched Audiences"],
                    ["bcookie", "Marketing", "1 año", "LinkedIn", "Recordar sesión en LinkedIn"],
                    ["bscookie", "Marketing", "1 año", "LinkedIn", "Seguridad de sesión en LinkedIn"],
                  ].map(([name, cat, dur, prov, purp]) => (
                    <tr key={name} className="hover:bg-white/[0.02] transition-colors">
                      <td className="px-4 py-3 font-mono text-white">{name}</td>
                      <td className="px-4 py-3">
                        <span
                          className="text-[10px] font-medium px-1.5 py-0.5 rounded-full"
                          style={{
                            background:
                              cat === "Necesaria"
                                ? "rgba(59,130,246,0.1)"
                                : cat === "Analítica"
                                ? "rgba(16,185,129,0.1)"
                                : "rgba(168,85,247,0.1)",
                            color:
                              cat === "Necesaria"
                                ? "#60a5fa"
                                : cat === "Analítica"
                                ? "#34d399"
                                : "#c084fc",
                            border: `1px solid ${
                              cat === "Necesaria"
                                ? "rgba(59,130,246,0.2)"
                                : cat === "Analítica"
                                ? "rgba(16,185,129,0.2)"
                                : "rgba(168,85,247,0.2)"
                            }`,
                          }}
                        >
                          {cat}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-400">{dur}</td>
                      <td className="px-4 py-3 text-gray-400">{prov}</td>
                      <td className="px-4 py-3 text-gray-400">{purp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 4. Cómo gestionar */}
          <section id="seccion-4">
            <h2 className="text-xl font-bold text-white mb-3">4. Cómo gestionar tus preferencias</h2>
            <p className="text-gray-300 leading-relaxed text-sm mb-4">
              Puedes aceptar, rechazar o configurar las cookies en cualquier momento desde el banner de cookies que aparece al acceder a la web. También puedes cambiar tus preferencias aquí:
            </p>
            <div className="flex flex-wrap gap-3 mb-5">
              <CookieManagerButton />
              <a
                href="https://www.google.com/settings/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-sm text-gray-300 border border-white/10 hover:border-white/20 rounded-lg transition-all"
              >
                Desactivar Google Analytics ↗
              </a>
              <a
                href="https://www.facebook.com/help/contact/309813398257860"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-sm text-gray-300 border border-white/10 hover:border-white/20 rounded-lg transition-all"
              >
                Desactivar Meta Pixel ↗
              </a>
            </div>
            <p className="text-gray-500 text-xs">
              También puedes desactivar las cookies desde la configuración de tu navegador (Chrome, Firefox, Safari, Edge...). Consulta la documentación de tu navegador para saber cómo hacerlo. Ten en cuenta que bloquear cookies necesarias puede afectar al funcionamiento de la plataforma.
            </p>
          </section>

          {/* 5. Cookies de terceros */}
          <section id="seccion-5">
            <h2 className="text-xl font-bold text-white mb-3">5. Cookies de terceros</h2>
            <p className="text-gray-300 leading-relaxed text-sm mb-4">
              Fia utiliza servicios de terceros que también instalan cookies en tu dispositivo. Estos son los terceros involved:
            </p>
            <div className="space-y-3">
              {[
                {
                  name: "Google LLC",
                  policy: "https://policies.google.com/technologies/cookies",
                  desc: "Google Analytics (anonimizado) y Google Ads para análisis y remarketing.",
                },
                {
                  name: "Meta Platforms, Inc.",
                  policy: "https://www.facebook.com/privacy/policies/cookies",
                  desc: "Meta Pixel para seguimiento de conversiones y publicidad en Facebook e Instagram.",
                },
                {
                  name: "LinkedIn Corporation",
                  policy: "https://www.linkedin.com/legal/cookie-policy",
                  desc: "LinkedIn Insight Tag para análisis y audiencias personalizadas.",
                },
              ].map((third) => (
                <div key={third.name} className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <p className="text-sm font-semibold text-white mb-1">{third.name}</p>
                  <p className="text-xs text-gray-400 mb-2">{third.desc}</p>
                  <a
                    href={third.policy}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    Política de cookies → {third.policy}
                  </a>
                </div>
              ))}
            </div>
          </section>

          {/* 6. Actualizaciones */}
          <section id="seccion-6">
            <h2 className="text-xl font-bold text-white mb-3">6. Actualizaciones de esta política</h2>
            <p className="text-gray-300 leading-relaxed text-sm">
              Podemos actualizar esta política periódicamente para reflejar cambios en nuestras prácticas de cookies, requisitos legales o mejoras en la plataforma. Cuando hagamos cambios significativos, te notificaremos mediante el banner de cookies o un aviso en la plataforma. Te recomendamos revisar esta página regularmente.
            </p>
          </section>

          {/* Contact */}
          <section className="p-6 rounded-xl bg-blue-600/10 border border-blue-500/20">
            <h2 className="text-base font-bold text-white mb-2">¿Tienes preguntas?</h2>
            <p className="text-sm text-gray-300 mb-3">
              Si tienes cualquier duda sobre cómo usamos las cookies o sobre tus derechos en materia de protección de datos, contacta con nosotros.
            </p>
            <a
              href="mailto:privacidad@backofficeai.com"
              className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
            >
              privacidad@backofficeai.com
            </a>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 py-8 border-t border-white/[0.06]">
        <div className="max-w-3xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-gray-600 text-sm">© 2026 Fia. Para autónomos españoles.</div>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-gray-600 hover:text-white transition text-sm">Privacidad</Link>
            <Link href="/cookies" className="text-gray-600 hover:text-white transition text-sm">Cookies</Link>
            <Link href="/" className="text-gray-600 hover:text-white transition text-sm">Términos</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
