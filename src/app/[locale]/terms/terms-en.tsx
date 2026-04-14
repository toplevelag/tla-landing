import { Link } from '@/i18n/navigation'
import { SITE } from '@/shared/constants/site'

export function TermsEn() {
  return (
    <article className="legal-content reveal">
      <p className="legal-intro">
        These Terms and Conditions (&quot;Terms&quot;) govern the use of the website{' '}
        <strong>toplevelagency.com</strong> and the services offered by Top Level Agency
        LLC (&quot;Top Level Agency&quot;, &quot;we&quot;, &quot;our&quot;). By accessing the site or contracting
        our services, you accept these Terms in their entirety. If you disagree with any
        part, please do not use the site or contract our services.
      </p>

      <h2>1. About us</h2>
      <p>
        Top Level Agency LLC is a company registered in the state of Florida, United
        States. We offer services in building AI agents, process automation, custom
        software development, and strategic AI consulting.
      </p>
      <p>
        <strong>Address:</strong> Ocala, Florida · USA
        <br />
        <strong>Contact:</strong> <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
      </p>

      <h2>2. Definitions</h2>
      <ul>
        <li>
          <strong>&quot;Site&quot;</strong> — the public website available at toplevelagency.com
          and its subdomains.
        </li>
        <li>
          <strong>&quot;Client&quot;</strong> — any person or company contracting services with
          Top Level Agency through a signed Services Agreement.
        </li>
        <li>
          <strong>&quot;User&quot;</strong> — any person visiting the Site, interacting with the
          contact form, or scheduling a meeting, without having yet contracted services.
        </li>
        <li>
          <strong>&quot;Deliverables&quot;</strong> — the specific products developed for a
          Client: source code, AI agents, automation flows, documentation, designs, and
          any other digital assets agreed in the Services Agreement.
        </li>
        <li>
          <strong>&quot;Services Agreement&quot;</strong> — the document signed between Top
          Level Agency and the Client defining scope, schedule, price, and particular
          conditions of a project.
        </li>
      </ul>

      <h2>3. Use of the Site</h2>
      <p>By using the Site, you agree not to:</p>
      <ul>
        <li>Use it for illegal, fraudulent, or unauthorized purposes.</li>
        <li>
          Attempt unauthorized access to restricted areas, servers, databases, or systems
          connected to the Site.
        </li>
        <li>
          Submit content that infringes third-party intellectual property rights,
          contains viruses, malware, or malicious code, or is defamatory, obscene, or
          violent.
        </li>
        <li>
          Use bots, scrapers, or any automated method to extract content from the Site
          without our explicit written consent.
        </li>
        <li>
          Overload or attempt to disrupt the normal operation of the Site or the services
          of our infrastructure providers.
        </li>
      </ul>

      <h2>4. Professional services</h2>
      <p>
        The Site is solely a presentation of our services. Effective contracting of any
        service requires the signing of a specific <strong>Services Agreement</strong>{' '}
        that includes detailed scope, deliverables, schedule, price, payment terms, and
        particular project conditions.
      </p>
      <p>
        The service descriptions on pages like <Link href="/services">/services</Link>{' '}
        and <Link href="/process">/process</Link> are <em>indicative</em>. The final
        scope is always defined case by case.
      </p>
      <p>
        Requests sent through the contact form or the scheduler constitute a statement of
        interest, not a binding contract. Any subsequent commercial conversation does not
        generate contractual obligation either until the signing of a Services Agreement.
      </p>

      <h2>5. Intellectual property</h2>
      <p>
        <strong>Site content:</strong> the content of the Site (logos, text, code,
        designs, images, videos) is the property of Top Level Agency or its licensors and
        is protected by U.S. and international intellectual property laws. You may not
        reproduce, distribute, modify, or create derivative works without our written
        permission, except for personal and non-commercial use.
      </p>
      <p>
        <strong>Project deliverables:</strong> unless the Services Agreement provides
        otherwise, upon full payment of the project the Client receives a perpetual,
        non-exclusive, and non-transferable license to use the Deliverables within their
        organization. Top Level Agency retains ownership over reusable components,
        internal libraries, methodologies, and know-how developed during the project.
      </p>
      <p>
        <strong>Client data:</strong> the data uploaded by the Client or generated during
        the operation of the software is the exclusive property of the Client. Top Level
        Agency acts only as a processor of such data under the Services Agreement and
        applicable legislation.
      </p>

      <h2>6. Confidentiality</h2>
      <p>
        Any non-public information shared between Top Level Agency and the User or
        Client during commercial conversations or project execution is considered{' '}
        <strong>confidential</strong> and will not be disclosed to third parties without
        consent, except under legal obligation. This confidentiality obligation remains
        in effect for 3 years after the end of the commercial relationship.
      </p>

      <h2>7. Prices and payments</h2>
      <p>
        Service prices are agreed on a project-by-project basis and documented in the
        Services Agreement. Unless otherwise agreed:
      </p>
      <ul>
        <li>Prices are stated in U.S. dollars (USD).</li>
        <li>
          The Client pays a <strong>50% upfront deposit</strong> at project kickoff and
          the remaining balance upon final delivery, unless the Agreement specifies a
          different payment schedule.
        </li>
        <li>
          Payments overdue by more than 15 days accrue a 2% cumulative monthly surcharge.
        </li>
        <li>
          Top Level Agency may pause or stop work on overdue payments without this
          constituting a breach on our part.
        </li>
      </ul>

      <h2>8. Warranties and limitations</h2>
      <p>
        Top Level Agency commits to executing services with the professional standard
        reasonably expected in the industry. However, the services and the Site are
        provided <strong>&quot;as is&quot;</strong> and <strong>&quot;as available&quot;</strong>,
        without explicit or implicit warranties beyond what is agreed in the Services
        Agreement.
      </p>
      <p>We do not warrant that:</p>
      <ul>
        <li>The Site is free from errors, interruptions, or vulnerabilities.</li>
        <li>
          The services will produce specific commercial results (for example, increased
          sales, cost reduction, or lead conversion), although we will establish
          reasonable KPIs on each project.
        </li>
        <li>
          The developed solutions will be compatible with any system, hardware, or
          software of the Client not specified in the Agreement.
        </li>
      </ul>

      <h2>9. Limitation of liability</h2>
      <p>
        To the maximum extent permitted by applicable law, Top Level Agency shall not be
        liable for indirect, incidental, consequential, punitive, or special damages,
        including loss of revenue, loss of data, lost profits, business interruption, or
        loss of business opportunities, even if we were advised of the possibility of
        such damages.
      </p>
      <p>
        The total accumulated liability of Top Level Agency for any claim related to the
        services shall be limited to the amount actually paid by the Client to Top Level
        Agency during the 6 months immediately preceding the event giving rise to the
        claim.
      </p>

      <h2>10. Indemnification</h2>
      <p>
        You agree to indemnify, defend, and hold harmless Top Level Agency, its owners,
        employees, contractors, and affiliates from any claim, damage, obligation, loss,
        cost, or expense (including reasonable attorneys' fees) arising from: (a) your
        use of the Site in violation of these Terms; (b) your breach of any
        representation or warranty made to Top Level Agency; or (c) your infringement of
        third-party rights through use of the Deliverables for unauthorized purposes.
      </p>

      <h2>11. Termination</h2>
      <p>
        We may suspend or terminate your access to the Site at any time, with or without
        cause, with or without prior notice. For contracted projects, early termination
        conditions are governed by the corresponding Services Agreement.
      </p>
      <p>
        The sections on Intellectual Property, Confidentiality, Limitation of Liability,
        and Indemnification will remain in effect after any termination.
      </p>

      <h2>12. Governing law and jurisdiction</h2>
      <p>
        These Terms are governed by the laws of the state of Florida, United States,
        without applying its conflict-of-laws principles. Any dispute arising from or
        related to these Terms or Top Level Agency's services shall be resolved
        exclusively in the state or federal courts with jurisdiction in Marion County,
        Florida, and both parties expressly consent to such personal jurisdiction.
      </p>

      <h2>13. Dispute resolution</h2>
      <p>
        Before resorting to judicial instances, both parties agree to try to resolve any
        dispute through direct good-faith negotiation during a minimum period of 30
        days. If the dispute persists, the parties may resort to mediation before
        initiating a judicial process.
      </p>

      <h2>14. Changes to these Terms</h2>
      <p>
        We may modify these Terms occasionally to reflect changes in our practices,
        technology, legal obligations, or for other operational reasons. The current
        version will always be the one published on this page, with the &quot;last updated&quot;
        date at the beginning of the document. Continued use of the Site after the
        changes constitutes acceptance of the modified Terms.
      </p>

      <h2>15. General provisions</h2>
      <ul>
        <li>
          <strong>Entire agreement:</strong> these Terms, together with the applicable
          Services Agreement and our <Link href="/privacy">Privacy Policy</Link>,
          constitute the entire agreement between the parties.
        </li>
        <li>
          <strong>Severability:</strong> if any provision of these Terms is declared
          invalid or unenforceable, the remaining provisions shall remain in full force.
        </li>
        <li>
          <strong>No waiver:</strong> the fact that Top Level Agency does not exercise a
          right at a given time does not constitute a waiver of exercising it later.
        </li>
        <li>
          <strong>Assignment:</strong> you may not assign your rights or obligations
          under these Terms without our written consent.
        </li>
      </ul>

      <h2>16. Contact</h2>
      <p>If you have questions about these Terms, write to us:</p>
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
