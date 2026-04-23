import { Link } from '@/i18n/navigation'
import { SITE } from '@/shared/constants/site'

export function PrivacyEs() {
  return (
    <article className="legal-content reveal">
      <p className="legal-intro">
        En Top Level Agency LLC (&quot;Top Level Agency&quot;, &quot;nosotros&quot;, &quot;nuestro&quot;)
        respetamos tu privacidad y nos comprometemos a proteger los datos personales que
        compartas con nosotros. Esta política explica qué información recopilamos, cómo la
        usamos, con quién la compartimos y qué derechos tienes sobre ella.
      </p>

      <h2>1. Quiénes somos</h2>
      <p>
        Top Level Agency LLC es una empresa registrada en el estado de Florida, Estados
        Unidos, con operaciones en Ocala, Florida. Construimos agentes de inteligencia
        artificial, software personalizado y sistemas de automatización para clientes en
        Estados Unidos y Latinoamérica.
      </p>
      <p>
        <strong>Responsable del tratamiento:</strong> Top Level Agency LLC
        <br />
        <strong>Ubicación:</strong> Ocala, Florida · USA
        <br />
        <strong>Contacto de privacidad:</strong>{' '}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
      </p>

      <h2>2. Qué información recopilamos</h2>
      <p>Recopilamos los siguientes tipos de información cuando interactúas con nuestro sitio:</p>
      <ul>
        <li>
          <strong>Información que nos das directamente</strong> — cuando completas el
          formulario de contacto en <Link href="/contact">/contact</Link>, nos
          proporcionas: nombre, dirección de correo electrónico, número de teléfono
          (opcional), nombre de empresa (opcional), servicio de interés y un mensaje
          descriptivo de tu necesidad.
        </li>
        <li>
          <strong>Información al agendar una llamada</strong> — si reservas un diagnóstico
          usando nuestro calendario integrado, Cal.com recopila los datos que proporciones
          (nombre, email, zona horaria y notas) conforme a su propia política de privacidad.
        </li>
        <li>
          <strong>Información técnica automática</strong> — cuando visitas nuestro sitio,
          nuestros servidores y los de nuestros proveedores de infraestructura pueden
          registrar automáticamente tu dirección IP, tipo de navegador, sistema operativo,
          páginas visitadas, duración de la visita y referente, con fines de seguridad,
          diagnóstico técnico y mejora del servicio.
        </li>
      </ul>

      <h2>3. Para qué usamos tu información</h2>
      <p>Usamos los datos que nos proporcionas exclusivamente para los siguientes fines:</p>
      <ul>
        <li>
          Responder a tu consulta, enviarte un correo de confirmación y contactarte para
          agendar una sesión de diagnóstico o presentar una propuesta.
        </li>
        <li>
          Analizar los mensajes recibidos para identificar oportunidades de mejora en
          nuestros servicios y comunicación.
        </li>
        <li>Mantener un registro interno de leads (CRM) con fines operativos y comerciales.</li>
        <li>
          Cumplir con obligaciones legales aplicables en la jurisdicción del estado de
          Florida y del gobierno federal de Estados Unidos.
        </li>
      </ul>
      <p>
        <strong>No vendemos ni alquilamos tus datos personales a terceros.</strong> No
        usamos tu información para publicidad dirigida fuera de nuestros propios canales.
      </p>

      <h2>4. Con quién compartimos tu información</h2>
      <p>
        Para operar nuestro negocio, compartimos tu información únicamente con los
        siguientes proveedores de servicios (&quot;procesadores&quot;), cada uno sujeto a sus
        propios compromisos de seguridad y privacidad:
      </p>
      <ul>
        <li>
          <strong>InsForge</strong> — base de datos principal donde se almacenan los
          registros de contacto (servidores en Estados Unidos).
        </li>
        <li>
          <strong>n8n (self-hosted)</strong> — motor de automatización que enruta los
          mensajes recibidos hacia los distintos canales de notificación.
        </li>
        <li>
          <strong>Google Gmail</strong> — envío de correos electrónicos de confirmación.
        </li>
        <li>
          <strong>Twilio</strong> — envío de notificaciones internas vía WhatsApp al equipo.
        </li>
        <li>
          <strong>Airtable</strong> — gestión de leads en formato CRM.
        </li>
        <li>
          <strong>Cal.com</strong> — agenda de reuniones y diagnósticos.
        </li>
        <li>
          <strong>Vercel</strong> — infraestructura de hosting del sitio web.
        </li>
      </ul>
      <p>
        También podemos compartir tu información si estamos legalmente obligados (por
        ejemplo, en respuesta a una orden judicial) o si es necesario para proteger
        nuestros derechos, propiedad o seguridad.
      </p>

      <h2>5. Dónde se almacenan tus datos</h2>
      <p>
        La mayoría de nuestros proveedores mantienen los datos en servidores ubicados en
        Estados Unidos. Algunos proveedores (como Cal.com o Vercel) pueden replicar datos
        en servidores globales para optimizar rendimiento. Al contactarnos, aceptas la
        transferencia internacional de tus datos bajo las condiciones de esta política.
      </p>

      <h2>6. Cuánto tiempo conservamos tus datos</h2>
      <p>
        Conservamos tu información personal mientras sea necesaria para los fines
        descritos en esta política:
      </p>
      <ul>
        <li>
          <strong>Leads activos</strong> — mientras exista una conversación comercial
          activa contigo.
        </li>
        <li>
          <strong>Leads inactivos</strong> — hasta 24 meses desde el último contacto, para
          permitir retomar la conversación si reapareces.
        </li>
        <li>
          <strong>Clientes contratados</strong> — durante la vigencia del contrato y hasta
          7 años después de su finalización, según requerimientos fiscales y contables de
          Estados Unidos.
        </li>
      </ul>
      <p>Después de estos periodos, eliminamos o anonimizamos tus datos de forma segura.</p>

      <h2>7. Tus derechos sobre tus datos</h2>
      <p>
        Dependiendo de tu jurisdicción, puedes tener los siguientes derechos sobre los
        datos que almacenamos sobre ti:
      </p>
      <ul>
        <li>
          <strong>Acceso</strong> — solicitar una copia de los datos que tenemos sobre ti.
        </li>
        <li>
          <strong>Rectificación</strong> — pedir que corrijamos datos inexactos o
          incompletos.
        </li>
        <li>
          <strong>Eliminación</strong> — pedir que eliminemos tus datos (sujeto a
          obligaciones legales que nos impidan hacerlo).
        </li>
        <li>
          <strong>Oposición</strong> — oponerte al tratamiento de tus datos con fines
          comerciales.
        </li>
        <li>
          <strong>Portabilidad</strong> — recibir tus datos en un formato estructurado y
          transferirlos a otro responsable.
        </li>
      </ul>
      <p>
        Para ejercer cualquiera de estos derechos, escríbenos a{' '}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. Responderemos dentro de 30 días
        hábiles. Si no estás satisfecho con nuestra respuesta, puedes presentar una queja
        ante la autoridad de protección de datos correspondiente a tu jurisdicción.
      </p>

      <h2>8. Cookies y tecnologías similares</h2>
      <p>
        Nuestro sitio usa un número mínimo de cookies técnicas estrictamente necesarias
        para el funcionamiento correcto de la página (por ejemplo, para la carga de
        fuentes tipográficas y para la integración de Cal.com). No usamos cookies de
        seguimiento publicitario ni de terceros con fines de marketing. Puedes configurar
        tu navegador para rechazar cookies, aunque esto puede afectar el funcionamiento
        del sitio.
      </p>

      <h2>9. Seguridad de tus datos</h2>
      <p>
        Aplicamos medidas técnicas y organizativas razonables para proteger tus datos
        contra acceso no autorizado, pérdida, alteración o divulgación. Esto incluye
        cifrado en tránsito (HTTPS/TLS), autenticación de dos factores en todas nuestras
        herramientas, y revisiones periódicas de permisos de acceso. Sin embargo, ningún
        sistema es completamente seguro, y no podemos garantizar la seguridad absoluta de
        la información.
      </p>

      <h2>10. Menores de edad</h2>
      <p>
        Nuestros servicios están dirigidos exclusivamente a personas mayores de 18 años.
        No recopilamos intencionalmente datos de menores de edad. Si eres padre, madre o
        tutor y crees que tu hijo nos ha proporcionado información personal, contáctanos
        para que podamos eliminarla.
      </p>

      <h2>11. Comunicaciones por SMS y WhatsApp</h2>
      <p>
        Si proporcionas tu número de teléfono y marcas la casilla de
        consentimiento SMS/WhatsApp en nuestro{' '}
        <Link href="/contact">formulario de contacto</Link>, Top Level
        Agency LLC puede enviarte mensajes de texto y/o mensajes de WhatsApp
        desde un número de negocio registrado (vía <strong>Twilio</strong>),
        limitados a:
      </p>
      <ul>
        <li>Seguimientos después de una demostración del Agente de Voz IA</li>
        <li>Confirmaciones y recordatorios de llamadas de demo y diagnóstico</li>
        <li>Enlaces a sesiones agendadas o recorridos de producto</li>
        <li>
          Respuestas directas a preguntas que enviaste vía el formulario de
          contacto
        </li>
      </ul>
      <p>
        <strong>Frecuencia:</strong> hasta 10 mensajes por mes por usuario.{' '}
        <strong>Pueden aplicar tarifas de mensajes y datos</strong>{' '}
        dependiendo de tu operador inalámbrico. Top Level Agency no te cobra
        por recibir mensajes.
      </p>
      <p>
        <strong>Cómo cancelar:</strong> responde <strong>STOP</strong>,
        STOPALL, END, QUIT, CANCEL, UNSUBSCRIBE o REVOKE a cualquier mensaje
        para darte de baja inmediatamente. Responde <strong>HELP</strong> o
        INFO para recibir asistencia.
      </p>
      <p>
        Registramos los eventos de consentimiento (fecha, hora, dirección IP,
        texto exacto del consentimiento y versión) como rastro de auditoría
        requerido por las regulaciones de telecomunicaciones de Estados
        Unidos (TCR / A2P 10DLC). Este registro se almacena en nuestra base
        de datos y no se comparte con terceros salvo que sea necesario para
        cumplir con requerimientos legales. Ver detalles completos del
        programa en <Link href="/opt-in">/opt-in</Link>.
      </p>

      <h2>12. Cambios a esta política</h2>
      <p>
        Podemos actualizar esta Política de Privacidad ocasionalmente para reflejar
        cambios en nuestras prácticas, tecnología, obligaciones legales o por otras
        razones operacionales. Cuando lo hagamos, actualizaremos la fecha de &quot;última
        actualización&quot; al inicio del documento. Si los cambios son significativos, lo
        notificaremos por correo electrónico a los contactos activos o mediante un aviso
        prominente en el sitio web.
      </p>

      <h2>13. Contacto</h2>
      <p>
        Si tienes preguntas sobre esta política o sobre cómo tratamos tus datos, escríbenos:
      </p>
      <p>
        <strong>Top Level Agency LLC</strong>
        <br />
        Ocala, Florida · USA
        <br />
        Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
      </p>
    </article>
  )
}
