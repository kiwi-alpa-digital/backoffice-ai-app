"use client";

import { motion } from "framer-motion";

function Section({ title, children, delay = 0 }: { title: string; children: React.ReactNode; delay?: number }) {
  return (
    <motion.section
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

export default function TerminosPage() {
  return (
    <div className="pt-32 pb-16 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-600/20 border border-blue-500/30 rounded-full text-blue-400 text-xs font-medium mb-6">
            📄 Documento legal
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Términos y <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">Condiciones</span>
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
          <Section title="1. Objeto" delay={0}>
            <p>Los presentes términos y condiciones (en adelante, "Términos") regulan el acceso y uso de la plataforma web Fia (en adelante, "la Plataforma"), titularidad de Fia (en adelante, "el Titular" o "nosotros"), con domicilio en Calle Gran Vía 28, 28013 Madrid, España, y email de contacto <a href="mailto:hola@fia.app" className="text-blue-400 hover:text-blue-300 underline">hola@fia.app</a>.</p>
            <p>La Plataforma ofrece un servicio de procesamiento automático de facturas mediante inteligencia artificial, orientado a autónomos, profesionales y pequeñas empresas en España.</p>
          </Section>

          <hr className="border-white/[0.06] my-10" />

          <Section title="2. Aceptación" delay={0.05}>
            <p>El acceso y uso de la Plataforma presupone la lectura, comprensión y aceptación expresa e irrevocable de los presentes Términos en su versión más actualizada, así como de la Política de Privacidad y la Política de Cookies.</p>
            <p>Si no está de acuerdo con alguno de estos documentos, le rogamos que no acceda ni utilice la Plataforma. El registro como usuario implica la aceptación plena y sin reservas de todos los Términos.</p>
            <p>En caso de que el usuario sea una persona jurídica, quien proceda al registro declara estar válidamente constituida y tener poder suficiente para vincular a dicha entidad.</p>
          </Section>

          <hr className="border-white/[0.06] my-10" />

          <Section title="3. Uso del servicio" delay={0.05}>
            <p><strong className="text-white">3.1. Requisitos.</strong> Para utilizar la Plataforma es necesario: (a) ser mayor de 18 años; (b) disponer de capacidad legal suficiente; (c) ser residente en España o actuar desde territorio español; (d) completar el proceso de registro con información veraz, exacta y completa.</p>
            <p><strong className="text-white">3.2. Cuentas de usuario.</strong> El usuario es responsable de mantener la confidencialidad de sus credenciales de acceso. Toda actividad realizada con su cuenta se considerará realizada por el propio usuario. Ante cualquier uso no autorizado, debe notificarlo inmediatamente a <a href="mailto:hola@fia.app" className="text-blue-400 hover:text-blue-300 underline">hola@fia.app</a>.</p>
            <p><strong className="text-white">3.3. Uso допустимо.</strong> El usuario se compromete a utilizar la Plataforma de conformidad con la ley, los presentes Términos y las buenas costumbres. Queda prohibido:</p>
            <ul className="space-y-2 mt-3">
              <ListItem>Utilizar la Plataforma para fines ilegales o contrarios a estos Términos.</ListItem>
              <ListItem>Subir facturas o documentos falsos, adulterados o que infrinjan derechos de terceros.</ListItem>
              <ListItem>Realizar ataques de fuerza bruta, ingeniería inversa, scraping massivo o cualquier actividad que comprometa la infraestructura.</ListItem>
              <ListItem>Ceder, sublicenciar o compartir sus credenciales con terceros.</ListItem>
              <ListItem>Utilizar la Plataforma para prestar servicios de procesamiento de facturas a terceros sin autorización.</ListItem>
            </ul>
            <p><strong className="text-white">3.4. Disponibilidad.</strong> Fia se esforzará por mantener la Plataforma disponible de forma continua, pero no garantiza disponibilidad ininterrumpida. Podremos realizar mantenimiento programada, actualizaciones o correcciones con previo aviso cuando sea razonablemente posible.</p>
          </Section>

          <hr className="border-white/[0.06] my-10" />

          <Section title="4. Planes y facturación" delay={0.05}>
            <p><strong className="text-white">4.1. Planes.</strong> Fia ofrece un plan Básico gratuito (hasta 10 facturas/mes) y planes de pago (Profesional y otros) con funcionalidades adicionales. Los detalles, precios y límites de cada plan están descritos en la página de precios.</p>
            <p><strong className="text-white">4.2. Pago.</strong> Los planes de pago se facturan con periodicidad mensual o anual según la opción elegida. El pago se realiza mediante los métodos de pago indicados en la Plataforma (tarjeta de crédito/débito u otros). Los precios incluyen el IVA aplicable.</p>
            <p><strong className="text-white">4.3. Renovación automática.</strong> Salvo cancelación previa por parte del usuario antes del fin del periodo en curso, las suscripciones se renuevan automáticamente al inicio de cada nuevo periodo de facturación.</p>
            <p><strong className="text-white">4.4. Cancelación.</strong> El usuario puede cancelar su suscripción en cualquier momento desde su panel de cuenta. La cancelación será efectiva al final del periodo ya pagado. No se realizan reembolsos prorrateados salvo en los supuestos de error imputable a Fia o en los 14 días siguientes a la primera contratación del plan Profesional (derecho de desistimiento).</p>
            <p><strong className="text-white">4.5. Gratuito.</strong> El plan Básico es gratuito y no requiere datos de pago. Fia se reserva el derecho a modificar sus condiciones o límites en cualquier momento, avisando con al menos 30 días de antelación.</p>
          </Section>

          <hr className="border-white/[0.06] my-10" />

          <Section title="5. Propiedad intelectual" delay={0.05}>
            <p><strong className="text-white">5.1. Titular.</strong> Fia, su diseño, estructura, código fuente, algoritmos, base de datos, marcas, logos y todo el contenido de la Plataforma son propiedad exclusiva de Fia o de sus licenciantes, y están protegidos por las leyes españolas e internacionales de propiedad intelectual e industrial.</p>
            <p><strong className="text-white">5.2. Licencia al usuario.</strong> Fia concede al usuario una licencia limitada, no exclusiva, revocable y no transferible para acceder y utilizar la Plataforma conforme a estos Términos. Esta licencia no incluye el derecho de descompilar, reproducir, redistribuir, vender o explotar comercialmente ningún contenido de la Plataforma.</p>
            <p><strong className="text-white">5.3. Contenido del usuario.</strong> El usuario mantiene la propiedad de las facturas y documentos que sube a la Plataforma. El usuario concede a Fia una licencia mundial para procesar, almacenar y gestionar dichos documentos exclusivamente para la prestación del servicio contratado.</p>
            <p><strong className="text-white">5.4. IA.</strong> Los resultados generados por los modelos de inteligencia artificial de Fia (categorizaciones, sugerencias, exportaciones) se consideran parte del servicio prestado y son propiedad del usuario para su uso propio. Fia se reserva el derecho de utilizar datos anonimizados y agregados para mejorar sus modelos.</p>
          </Section>

          <hr className="border-white/[0.06] my-10" />

          <Section title="6. Limitación de responsabilidad" delay={0.05}>
            <p><strong className="text-white">6.1. Funcionamiento del servicio.</strong> Fia procesa facturas de forma automática mediante modelos de inteligencia artificial. Aunque nos esforzamos por garantizar la máxima precisión, el usuario es responsable de verificar los resultados antes de comunicarlos a su gestoría, Agencia Tributaria o Seguridad Social. Fia no sustituye el criterio profesional de un asesor fiscal o contable.</p>
            <p><strong className="text-white">6.2. Exclusion.</strong> En la máxima medida permitida por la ley aplicable, Fia queda exonerada de cualquier responsabilidad por daños directos, indirectos, incidentales, especiales, consecuenciales o punitivos derivados del uso o la imposibilidad de uso de la Plataforma, incluyendo pero no limitándose a: pérdidas de beneficios, datos, oportunidades de negocio, o daño reputacional.</p>
            <p><strong className="text-white">6.3. Límite máximo.</strong> La responsabilidad total de Fia frente a cualquier reclamación no excederá en ningún caso el importe total pagado por el usuario en los 12 meses anteriores al hecho causante.</p>
            <p><strong className="text-white">6.4. Fuerza mayor.</strong> Fia no será responsable por retrasos o fallos derivados de causas ajenas a su control razonable, incluyendo desastres naturales, pandemics, fallos de conectividad, decisiones gubernamentales o actos de terceros.</p>
          </Section>

          <hr className="border-white/[0.06] my-10" />

          <Section title="7. Resolución y suspensión" delay={0.05}>
            <p><strong className="text-white">7.1. Por el usuario.</strong> El usuario puede cerrar su cuenta en cualquier momento desde el panel de configuración o enviando un email a <a href="mailto:hola@fia.app" className="text-blue-400 hover:text-blue-300 underline">hola@fia.app</a>. La cuenta se cerrará en un plazo máximo de 72 horas hábiles.</p>
            <p><strong className="text-white">7.2. Por Fia.</strong> Podremos resolver o suspender el acceso de un usuario de forma inmediata si: (a) incumple estos Términos, la Política de Privacidad o la ley; (b) utiliza la Plataforma para actividades ilegales; (c) el comportamiento del usuario pone en riesgo la seguridad o el funcionamiento de la Plataforma para otros usuarios.</p>
            <p><strong className="text-white">7.3. Efectos de la resolución.</strong> En caso de resolución, se eliminarán los datos del usuario conforme a los plazos descritos en la Política de Privacidad, salvo que la normativa aplicable requiera conservarlos.</p>
          </Section>

          <hr className="border-white/[0.06] my-10" />

          <Section title="8. Modificaciones" delay={0.05}>
            <p>Fia podrá modificar los presentes Términos en cualquier momento. Las modificaciones se publicarán en esta página con indicación de la fecha de última actualización. Para cambios sustanciales que afecten a los derechos del usuario, se enviará un aviso a la dirección de correo asociada a la cuenta con al menos 30 días de antelación.</p>
            <p>Si el usuario no está de acuerdo con las modificaciones, podrá cancelar su suscripción sin penalización antes de que estas entren en vigor. El uso continuado de la Plataforma tras la entrada en vigor de las modificaciones implicará la aceptación de las mismas.</p>
          </Section>

          <hr className="border-white/[0.06] my-10" />

          <Section title="9. Ley aplicable y jurisdicción" delay={0.05}>
            <p>Los presentes Términos se rigen por la legislación española. Para cualquier controversia derivada de la interpretación o ejecución de estos Términos, y de forma subsidiaria tras haber intentado una solución amistosa, ambas partes se someten expresamente a los Juzgados y Tribunales de la ciudad de Madrid (España), con renuncia expresa a cualquier otro fuero que pudiera corresponderles.</p>
          </Section>

          <hr className="border-white/[0.06] my-10" />

          <Section title="10. Contacto" delay={0.05}>
            <p>Para cualquier cuestión relativa a estos Términos, puede contactar con nosotros en:</p>
            <ul className="space-y-2 mt-3">
              <ListItem><strong className="text-white">Email:</strong> <a href="mailto:hola@fia.app" className="text-blue-400 hover:text-blue-300 underline">hola@fia.app</a></ListItem>
              <ListItem><strong className="text-white">Dirección:</strong> Calle Gran Vía 28, 28013 Madrid, España</ListItem>
            </ul>
          </Section>
        </motion.div>
      </div>
    </div>
  );
}
