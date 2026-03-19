import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de Privacidad - Backoffice AI",
  description:
    "Cómo Backoffice AI protege tus datos personales en cumplimiento con el RGPD. Información sobre el tratamiento de datos de autónomos españoles.",
};

export default function PrivacyPage() {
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
            <span className="text-base font-bold text-white">Backoffice AI</span>
          </Link>
          <Link
            href="/"
            className="text-sm text-gray-400 hover:text-white transition-colors"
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
          <h1 className="text-3xl font-bold text-white mb-3">Política de Privacidad</h1>
          <p className="text-gray-400 text-sm">
            Última actualización: 19 de marzo de 2026. Responsable del tratamiento: Backoffice AI, S.L.
          </p>
        </div>

        {/* Index */}
        <nav className="mb-10 p-5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Índice</p>
          <ul className="space-y-1.5">
            {[
              ["1", "Responsable del tratamiento"],
              ["2", "Datos que recolhemos"],
              ["3", "Finalidades y base legal"],
              ["4", "Cookies y tecnologías de seguimiento"],
              ["5", "Cómo compartimos tus datos"],
              ["6", "Conservación de datos"],
              ["7", "Tus derechos (RGPD)"],
              ["8", "Seguridad"],
              ["9", "Contacto"],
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

        <div className="space-y-12">

          {/* 1. Responsable */}
          <section id="seccion-1">
            <h2 className="text-xl font-bold text-white mb-3">1. Responsable del tratamiento</h2>
            <div className="p-5 rounded-xl bg-white/[0.03] border border-white/[0.06] space-y-2 text-sm">
              <p><span className="text-gray-400">Empresa:</span> <span className="text-white font-medium">Backoffice AI, S.L.</span></p>
              <p><span className="text-gray-400">NIF:</span> <span className="text-white font-mono">B-XXXXXXX</span></p>
              <p><span className="text-gray-400">Dirección:</span> <span className="text-white">Madrid, España</span></p>
              <p><span className="text-gray-400">Email:</span> <span className="text-white">privacidad@backofficeai.com</span></p>
              <p><span className="text-gray-400">Delegado de Protección de Datos:</span> <span className="text-white">dpo@backofficeai.com</span></p>
            </div>
          </section>

          {/* 2. Datos */}
          <section id="seccion-2">
            <h2 className="text-xl font-bold text-white mb-3">2. Datos que recolhemos</h2>
            <p className="text-gray-300 text-sm mb-4">Recogemos únicamente los datos necesarios para prestarte el servicio de contabilidad con IA. No vendemos tus datos a terceros.</p>
            <div className="space-y-3">
              {[
                { cat: "Datos de cuenta", items: "Nombre, email, contraseña (encriptada), empresa, NIF/CIF" },
                { cat: "Datos fiscales", items: "Facturas, receipts, datos de contabilidad que subes a la plataforma" },
                { cat: "Datos de uso", items: "IP, navegador, páginas visitadas, acciones realizadas (anonimizadas)" },
                { cat: "Datos de comunicación", items: "Emails y chats de soporte" },
              ].map(({ cat, items }) => (
                <div key={cat} className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <p className="text-sm font-semibold text-white mb-1">{cat}</p>
                  <p className="text-xs text-gray-400">{items}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 3. Finalidades */}
          <section id="seccion-3">
            <h2 className="text-xl font-bold text-white mb-3">3. Finalidades y base legal</h2>
            <div className="overflow-x-auto rounded-xl border border-white/[0.06]">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-white/[0.06] bg-white/[0.02]">
                    <th className="text-left px-4 py-3 text-gray-400 font-medium">Finalidad</th>
                    <th className="text-left px-4 py-3 text-gray-400 font-medium">Base legal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.04]">
                  {[
                    ["Prestación del servicio SaaS", "Ejecución del contrato (art. 6.1.b RGPD)"],
                    ["Procesamiento fiscal con IA", "Obligación legal — Ley General Tributaria (art. 6.1.c RGPD)"],
                    ["Soporte al cliente", "Interés legítimo — mejora del servicio (art. 6.1.f RGPD)"],
                    ["Envío de emails transaccionales", "Ejecución del contrato (art. 6.1.b RGPD)"],
                    ["Marketing (con consentimiento)", "Consentimiento (art. 6.1.a RGPD)"],
                    ["Análisis y mejora del producto", "Interés legítimo — mejora del servicio (art. 6.1.f RGPD)"],
                    ["Cumplimiento legal y fiscal", "Obligación legal (art. 6.1.c RGPD)"],
                  ].map(([fin, base]) => (
                    <tr key={fin} className="hover:bg-white/[0.02]">
                      <td className="px-4 py-3 text-gray-300">{fin}</td>
                      <td className="px-4 py-3 text-gray-400">{base}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 4. Cookies */}
          <section id="seccion-4">
            <h2 className="text-xl font-bold text-white mb-3">4. Cookies y tecnologías de seguimiento</h2>
            <p className="text-gray-300 text-sm mb-4">
              Utilizamos cookies y tecnologías similares para el funcionamiento de la plataforma, el análisis de uso y el marketing. Consulta nuestra{" "}
              <Link href="/cookies" className="text-blue-400 hover:text-blue-300 underline underline-offset-2 transition-colors">
                Política de Cookies completa
              </Link>{" "}
              para todos los detalles.
            </p>
            <div className="space-y-3">
              {[
                { color: "#3b82f6", label: "Cookies necesarias", desc: "Siempre activas. Gestión de sesión, autenticación, seguridad (CSRF)." },
                { color: "#10b981", label: "Cookies analíticas", desc: "Google Analytics (anonimizado) y LinkedIn Insight Tag. Requieren tu consentimiento." },
                { color: "#a855f7", label: "Cookies de marketing", desc: "Meta Pixel, Google Ads. Requieren tu consentimiento explícito." },
              ].map(({ color, label, desc }) => (
                <div key={label} className="flex items-start gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <span className="w-2.5 h-2.5 rounded-full mt-0.5 shrink-0" style={{ background: color }} />
                  <div>
                    <p className="text-sm font-semibold text-white">{label}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-gray-500 text-xs mt-4">
              En cualquier momento puedes modificar tus preferencias de cookies desde el banner de cookies o{" "}
              <Link href="/cookies" className="text-blue-400 hover:text-blue-300">
                desde aquí
              </Link>
              .
            </p>
          </section>

          {/* 5. Compartición */}
          <section id="seccion-5">
            <h2 className="text-xl font-bold text-white mb-3">5. Cómo compartimos tus datos</h2>
            <p className="text-gray-300 text-sm mb-4">Tus datos fiscales y contables se comparten únicamente en los casos necesarios:</p>
            <ul className="space-y-2">
              {[
                "Con tu gestoría, si decides conectarla (solo datos contables necesarios)",
                "Con la AEAT y Hacienda Pública, para cumplimiento de obligaciones fiscales (obligación legal)",
                "Con nuestros procesadores de pago (Stripe), que tienen sus propias políticas de privacidad",
                "Con proveedores técnicos (hosting, bases de datos) bajo acuerdos de procesamiento de datos (DPA)",
                "Con tu banco, si usas la sincronización bancaria (solo con tu consentimiento explícito)",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-gray-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-gray-500 text-xs mt-4">No vendemos, alquilamos ni compartimos tus datos con fines publicitarios.</p>
          </section>

          {/* 6. Conservación */}
          <section id="seccion-6">
            <h2 className="text-xl font-bold text-white mb-3">6. Conservación de datos</h2>
            <ul className="space-y-2">
              {[
                ["Datos de cuenta", "Mientras la cuenta esté activa. 2 años tras última actividad para cuentas inactivas."],
                ["Datos contables y facturas", "Mínimo 6 años según la Ley General Tributaria española."],
                ["Logs de uso (anonimizados)", "26 meses (Google Analytics con anonymization)."],
                ["Emails de soporte", "3 años desde la resolución del ticket."],
                ["Consentimientos", "5 años desde el último consentimiento registrado."],
              ].map(([tipo, plazo]) => (
                <li key={tipo} className="flex items-start gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/[0.04] text-sm">
                  <span className="text-white font-medium shrink-0">{tipo}:</span>
                  <span className="text-gray-400">{plazo}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 7. Derechos */}
          <section id="seccion-7">
            <h2 className="text-xl font-bold text-white mb-3">7. Tus derechos (RGPD)</h2>
            <p className="text-gray-300 text-sm mb-4">
              Como usuario de Backoffice AI tienes los siguientes derechos. Para ejercerlos, escribe a{" "}
              <a href="mailto:privacidad@backofficeai.com" className="text-blue-400 hover:text-blue-300">
                privacidad@backofficeai.com
              </a>{" "}
              con tu solicitud. Responderemos en máximo 30 días.
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                ["Acceso", "Saber qué datos tenemos tuyos"],
                ["Rectificación", "Corregir datos inexactos"],
                ["Supresión", "Eliminar tus datos (derecho al olvido)"],
                ["Limitación", "Restringir el tratamiento"],
                ["Portabilidad", "Recibir tus datos en formato estructurado"],
                ["Oposición", "Opponerte a tratamiento basado en interés legítimo"],
                ["Revocación", "Retirar consentimiento en cualquier momento"],
                ["Reclamación", "Presentar queja ante la AEPD (agencia española)"],
              ].map(([right, desc]) => (
                <div key={right} className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <p className="text-sm font-semibold text-white mb-0.5">{right}</p>
                  <p className="text-xs text-gray-400">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 8. Seguridad */}
          <section id="seccion-8">
            <h2 className="text-xl font-bold text-white mb-3">8. Seguridad</h2>
            <p className="text-gray-300 text-sm mb-4">
              Implementamos medidas técnicas y organizativas apropiadas para proteger tus datos:
            </p>
            <ul className="grid sm:grid-cols-2 gap-2">
              {[
                "Encriptación TLS 1.3 en tránsito",
                "Encriptación AES-256 en reposo",
                "Autenticación de dos factores (2FA)",
                "Copias de seguridad diarias",
                "Monitoreo de seguridad 24/7",
                "Auditorías de seguridad periódicas",
                "Acceso limitado por rol (principio de mínimo privilegio)",
                "Notificación de brechas en 72h (art. 33 RGPD)",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-xs text-gray-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />{item}
                </li>
              ))}
            </ul>
          </section>

          {/* 9. Contacto */}
          <section id="seccion-9">
            <h2 className="text-xl font-bold text-white mb-3">9. Contacto</h2>
            <div className="p-6 rounded-xl bg-blue-600/10 border border-blue-500/20 space-y-3">
              <p className="text-sm text-gray-300">
                Para cualquier pregunta sobre esta política, el tratamiento de tus datos o para ejercer tus derechos, contacta con nosotros:
              </p>
              <ul className="space-y-1.5 text-sm">
                <li><span className="text-gray-400">Email (privacidad):</span> <a href="mailto:privacidad@backofficeai.com" className="text-blue-400 hover:text-blue-300">privacidad@backofficeai.com</a></li>
                <li><span className="text-gray-400">DPO:</span> <a href="mailto:dpo@backofficeai.com" className="text-blue-400 hover:text-blue-300">dpo@backofficeai.com</a></li>
                <li><span className="text-gray-400">AEPD (reclamaciones):</span> <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300">www.aepd.es</a></li>
              </ul>
            </div>
          </section>

        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 py-8 border-t border-white/[0.06]">
        <div className="max-w-3xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-gray-600 text-sm">© 2026 Backoffice AI. Para autónomos españoles.</div>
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
