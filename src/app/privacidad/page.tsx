"use client";

import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

function Section({ id, title, children, delay = 0 }: { id?: string; title: string; children: React.ReactNode; delay?: number }) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className="mb-14"
    >
      <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-3">
        <span className="w-1.5 h-6 rounded-full bg-gradient-to-b from-blue-500 to-blue-700" />
        {title}
      </h2>
      <div className="text-gray-400 leading-relaxed space-y-3 text-sm md:text-base">
        {children}
      </div>
    </motion.section>
  );
}

function ListItem({ children }: { children: React.ReactNode }) {
  return <li className="flex items-start gap-2"><span className="text-blue-400 mt-1 shrink-0">•</span><span>{children}</span></li>;
}

export default function PrivacidadPage() {
  return (
    <div className="pt-32 pb-16 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-600/20 border border-blue-500/30 rounded-full text-blue-400 text-xs font-medium mb-6">
            📋 Documento legal
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Política de <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">Privacidad</span>
          </h1>
          <p className="text-gray-500 text-sm">Última actualización: marzo de 2026</p>
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 md:p-10"
        >
          <Section title="1. Responsable del tratamiento" delay={0}>
            <p><strong className="text-white">Denominación social:</strong> Fia</p>
            <p><strong className="text-white">Nombre comercial:</strong> Fia</p>
            <p><strong className="text-white">Actividad:</strong> SaaS de contabilidad con inteligencia artificial para autónomos y pequeñas empresas en España.</p>
            <p><strong className="text-white">Email de contacto:</strong> hola@fia.app</p>
            <p><strong className="text-white">Dirección postal:</strong> Calle Gran Vía 28, 28013 Madrid, España</p>
          </Section>

          <hr className="border-white/[0.06] my-10" />

          <Section title="2. Finalidades del tratamiento" delay={0.05}>
            <p>Fia trata los datos personales de los usuarios con las siguientes finalidades:</p>
            <ul className="space-y-2 mt-3">
              <ListItem><strong className="text-white">Gestión de la cuenta de usuario</strong> y autenticación en la plataforma.</ListItem>
              <ListItem><strong className="text-white">Procesamiento y categorización de facturas</strong> mediante inteligencia artificial.</ListItem>
              <ListItem><strong className="text-white">Sincronización con gestorías</strong> y exportación de datos en formatos compatibles (A3, ContaPlus, Sage).</ListItem>
              <ListItem><strong className="text-white">Comunicaciones relacionadas con el servicio</strong>, incluyendo actualizaciones, avisos de seguridad y soporte técnico.</ListItem>
              <ListItem><strong className="text-white">Envío de información comercial</strong> sobre planes, funcionalidades y promociones, únicamente para usuarios que hayan prestado su consentimiento expreso.</ListItem>
              <ListItem><strong className="text-white">Cumplimiento de obligaciones legales</strong> en materia fiscal, contable y de prevención de fraude.</ListItem>
            </ul>
          </Section>

          <hr className="border-white/[0.06] my-10" />

          <Section title="3. Base legal para el tratamiento" delay={0.05}>
            <ul className="space-y-2 mt-3">
              <ListItem><strong className="text-white">Ejecución de un contrato (art. 6.1.b RGPD):</strong> el tratamiento necesario para prestar el servicio de contabilidad IA contratado por el usuario.</ListItem>
              <ListItem><strong className="text-white">Consentimiento (art. 6.1.a RGPD):</strong> para el envío de comunicaciones comerciales y cualquier finalidad no cubierta por otra base legal.</ListItem>
              <ListItem><strong className="text-white">Cumplimiento de obligaciones legales (art. 6.1.c RGPD):</strong> para el cumplimiento de la normativa española de facturación, IAE y normativa AEAT.</ListItem>
              <ListItem><strong className="text-white">Interés legítimo (art. 6.1.f RGPD):</strong> para la detección de fraude, mejora del servicio y seguridad de la plataforma.</ListItem>
            </ul>
          </Section>

          <hr className="border-white/[0.06] my-10" />

          <Section title="4. Plazos de conservación" delay={0.05}>
            <p>Los datos personales se conservarán durante los plazos siguientes:</p>
            <ul className="space-y-2 mt-3">
              <ListItem><strong className="text-white">Datos de cuenta y uso:</strong> mientras la cuenta permanezca activa y hasta 3 años después de su cierre, conforme al plazo de prescripción de acciones civiles.</ListItem>
              <ListItem><strong className="text-white">Facturas y documentos contables:</strong> 6 años, de acuerdo con el artículo 30 del Código de Comercio español.</ListItem>
              <ListItem><strong className="text-white">Datos para comunicaciones comerciales:</strong> hasta que el usuario revoque su consentimiento.</ListItem>
              <ListItem><strong className="text-white">Registros de acceso y logs técnicos:</strong> 2 años desde su generación.</ListItem>
            </ul>
          </Section>

          <hr className="border-white/[0.06] my-10" />

          <Section title="5. Destinatarios y transferencias" delay={0.05}>
            <p>Fia no vende ni alquila datos personales. Los datos podrán ser comunicados a:</p>
            <ul className="space-y-2 mt-3">
              <ListItem><strong className="text-white">Proveedores de servicios técnicos</strong> (alojamiento, computación cloud, procesamiento de documentos con IA) que actúan como encargados del tratamiento y bajo contrato conforme al art. 28 RGPD.</ListItem>
              <ListItem><strong className="text-white">Gestorías y asesorías</strong> designadas por el usuario para la exportación de documentación contable.</ListItem>
              <ListItem><strong className="text-white">Autoridades públicas</strong> (AEAT, TGSS, Agencia Española de Protección de Datos) cuando así lo exija la normativa aplicable.</ListItem>
            </ul>
            <p className="mt-3">No se realizan transferencias internacionales de datos fuera del Espacio Económico Europeo. En caso de que fuera necesario en el futuro, se informará al usuario y se garantizarán las condiciones del art. 46 RGPD.</p>
          </Section>

          <hr className="border-white/[0.06] my-10" />

          <Section title="6. Derechos ARCO+ (Acceso, Rectificación, Supresión, Oposición y más)" delay={0.05}>
            <p>El usuario puede ejercer en cualquier momento los siguientes derechos frente a Fia:</p>
            <ul className="space-y-2 mt-3">
              <ListItem><strong className="text-white">Acceso:</strong> conocer qué datos personales tenemos y cómo los tratamos.</ListItem>
              <ListItem><strong className="text-white">Rectificación:</strong> corregir datos inexactos o incompletos.</ListItem>
              <ListItem><strong className="text-white">Supresión:</strong> solicitar la eliminación de sus datos (derecho al olvido), en los supuestos previstos por la normativa.</ListItem>
              <ListItem><strong className="text-white">Oposición:</strong> oponerse al tratamiento en determinadas circunstancias.</ListItem>
              <ListItem><strong className="text-white">Limitación del tratamiento:</strong> restringir el uso de sus datos en ciertos casos.</ListItem>
              <ListItem><strong className="text-white">Portabilidad:</strong> recibir sus datos en un formato estructurado y de uso común, y transmitirlos a otro responsable.</ListItem>
              <ListItem><strong className="text-white">Revocación del consentimiento:</strong> en cualquier momento, sin afectar a la licitud del tratamiento previo.</ListItem>
            </ul>
            <p className="mt-3">Para ejercer cualquier derecho, envíe un correo a <a href="mailto:hola@fia.app" className="text-blue-400 hover:text-blue-300 underline">hola@fia.app</a> indicando el derecho que desea ejercer. Le responderemos en el plazo máximo de 30 días.</p>
            <p className="mt-3">Además, tiene derecho a presentar una reclamación ante la <strong className="text-white">Agencia Española de Protección de Datos (AEPD)</strong> a través de <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 underline">www.aepd.es</a>.</p>
          </Section>

          <hr className="border-white/[0.06] my-10" />

          <Section title="7. Seguridad" delay={0.05}>
            <p>Fia aplica medidas técnicas y organizativas adecuadas para proteger los datos personales frente a pérdida, acceso no autorizado, alteración o destrucción. Entre otras:</p>
            <ul className="space-y-2 mt-3">
              <ListItem>Encriptación en tránsito mediante TLS 1.3 y en reposo mediante AES-256.</ListItem>
              <ListItem>Control de acceso basado en roles (RBAC).</ListItem>
              <ListItem>Autenticación multifactor (MFA) para cuentas de usuario.</ListItem>
              <ListItem>Auditorías periódicas de seguridad y pruebas de penetración.</ListItem>
              <ListItem>Minimización de datos: solo se recogen los datos estrictamente necesarios.</ListItem>
            </ul>
          </Section>

          <hr className="border-white/[0.06] my-10" />

          <Section title="8. Cookies" delay={0.05}>
            <p>Fia utiliza cookies propias y de terceros para garantizar el funcionamiento de la plataforma, analizar el uso del servicio y personalizar contenidos. Para más información, consulte nuestra <a href="/privacidad#cookies" className="text-blue-400 hover:text-blue-300 underline">política de cookies</a> (disponible en el panel de configuración de cookies).</p>
          </Section>

          <hr className="border-white/[0.06] my-10" />

          <Section title="9. Menores de edad" delay={0.05}>
            <p>El servicio de Fia está dirigido exclusivamente a personas mayores de 18 años. No se recogen deliberadamente datos personales de menores. Si se detectara que se han recogido datos de un menor sin consentimiento parental, estos serán eliminados de forma inmediata.</p>
          </Section>

          <hr className="border-white/[0.06] my-10" />

          <Section title="10. Modificaciones" delay={0.05}>
            <p>Fia se reserva el derecho a modificar la presente política de privacidad para adaptarla a novedades legislativas, jurisprudenciales o técnicas. Las modificaciones se publicarán en esta misma página con una antelación mínima de 30 días antes de su entrada en vigor. Se informará a los usuarios registrados mediante correo electrónico de cualquier cambio sustancial.</p>
          </Section>
        </motion.div>
      </div>
    </div>
  );
}
