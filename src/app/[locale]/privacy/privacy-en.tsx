import { Link } from '@/i18n/navigation'
import { SITE } from '@/shared/constants/site'

export function PrivacyEn() {
  return (
    <article className="legal-content reveal">
      <p className="legal-intro">
        At Top Level Agency LLC (&quot;Top Level Agency&quot;, &quot;we&quot;, &quot;our&quot;) we respect your
        privacy and are committed to protecting the personal data you share with us. This
        policy explains what information we collect, how we use it, who we share it with,
        and what rights you have over it.
      </p>

      <h2>1. Who we are</h2>
      <p>
        Top Level Agency LLC is a company registered in the state of Florida, United
        States, with operations in Ocala, Florida. We build AI agents, custom software,
        and automation systems for clients in the United States and Latin America.
      </p>
      <p>
        <strong>Data controller:</strong> Top Level Agency LLC
        <br />
        <strong>Location:</strong> Ocala, Florida · USA
        <br />
        <strong>Privacy contact:</strong>{' '}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
      </p>

      <h2>2. What information we collect</h2>
      <p>We collect the following types of information when you interact with our site:</p>
      <ul>
        <li>
          <strong>Information you give us directly</strong> — when you fill out the
          contact form at <Link href="/contact">/contact</Link>, you provide us with:
          name, email address, phone number (optional), company name (optional), service
          of interest, and a descriptive message about your need.
        </li>
        <li>
          <strong>Information when booking a call</strong> — if you schedule a diagnostic
          using our embedded calendar, Cal.com collects the data you provide (name,
          email, time zone, and notes) under its own privacy policy.
        </li>
        <li>
          <strong>Automatic technical information</strong> — when you visit our site, our
          servers and those of our infrastructure providers may automatically log your IP
          address, browser type, operating system, pages visited, visit duration, and
          referrer, for security, technical diagnostic, and service improvement purposes.
        </li>
      </ul>

      <h2>3. How we use your information</h2>
      <p>We use the data you provide exclusively for the following purposes:</p>
      <ul>
        <li>
          Respond to your inquiry, send you a confirmation email, and contact you to
          schedule a diagnostic session or present a proposal.
        </li>
        <li>
          Analyze messages received to identify opportunities to improve our services and
          communications.
        </li>
        <li>Maintain an internal lead record (CRM) for operational and commercial purposes.</li>
        <li>
          Comply with legal obligations applicable under the jurisdiction of the state of
          Florida and the federal government of the United States.
        </li>
      </ul>
      <p>
        <strong>We do not sell or rent your personal data to third parties.</strong> We do
        not use your information for targeted advertising outside our own channels.
      </p>

      <h2>4. Who we share your information with</h2>
      <p>
        To operate our business, we share your information only with the following
        service providers (&quot;processors&quot;), each subject to their own security and
        privacy commitments:
      </p>
      <ul>
        <li>
          <strong>InsForge</strong> — primary database where contact records are stored
          (servers in the United States).
        </li>
        <li>
          <strong>n8n (self-hosted)</strong> — automation engine that routes received
          messages to the various notification channels.
        </li>
        <li>
          <strong>Google Gmail</strong> — sending confirmation emails.
        </li>
        <li>
          <strong>Twilio</strong> — sending internal notifications to the team via WhatsApp.
        </li>
        <li>
          <strong>Airtable</strong> — lead management in CRM format.
        </li>
        <li>
          <strong>Cal.com</strong> — scheduling meetings and diagnostics.
        </li>
        <li>
          <strong>Vercel</strong> — website hosting infrastructure.
        </li>
      </ul>
      <p>
        We may also share your information if we are legally required to (for example, in
        response to a court order) or if it is necessary to protect our rights, property,
        or safety.
      </p>

      <h2>5. Where your data is stored</h2>
      <p>
        Most of our providers keep data on servers located in the United States. Some
        providers (such as Cal.com or Vercel) may replicate data across global servers to
        optimize performance. By contacting us, you accept the international transfer of
        your data under the conditions of this policy.
      </p>

      <h2>6. How long we keep your data</h2>
      <p>
        We retain your personal information for as long as it is necessary for the
        purposes described in this policy:
      </p>
      <ul>
        <li>
          <strong>Active leads</strong> — while there is an ongoing commercial
          conversation with you.
        </li>
        <li>
          <strong>Inactive leads</strong> — up to 24 months from the last contact, to
          allow resuming the conversation if you reappear.
        </li>
        <li>
          <strong>Contracted clients</strong> — during the term of the contract and up to
          7 years after its termination, per U.S. tax and accounting requirements.
        </li>
      </ul>
      <p>After these periods, we securely delete or anonymize your data.</p>

      <h2>7. Your rights over your data</h2>
      <p>
        Depending on your jurisdiction, you may have the following rights over the data
        we store about you:
      </p>
      <ul>
        <li>
          <strong>Access</strong> — request a copy of the data we hold about you.
        </li>
        <li>
          <strong>Rectification</strong> — ask us to correct inaccurate or incomplete data.
        </li>
        <li>
          <strong>Deletion</strong> — ask us to delete your data (subject to legal
          obligations that may prevent us from doing so).
        </li>
        <li>
          <strong>Opposition</strong> — object to the processing of your data for
          commercial purposes.
        </li>
        <li>
          <strong>Portability</strong> — receive your data in a structured format and
          transfer it to another controller.
        </li>
      </ul>
      <p>
        To exercise any of these rights, write to us at{' '}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. We will respond within 30
        business days. If you are not satisfied with our response, you may file a
        complaint with the data protection authority corresponding to your jurisdiction.
      </p>

      <h2>8. Cookies and similar technologies</h2>
      <p>
        Our site uses a minimal number of strictly necessary technical cookies for the
        proper functioning of the page (for example, for loading fonts and for Cal.com
        integration). We do not use advertising tracking cookies or third-party cookies
        for marketing. You can configure your browser to reject cookies, although this
        may affect the functionality of the site.
      </p>

      <h2>9. Data security</h2>
      <p>
        We apply reasonable technical and organizational measures to protect your data
        against unauthorized access, loss, alteration, or disclosure. This includes
        encryption in transit (HTTPS/TLS), two-factor authentication on all our tools,
        and periodic reviews of access permissions. However, no system is completely
        secure, and we cannot guarantee the absolute security of the information.
      </p>

      <h2>10. Minors</h2>
      <p>
        Our services are directed exclusively to persons over 18 years of age. We do not
        intentionally collect data from minors. If you are a parent or guardian and
        believe your child has provided us with personal information, contact us so that
        we can delete it.
      </p>

      <h2>11. SMS &amp; WhatsApp communications</h2>
      <p>
        If you provide your phone number and check the SMS/WhatsApp consent
        box on our <Link href="/contact">contact form</Link>, Top Level
        Agency LLC may send you text messages and/or WhatsApp messages from a
        registered business number (via <strong>Twilio</strong>), limited to:
      </p>
      <ul>
        <li>Follow-ups after an AI Voice Agent demonstration</li>
        <li>Confirmations and reminders for demo and discovery calls</li>
        <li>Links to scheduled sessions or product walkthroughs</li>
        <li>Direct replies to questions you submitted via the contact form</li>
      </ul>
      <p>
        <strong>Frequency:</strong> up to 10 messages per month per user.
        <strong> Message and data rates may apply</strong> depending on your
        wireless carrier. Top Level Agency does not charge you for receiving
        messages.
      </p>
      <p>
        <strong>How to opt out:</strong> reply <strong>STOP</strong>,
        STOPALL, END, QUIT, CANCEL, UNSUBSCRIBE, or REVOKE to any message to
        unsubscribe immediately. Reply <strong>HELP</strong> or INFO for
        assistance.
      </p>
      <p>
        We log consent events (timestamp, IP address, exact consent text, and
        version) as an audit trail required by U.S. telecommunications
        regulations (TCR / A2P 10DLC). This record is stored in our database
        and is not shared with third parties except as needed to comply with
        legal requests. See our full opt-in program details at{' '}
        <Link href="/opt-in">/opt-in</Link>.
      </p>

      <h2>12. Changes to this policy</h2>
      <p>
        We may update this Privacy Policy occasionally to reflect changes in our
        practices, technology, legal obligations, or for other operational reasons. When
        we do, we will update the &quot;last updated&quot; date at the beginning of the document.
        If the changes are significant, we will notify you by email to active contacts or
        through a prominent notice on the website.
      </p>

      <h2>13. Contact</h2>
      <p>
        If you have questions about this policy or about how we process your data, write
        to us:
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
