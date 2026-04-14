import { Link } from '@/i18n/navigation'
import { SITE } from '@/shared/constants/site'

export function TermsEs() {
  return (
    <article className="legal-content reveal">
      <p className="legal-intro">
        Estos Términos y Condiciones (&quot;Términos&quot;) rigen el uso del sitio web{' '}
        <strong>toplevelagency.com</strong> y de los servicios ofrecidos por Top Level
        Agency LLC (&quot;Top Level Agency&quot;, &quot;nosotros&quot;, &quot;nuestro&quot;). Al acceder al sitio
        o contratar nuestros servicios, aceptas estos Términos en su totalidad. Si no
        estás de acuerdo con alguna parte, por favor no utilices el sitio ni contrates
        nuestros servicios.
      </p>

      <h2>1. Sobre nosotros</h2>
      <p>
        Top Level Agency LLC es una empresa registrada en el estado de Florida, Estados
        Unidos. Ofrecemos servicios de construcción de agentes de inteligencia
        artificial, automatización de procesos, desarrollo de software a medida y
        consultoría estratégica en IA.
      </p>
      <p>
        <strong>Dirección:</strong> Ocala, Florida · USA
        <br />
        <strong>Contacto:</strong> <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
      </p>

      <h2>2. Definiciones</h2>
      <ul>
        <li>
          <strong>&quot;Sitio&quot;</strong> — el sitio web público disponible en
          toplevelagency.com y sus subdominios.
        </li>
        <li>
          <strong>&quot;Cliente&quot;</strong> — cualquier persona o empresa que contrate
          servicios con Top Level Agency mediante un Acuerdo de Servicios firmado.
        </li>
        <li>
          <strong>&quot;Usuario&quot;</strong> — cualquier persona que visite el Sitio,
          interactúe con el formulario de contacto o agende una reunión, sin haber
          contratado servicios aún.
        </li>
        <li>
          <strong>&quot;Entregables&quot;</strong> — los productos específicos desarrollados
          para un Cliente: código fuente, agentes de IA, flujos de automatización,
          documentación, diseños y cualquier otro activo digital pactado en el Acuerdo de
          Servicios.
        </li>
        <li>
          <strong>&quot;Acuerdo de Servicios&quot;</strong> — el documento firmado entre Top
          Level Agency y el Cliente que define alcance, cronograma, precio y condiciones
          particulares de un proyecto.
        </li>
      </ul>

      <h2>3. Uso del Sitio</h2>
      <p>Al usar el Sitio, te comprometes a no:</p>
      <ul>
        <li>Usarlo para fines ilegales, fraudulentos o no autorizados.</li>
        <li>
          Intentar acceder sin autorización a áreas restringidas, servidores, bases de
          datos o sistemas conectados al Sitio.
        </li>
        <li>
          Enviar contenido que infrinja derechos de propiedad intelectual de terceros,
          contenga virus, malware o código malicioso, o resulte difamatorio, obsceno o
          violento.
        </li>
        <li>
          Usar bots, scrapers o cualquier método automatizado para extraer contenido del
          Sitio sin nuestro consentimiento explícito por escrito.
        </li>
        <li>
          Sobrecargar o intentar interrumpir el funcionamiento normal del Sitio o los
          servicios de nuestros proveedores de infraestructura.
        </li>
      </ul>

      <h2>4. Servicios profesionales</h2>
      <p>
        El Sitio es únicamente una presentación de nuestros servicios. La contratación
        efectiva de cualquier servicio requiere la firma de un <strong>Acuerdo de
        Servicios</strong> específico que incluya alcance detallado, entregables,
        cronograma, precio, términos de pago y condiciones particulares del proyecto.
      </p>
      <p>
        Las descripciones de servicios en páginas como{' '}
        <Link href="/services">/services</Link> y{' '}
        <Link href="/process">/process</Link> son <em>indicativas</em>. El alcance final
        se define siempre caso por caso.
      </p>
      <p>
        Las solicitudes enviadas a través del formulario de contacto o el agendador
        constituyen una manifestación de interés, no un contrato vinculante. Cualquier
        conversación comercial posterior tampoco genera obligación contractual hasta la
        firma de un Acuerdo de Servicios.
      </p>

      <h2>5. Propiedad intelectual</h2>
      <p>
        <strong>Contenido del Sitio:</strong> el contenido del Sitio (logotipos, textos,
        código, diseños, imágenes, videos) es propiedad de Top Level Agency o de sus
        licenciantes y está protegido por leyes de propiedad intelectual de Estados
        Unidos e internacionales. No puedes reproducir, distribuir, modificar o crear
        obras derivadas sin nuestro permiso escrito, salvo el uso personal y no comercial.
      </p>
      <p>
        <strong>Entregables de proyectos:</strong> salvo que el Acuerdo de Servicios
        disponga lo contrario, al completarse el pago total del proyecto el Cliente
        recibe una licencia perpetua, no exclusiva e intransferible para usar los
        Entregables dentro de su organización. Top Level Agency retiene la titularidad
        sobre componentes reusables, librerías internas, metodologías y know-how
        desarrollados durante el proyecto.
      </p>
      <p>
        <strong>Datos del Cliente:</strong> los datos cargados por el Cliente o generados
        durante la operación del software son propiedad exclusiva del Cliente. Top Level
        Agency actúa únicamente como procesador de dichos datos conforme al Acuerdo de
        Servicios y la legislación aplicable.
      </p>

      <h2>6. Confidencialidad</h2>
      <p>
        Cualquier información no pública compartida entre Top Level Agency y el Usuario o
        Cliente durante las conversaciones comerciales o la ejecución del proyecto se
        considera <strong>confidencial</strong> y no será divulgada a terceros sin
        consentimiento, salvo obligación legal. Esta obligación de confidencialidad
        permanece vigente durante 3 años después de terminada la relación comercial.
      </p>

      <h2>7. Precios y pagos</h2>
      <p>
        Los precios de los servicios se acuerdan proyecto por proyecto y se documentan en
        el Acuerdo de Servicios. A menos que se acuerde lo contrario:
      </p>
      <ul>
        <li>Los precios están expresados en dólares estadounidenses (USD).</li>
        <li>
          El Cliente abona un <strong>anticipo del 50%</strong> al inicio del proyecto y
          el saldo restante contra entrega final, salvo que el Acuerdo indique un
          cronograma de pagos distinto.
        </li>
        <li>
          Los pagos vencidos a más de 15 días generan recargo del 2% mensual acumulativo.
        </li>
        <li>
          Top Level Agency puede pausar o detener el trabajo ante pagos vencidos sin que
          esto constituya incumplimiento de nuestra parte.
        </li>
      </ul>

      <h2>8. Garantías y limitaciones</h2>
      <p>
        Top Level Agency se compromete a ejecutar los servicios con el estándar
        profesional razonablemente esperado en la industria. Sin embargo, los servicios y
        el Sitio se proporcionan <strong>&quot;tal cual&quot;</strong> (&quot;as is&quot;) y{' '}
        <strong>&quot;según disponibilidad&quot;</strong> (&quot;as available&quot;), sin garantías
        explícitas o implícitas más allá de lo pactado en el Acuerdo de Servicios.
      </p>
      <p>No garantizamos que:</p>
      <ul>
        <li>El Sitio esté libre de errores, interrupciones o vulnerabilidades.</li>
        <li>
          Los servicios produzcan resultados comerciales específicos (por ejemplo,
          aumento de ventas, reducción de costos o conversión de leads), aunque
          estableceremos KPIs razonables en cada proyecto.
        </li>
        <li>
          Las soluciones desarrolladas sean compatibles con cualquier sistema, hardware o
          software del Cliente no especificado en el Acuerdo.
        </li>
      </ul>

      <h2>9. Limitación de responsabilidad</h2>
      <p>
        En la máxima medida permitida por la ley aplicable, Top Level Agency no será
        responsable por daños indirectos, incidentales, consecuenciales, punitivos o
        especiales, incluyendo pérdida de ingresos, pérdida de datos, lucro cesante,
        interrupción de negocio o pérdida de oportunidades comerciales, incluso si fuimos
        advertidos de la posibilidad de tales daños.
      </p>
      <p>
        La responsabilidad total acumulada de Top Level Agency por cualquier reclamo
        relacionado con los servicios estará limitada al monto efectivamente pagado por
        el Cliente a Top Level Agency durante los 6 meses inmediatamente anteriores al
        hecho generador del reclamo.
      </p>

      <h2>10. Indemnización</h2>
      <p>
        Aceptas indemnizar, defender y mantener indemne a Top Level Agency, sus
        propietarios, empleados, contratistas y afiliados frente a cualquier reclamo,
        daño, obligación, pérdida, costo o gasto (incluyendo honorarios razonables de
        abogados) derivados de: (a) tu uso del Sitio en violación de estos Términos; (b)
        tu incumplimiento de cualquier representación o garantía realizada a Top Level
        Agency; o (c) tu infracción de derechos de un tercero mediante el uso de los
        Entregables para fines no autorizados.
      </p>

      <h2>11. Terminación</h2>
      <p>
        Podemos suspender o terminar tu acceso al Sitio en cualquier momento, con o sin
        causa, con o sin previo aviso. En el caso de proyectos contratados, las
        condiciones de terminación anticipada se rigen por el Acuerdo de Servicios
        correspondiente.
      </p>
      <p>
        Las secciones sobre Propiedad Intelectual, Confidencialidad, Limitación de
        Responsabilidad e Indemnización permanecerán vigentes después de cualquier
        terminación.
      </p>

      <h2>12. Ley aplicable y jurisdicción</h2>
      <p>
        Estos Términos se rigen por las leyes del estado de Florida, Estados Unidos, sin
        aplicar sus principios sobre conflicto de leyes. Cualquier disputa derivada o
        relacionada con estos Términos o los servicios de Top Level Agency se resolverá
        exclusivamente en los tribunales estatales o federales con jurisdicción en el
        condado de Marion, Florida, y ambas partes consienten expresamente a dicha
        jurisdicción personal.
      </p>

      <h2>13. Resolución de disputas</h2>
      <p>
        Antes de acudir a instancias judiciales, ambas partes se comprometen a intentar
        resolver cualquier disputa mediante negociación directa y de buena fe durante un
        plazo mínimo de 30 días. Si la disputa persiste, las partes podrán recurrir a
        mediación antes de iniciar un proceso judicial.
      </p>

      <h2>14. Cambios a estos Términos</h2>
      <p>
        Podemos modificar estos Términos ocasionalmente para reflejar cambios en nuestras
        prácticas, tecnología, obligaciones legales o por otras razones operacionales. La
        versión vigente será siempre la publicada en esta página, con la fecha de &quot;última
        actualización&quot; al inicio del documento. El uso continuado del Sitio después de
        los cambios constituye aceptación de los Términos modificados.
      </p>

      <h2>15. Disposiciones generales</h2>
      <ul>
        <li>
          <strong>Acuerdo completo:</strong> estos Términos, junto con el Acuerdo de
          Servicios aplicable y nuestra{' '}
          <Link href="/privacy">Política de Privacidad</Link>, constituyen el acuerdo
          completo entre las partes.
        </li>
        <li>
          <strong>Divisibilidad:</strong> si alguna disposición de estos Términos es
          declarada inválida o inaplicable, las demás disposiciones permanecerán en pleno
          vigor.
        </li>
        <li>
          <strong>No renuncia:</strong> el hecho de que Top Level Agency no ejerza un
          derecho en un momento determinado no constituye una renuncia a ejercerlo
          después.
        </li>
        <li>
          <strong>Cesión:</strong> no puedes ceder tus derechos u obligaciones bajo estos
          Términos sin nuestro consentimiento escrito.
        </li>
      </ul>

      <h2>16. Contacto</h2>
      <p>Si tienes preguntas sobre estos Términos, escríbenos:</p>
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
