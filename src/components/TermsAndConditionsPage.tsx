import React from "react";
import {
  FileText,
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  Building,
  Globe,
  Scale,
  ArrowUp,
  ExternalLink,
} from "lucide-react";
import { COREENACT_CONTACT } from "../data/coreenactData";

interface TermsAndConditionsPageProps {
  onOpenContact?: () => void;
  onNavigatePrivacy?: () => void;
}

type Block =
  | { kind: "p"; node: React.ReactNode }
  | { kind: "list"; items: React.ReactNode[] }
  | { kind: "sub"; title: string; node?: React.ReactNode; items?: React.ReactNode[] };

interface Section {
  id: string;
  title: string;
  blocks: Block[];
}

const buildSections = (onNavigatePrivacy?: () => void): Section[] => [
  {
    id: "acceptance-of-terms",
    title: "Acceptance of Terms",
    blocks: [
      {
        kind: "p",
        node: (
          <>
            These Terms and Conditions (&ldquo;Terms&rdquo;) govern your access to and use
            of the website operated by Coreenact Solutions Pvt. Ltd.
            (&ldquo;Coreenact,&rdquo; &ldquo;we,&rdquo; &ldquo;our&rdquo; or
            &ldquo;us&rdquo;) at{" "}
            <a
              href="https://www.coreenact.com/"
              className="text-[#093c56] dark:text-sky-400 font-semibold hover:underline"
            >
              https://www.coreenact.com/
            </a>{" "}
            (the &ldquo;Website&rdquo;), including any enquiry forms, consultation
            requests, live chat features, resources, and informational pages made
            available through it.
          </>
        ),
      },
      {
        kind: "p",
        node: (
          <>
            By accessing or using this Website, you agree to be bound by these Terms. If
            you are accessing the Website on behalf of a company or other legal entity,
            you represent that you have the authority to bind that entity to these Terms.
            If you do not agree with these Terms, please discontinue use of the Website.
          </>
        ),
      },
    ],
  },
  {
    id: "scope-of-website",
    title: "Scope of Website and Informational Content",
    blocks: [
      {
        kind: "p",
        node: (
          <>
            The Website provides general information about Coreenact&rsquo;s consulting
            practice, Microsoft Dynamics 365 Business Central implementations, NAV-to-Cloud
            migrations, India statutory localization, Copilot and AI agent architectures,
            managed services, and related enterprise solutions.
          </>
        ),
      },
      {
        kind: "p",
        node: (
          <>
            All descriptions, case study metrics, delivery timelines (such as illustrative
            implementation or migration timeframes), and technical overviews on this
            Website are provided for informational purposes only. They do not constitute a
            binding offer, service-level commitment, or professional, legal, accounting,
            or tax advice.
          </>
        ),
      },
    ],
  },
  {
    id: "client-engagements",
    title: "Consulting Services and Client Engagements",
    blocks: [
      {
        kind: "p",
        node: (
          <>
            Any commercial engagement with Coreenact&mdash;including ERP advisory,
            implementation, migration, audit, customization, licensing, or managed
            support&mdash;is governed exclusively by a separate written agreement executed
            by both parties, such as a Master Services Agreement (MSA), Statement of Work
            (SOW), Service Level Agreement (SLA), and, where applicable, a Data Processing
            Agreement (DPA).
          </>
        ),
      },
      {
        kind: "p",
        node: (
          <>
            In the event of any conflict between these Website Terms and the terms of a
            signed MSA, SOW, or SLA, the provisions of the signed commercial agreement will
            prevail with respect to the services covered by that agreement.
          </>
        ),
      },
    ],
  },
  {
    id: "acceptable-use",
    title: "Acceptable Use",
    blocks: [
      {
        kind: "p",
        node: (
          <>
            You agree to use the Website only for lawful business and informational
            purposes. In particular, you must not:
          </>
        ),
      },
      {
        kind: "list",
        items: [
          "Attempt to gain unauthorized access to any part of the Website, its underlying servers, APIs, CMS endpoints, or connected systems.",
          "Use automated scripts, bots, scrapers, or crawlers to extract, mirror, or harvest Website content or enquiry channels in a manner that degrades performance or bypasses access controls.",
          "Interfere with, disrupt, or overload the Website, its live chat service, or any security or rate-limiting mechanisms.",
          "Submit false, misleading, defamatory, infringing, or malicious information through our contact forms, consultation pop-ups, or live chat.",
          "Use the Website or any content obtained from it to build a competing directory, impersonate Coreenact, or misrepresent an affiliation with us.",
        ],
      },
    ],
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property Rights",
    blocks: [
      {
        kind: "sub",
        title: "Coreenact content and brand",
        node: (
          <>
            All original content on this Website&mdash;including text, layout, visual
            assets, graphics, solution frameworks, add-on descriptions, and underlying
            software code&mdash;is owned by or licensed to Coreenact Solutions Pvt. Ltd.
            and is protected by applicable copyright, trademark, and intellectual property
            laws. You may view, download, or print pages for internal business evaluation,
            provided you do not modify the materials or remove proprietary notices.
          </>
        ),
      },
      {
        kind: "sub",
        title: "Third-party trademarks",
        node: (
          <>
            Microsoft, Dynamics 365, Dynamics NAV, Business Central, Microsoft Copilot,
            Copilot Studio, Power BI, Microsoft Fabric, Microsoft Entra ID, and Azure are
            trademarks or registered trademarks of Microsoft Corporation. All other
            product and company names mentioned on the Website belong to their respective
            owners and are used strictly for identification and descriptive purposes.
          </>
        ),
      },
    ],
  },
  {
    id: "confidentiality-and-privacy",
    title: "Enquiry Submissions and Privacy",
    blocks: [
      {
        kind: "p",
        node: (
          <>
            Unless covered by a separate executed Non-Disclosure Agreement (NDA),
            information you submit through public Website forms or live chat should be
            limited to general project scoping details. Please do not transmit sensitive
            credentials, production database exports, or regulated personal data through
            unencrypted Website forms.
          </>
        ),
      },
      {
        kind: "p",
        node: (
          <>
            Our collection and handling of personal information submitted through this
            Website are described in our{" "}
            {onNavigatePrivacy ? (
              <button
                type="button"
                onClick={onNavigatePrivacy}
                className="text-[#093c56] dark:text-sky-400 font-semibold hover:underline cursor-pointer"
              >
                Privacy Policy
              </button>
            ) : (
              <a
                href="/privacy-policy"
                className="text-[#093c56] dark:text-sky-400 font-semibold hover:underline"
              >
                Privacy Policy
              </a>
            )}
            , which forms part of your understanding of how the Website operates.
          </>
        ),
      },
    ],
  },
  {
    id: "third-party-links",
    title: "Third-Party Links and External Services",
    blocks: [
      {
        kind: "p",
        node: (
          <>
            The Website may include links to external resources and platforms&mdash;such
            as Microsoft Learn documentation, Microsoft AppSource, WhatsApp, Google Maps,
            or social media profiles&mdash;for your convenience. Coreenact does not control
            and is not responsible for the content, availability, security, or terms of
            any third-party website or service. Accessing external links is at your own
            discretion and subject to the respective third party&rsquo;s terms.
          </>
        ),
      },
    ],
  },
  {
    id: "disclaimers",
    title: "Disclaimers and No Warranties",
    blocks: [
      {
        kind: "p",
        node: (
          <>
            The Website and its content are provided on an &ldquo;as is&rdquo; and
            &ldquo;as available&rdquo; basis. To the fullest extent permitted by law,
            Coreenact disclaims all warranties of any kind, whether express, implied, or
            statutory, including implied warranties of merchantability, fitness for a
            particular purpose, title, and non-infringement.
          </>
        ),
      },
      {
        kind: "p",
        node: (
          <>
            We do not warrant that the Website will be uninterrupted, timely, secure, or
            free from errors or defects, or that any technical documentation or release
            summaries reflect the latest third-party vendor updates at every moment.
          </>
        ),
      },
    ],
  },
  {
    id: "limitation-of-liability",
    title: "Limitation of Liability",
    blocks: [
      {
        kind: "p",
        node: (
          <>
            To the maximum extent permitted by applicable law, Coreenact Solutions Pvt.
            Ltd., its directors, employees, and affiliates will not be liable for any
            indirect, incidental, special, consequential, or punitive damages, or for any
            loss of profits, revenue, data, or business opportunity arising out of or in
            connection with your access to, use of, or inability to use the Website.
          </>
        ),
      },
      {
        kind: "p",
        node: (
          <>
            Nothing in these Terms limits or excludes liability that cannot legally be
            limited or excluded under applicable law.
          </>
        ),
      },
    ],
  },
  {
    id: "indemnification",
    title: "Indemnification",
    blocks: [
      {
        kind: "p",
        node: (
          <>
            You agree to indemnify and hold harmless Coreenact Solutions Pvt. Ltd. and its
            officers, employees, and partners from and against any claims, liabilities,
            damages, losses, and reasonable legal expenses arising out of your breach of
            these Terms or your misuse of the Website.
          </>
        ),
      },
    ],
  },
  {
    id: "governing-law",
    title: "Governing Law and Jurisdiction",
    blocks: [
      {
        kind: "p",
        node: (
          <>
            These Terms and any dispute or claim arising out of or in connection with your
            use of the Website are governed by the laws of India, without regard to
            conflict-of-law principles. Subject to any mandatory local laws that apply to
            you, the courts located in Faridabad, Haryana, India shall have exclusive
            jurisdiction over disputes arising from these Website Terms.
          </>
        ),
      },
      {
        kind: "p",
        node: (
          <>
            For formal client engagements delivered through our North America hub or under
            region-specific contracts, governing law and dispute resolution are set out in
            the applicable MSA or SOW.
          </>
        ),
      },
    ],
  },
  {
    id: "changes-to-terms",
    title: "Changes to These Terms",
    blocks: [
      {
        kind: "p",
        node: (
          <>
            We may update these Terms from time to time to reflect changes in our Website,
            services, or applicable legal requirements. The updated version will be posted
            on this page with a revised &ldquo;Last updated&rdquo; date. Your continued
            use of the Website after changes are posted constitutes acceptance of the
            updated Terms.
          </>
        ),
      },
    ],
  },
];

const BlockRenderer: React.FC<{ block: Block }> = ({ block }) => {
  if (block.kind === "p") {
    return (
      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
        {block.node}
      </p>
    );
  }
  if (block.kind === "list") {
    return (
      <ul className="space-y-2 pl-5 list-disc marker:text-[#093c56] dark:marker:text-sky-400 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
        {block.items.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    );
  }
  return (
    <div className="space-y-2 pt-1">
      <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
        {block.title}
      </h3>
      {block.node && (
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          {block.node}
        </p>
      )}
      {block.items && (
        <ul className="space-y-2 pl-5 list-disc marker:text-[#093c56] dark:marker:text-sky-400 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          {block.items.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export const TermsAndConditionsPage: React.FC<TermsAndConditionsPageProps> = ({
  onOpenContact,
  onNavigatePrivacy,
}) => {
  const contactOffice = COREENACT_CONTACT.offices[0];
  const sections = React.useMemo(
    () => buildSections(onNavigatePrivacy),
    [onNavigatePrivacy]
  );

  return (
    <div className="py-12 sm:py-20 max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 text-left">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold">
          <FileText className="w-3.5 h-3.5 text-[#093c56] dark:text-sky-400" />
          <span>Legal &amp; Terms</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight font-heading">
          Terms &amp; Conditions
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg leading-relaxed">
          The terms governing your access to the Coreenact website, informational
          resources, enquiry channels, and how commercial engagements are contracted.
        </p>
      </div>

      {/* Index + body */}
      <div className="grid grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)] gap-8 lg:gap-12 mt-14">
        <aside className="hidden lg:block">
          <div className="sticky top-28 space-y-1.5">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              On this page
            </p>
            <nav className="space-y-0.5 max-h-[calc(100vh-12rem)] overflow-y-auto pr-1">
              {sections.map((section, index) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="block text-xs text-slate-500 dark:text-slate-400 hover:text-[#093c56] dark:hover:text-sky-400 transition leading-snug py-0.5"
                >
                  <span className="font-bold text-slate-400 dark:text-slate-600 mr-1.5">
                    {index + 1}.
                  </span>
                  {section.title}
                </a>
              ))}
              <a
                href="#contact"
                className="block text-xs text-slate-500 dark:text-slate-400 hover:text-[#093c56] dark:hover:text-sky-400 transition leading-snug py-0.5"
              >
                <span className="font-bold text-slate-400 dark:text-slate-600 mr-1.5">
                  {sections.length + 1}.
                </span>
                Contact Us
              </a>
            </nav>
          </div>
        </aside>

        <div className="max-w-3xl mx-auto lg:mx-0 space-y-12">
          {sections.map((section, index) => (
            <section key={section.id} id={section.id} className="scroll-mt-28 space-y-4">
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-100 font-heading flex items-baseline gap-2.5">
                <span className="text-[#093c56] dark:text-sky-400 tabular-nums">
                  {index + 1}.
                </span>
                {section.title}
              </h2>
              <div className="space-y-4">
                {section.blocks.map((block, blockIndex) => (
                  <BlockRenderer key={blockIndex} block={block} />
                ))}
              </div>
            </section>
          ))}

          {/* Contact */}
          <section id="contact" className="scroll-mt-28 space-y-4">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-100 font-heading flex items-baseline gap-2.5">
              <span className="text-[#093c56] dark:text-sky-400 tabular-nums">
                {sections.length + 1}.
              </span>
              Contact Us
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              If you have questions about these Terms and Conditions or require a copy of
              our standard commercial contracting terms for an upcoming engagement, please
              reach out to our team.
            </p>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
              <div className="flex items-start gap-3">
                <Building className="w-4 h-4 text-[#093c56] dark:text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    Company
                  </p>
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    Coreenact Solutions Pvt. Ltd.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href={`mailto:${COREENACT_CONTACT.email}`}
                  className="flex items-start gap-3 group"
                >
                  <Mail className="w-4 h-4 text-[#093c56] dark:text-sky-400 shrink-0 mt-0.5" />
                  <span>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Email
                    </span>
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-[#093c56] dark:group-hover:text-sky-400 transition">
                      {COREENACT_CONTACT.email}
                    </span>
                  </span>
                </a>

                <a
                  href={`tel:+91${COREENACT_CONTACT.phoneRaw}`}
                  className="flex items-start gap-3 group"
                >
                  <Phone className="w-4 h-4 text-[#093c56] dark:text-sky-400 shrink-0 mt-0.5" />
                  <span>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Phone
                    </span>
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-[#093c56] dark:group-hover:text-sky-400 transition">
                      {COREENACT_CONTACT.phone}
                    </span>
                  </span>
                </a>

                <a
                  href={COREENACT_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 group"
                >
                  <MessageCircle className="w-4 h-4 text-[#093c56] dark:text-sky-400 shrink-0 mt-0.5" />
                  <span>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      WhatsApp
                    </span>
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-[#093c56] dark:group-hover:text-sky-400 transition inline-flex items-center gap-1">
                      {COREENACT_CONTACT.phone}
                      <ExternalLink className="w-3 h-3 opacity-60" />
                    </span>
                  </span>
                </a>

                <a
                  href="https://www.coreenact.com/"
                  className="flex items-start gap-3 group"
                >
                  <Globe className="w-4 h-4 text-[#093c56] dark:text-sky-400 shrink-0 mt-0.5" />
                  <span>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Website
                    </span>
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-[#093c56] dark:group-hover:text-sky-400 transition">
                      https://www.coreenact.com/
                    </span>
                  </span>
                </a>
              </div>

              <div className="pt-1 space-y-3 border-t border-slate-200 dark:border-slate-800">
                {COREENACT_CONTACT.offices.map((office) => (
                  <div key={office.id} className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#093c56] dark:text-sky-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                        {office.region}
                      </p>
                      <p className="text-sm text-slate-700 dark:text-slate-300 leading-snug">
                        {office.address}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={() => onOpenContact?.()}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition cursor-pointer inline-flex items-center gap-2"
              >
                <Scale className="w-3.5 h-3.5" />
                <span>Questions About Terms? Contact Us</span>
              </button>
              <a
                href={`mailto:${contactOffice.email}?subject=${encodeURIComponent(
                  "Terms & Conditions inquiry - Coreenact website"
                )}`}
                className="px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold text-xs transition inline-flex items-center gap-2"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email Us</span>
              </a>
            </div>
          </section>

          {/* Closing note */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-5">
            <div className="flex items-start gap-3">
              <Scale className="w-4 h-4 text-slate-400 dark:text-slate-500 shrink-0 mt-0.5" />
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed italic">
                These Terms and Conditions apply to general use of the Coreenact website.
                Commercial consulting, software licensing, and managed support services
                are governed by separate written agreements executed between Coreenact
                Solutions Pvt. Ltd. and the client.
              </p>
            </div>
          </div>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-[#093c56] dark:hover:text-sky-400 transition inline-flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </div>
  );
};
