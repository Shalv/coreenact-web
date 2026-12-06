import React, { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";

interface HomeFAQProps {
  onOpenContact: (interest?: string) => void;
}

const items = [
  {
    q: "How do we know whether Business Central is right for our organisation?",
    a: "We begin with a structured discovery of your operating model, reporting needs, integrations and growth plans. From there, we map requirements to standard Business Central capabilities, extensions and any justified custom development before recommending an implementation path.",
  },
  {
    q: "Can you migrate us from an older Dynamics NAV environment?",
    a: "Yes. We assess your NAV version, customisations, data quality, integrations and statutory requirements, then define a controlled migration and cutover plan. Data reconciliation, user validation and rollback considerations are addressed before go-live.",
  },
  {
    q: "Do you support Indian GST, e-invoicing and local compliance?",
    a: "We help configure and extend Business Central for relevant India localisation requirements, including GST workflows, e-invoicing and related reporting. The exact scope is validated against your legal entity structure and current statutory obligations.",
  },
  {
    q: "Can Coreenact manage Business Central after go-live?",
    a: "Yes. Managed services can include functional and technical support, incident triage, release and environment coordination, enhancement delivery, user assistance and periodic health reviews under an agreed SLA.",
  },
  {
    q: "How do AI and Power Platform fit into an ERP programme?",
    a: "We identify high-value workflows for Power Automate, Power Apps, Copilot and agentic AI, then connect them to governed business data and ERP processes. Automation is prioritised around measurable outcomes, security and human oversight.",
  },
];

export const HomeFAQ: React.FC<HomeFAQProps> = ({ onOpenContact }) => {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section
      aria-labelledby="home-faq-heading"
      className="border-t border-slate-200 bg-[#f4f8f8] py-16 sm:py-24 text-left"
    >
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4 space-y-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#4c7284]">
              Good questions, clear answers
            </p>
            <h2
              id="home-faq-heading"
              className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#062536] [text-wrap:balance]"
            >
              Clarity before commitment.
            </h2>
            <p className="text-sm leading-relaxed text-[#515e64] max-w-sm">
              Choosing an ERP partner is a consequential decision. Here are answers to the
              architecture and delivery questions we hear most often.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onOpenContact("ERP transformation consultation")}
                className="inline-flex items-center gap-1.5 border-b border-[#093c56] pb-1 text-xs font-semibold text-[#093c56] hover:text-[#062536] cursor-pointer"
              >
                <span>Talk through your requirements</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white divide-y divide-slate-200 overflow-hidden">
            {items.map((item, i) => {
              const isOpen = active === i;
              return (
                <article key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setActive(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#f4f8f8] cursor-pointer"
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span className="font-mono tabular-nums text-xs font-semibold text-[#4e7b0d] shrink-0">
                        0{i + 1}
                      </span>
                      <strong className="font-heading text-sm sm:text-base font-semibold text-[#062536] leading-snug">
                        {item.q}
                      </strong>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#4c7284] transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#093c56]" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 pl-14 text-sm leading-relaxed text-[#515e64]">
                      {item.a}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeFAQ;
