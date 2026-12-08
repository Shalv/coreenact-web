import React from "react";
import {
  Trash2,
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  Building,
  Globe,
  ShieldCheck,
  ArrowUp,
  ExternalLink,
} from "lucide-react";
import { COREENACT_CONTACT } from "../data/coreenactData";

interface DataDeletionPageProps {
  onOpenContact?: () => void;
  onNavigatePrivacy?: () => void;
}

type Block =
  | { kind: "p"; node: React.ReactNode }
  | { kind: "list"; items: React.ReactNode[] }
  | { kind: "ordered"; items: React.ReactNode[] };

interface Section {
  id: string;
  title: string;
  blocks: Block[];
}

const buildSections = (onNavigatePrivacy?: () => void): Section[] => [
  {
    id: "overview",
    title: "Overview",
    blocks: [
      {
        kind: "p",
        node: (
          <>
            At Coreenact Solutions Pvt. Ltd. (&ldquo;Coreenact,&rdquo; &ldquo;we,&rdquo;
            &ldquo;our&rdquo; or &ldquo;us&rdquo;), we respect your privacy and provide
            users with the ability to request deletion of their personal information from
            our systems.
          </>
        ),
      },
      {
        kind: "p",
        node: (
          <>
            For broader details on what information we collect and how we handle it,
            please review our{" "}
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
            .
          </>
        ),
      },
    ],
  },
  {
    id: "how-to-request",
    title: "How to Request Data Deletion",
    blocks: [
      {
        kind: "p",
        node: (
          <>
            If you have used our application, submitted an enquiry on our website, or
            connected your WhatsApp account with Coreenact, you can request deletion of
            your personal data by following these steps:
          </>
        ),
      },
      {
        kind: "ordered",
        items: [
          <>
            Contact our support team at{" "}
            <a
              href={`mailto:${COREENACT_CONTACT.email}?subject=${encodeURIComponent(
                "User Data Deletion Request - Coreenact"
              )}`}
              className="text-[#093c56] dark:text-sky-400 font-semibold hover:underline"
            >
              {COREENACT_CONTACT.email}
            </a>
            .
          </>,
          "Include your registered email address or phone number (including the WhatsApp number used, if applicable).",
          "Mention that you want your personal data deleted from Coreenact.",
        ],
      },
    ],
  },
  {
    id: "what-happens-next",
    title: "What Happens After Your Request?",
    blocks: [
      {
        kind: "list",
        items: [
          "We will verify your identity to protect your account and personal data.",
          "We will review your deletion request.",
          "Your eligible personal information will be deleted from our systems.",
          "We will notify you when the request has been processed.",
        ],
      },
    ],
  },
  {
    id: "data-retention",
    title: "Data Retention",
    blocks: [
      {
        kind: "p",
        node: (
          <>
            Certain information may be retained where required by applicable laws,
            regulatory obligations, or legitimate security requirements.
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
  if (block.kind === "ordered") {
    return (
      <ol className="space-y-2 pl-5 list-decimal marker:font-semibold marker:text-[#093c56] dark:marker:text-sky-400 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
        {block.items.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ol>
    );
  }
  return (
    <ul className="space-y-2 pl-5 list-disc marker:text-[#093c56] dark:marker:text-sky-400 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
      {block.items.map((item, idx) => (
        <li key={idx}>{item}</li>
      ))}
    </ul>
  );
};

export const DataDeletionPage: React.FC<DataDeletionPageProps> = ({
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
          <Trash2 className="w-3.5 h-3.5 text-[#093c56] dark:text-sky-400" />
          <span>Privacy &amp; Data Rights</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight font-heading">
          User Data Deletion Instructions
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg leading-relaxed">
          At Coreenact, we respect your privacy and provide users with the ability to
          request deletion of their personal information.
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
              For data deletion requests or privacy-related questions, reach out to our
              support team using the details below.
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
                  href={`mailto:${COREENACT_CONTACT.email}?subject=${encodeURIComponent(
                    "User Data Deletion Request - Coreenact"
                  )}`}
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
              <a
                href={`mailto:${contactOffice.email}?subject=${encodeURIComponent(
                  "User Data Deletion Request - Coreenact"
                )}`}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition inline-flex items-center gap-2"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Request Data Deletion via Email</span>
              </a>
              <button
                onClick={() => onOpenContact?.()}
                className="px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold text-xs transition cursor-pointer inline-flex items-center gap-2"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Contact Support Form</span>
              </button>
            </div>
          </section>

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
