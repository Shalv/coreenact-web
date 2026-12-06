import React from "react";
import { ArrowUpRight } from "lucide-react";

interface HomeCTAProps {
  onOpenContact: (interest?: string) => void;
}

const highlights = [
  { code: "D365 BC", detail: "Cloud ERP & AL Extensions" },
  { code: "India GST", detail: "NIC e-Invoice & Statutory" },
  { code: "Copilot AI", detail: "Autonomous Workflows" },
  { code: "24/7 NOC", detail: "15-min Critical SLA" },
];

export const HomeCTA: React.FC<HomeCTAProps> = ({ onOpenContact }) => (
  <section className="bg-[#f7fafb] py-12 sm:py-16 text-left">
    <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-[#093c56] bg-[#062536] p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div className="lg:col-span-7 space-y-4">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#cce69c]">
            Build What&apos;s Next
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#f7fafb] leading-[1.06] [text-wrap:balance]">
            Make your next move a connected one.
          </h2>
          <p className="max-w-xl text-sm sm:text-base leading-relaxed text-[#a1b6bf]">
            Bring your business challenge. We will help you shape a practical roadmap across
            Dynamics 365 Business Central, automation, and ongoing managed support.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onOpenContact("Enterprise transformation consultation")}
              className="inline-flex items-center gap-2 rounded-lg bg-[#85c602] px-6 py-3.5 text-sm font-semibold text-[#03131c] transition-colors hover:bg-[#a5d548] cursor-pointer whitespace-nowrap"
            >
              <span>Start a conversation</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
          {highlights.map((item) => (
            <div
              key={item.code}
              className="rounded-xl border border-white/12 bg-white/5 p-5"
            >
              <div className="font-mono text-sm font-bold text-[#cce69c]">
                {item.code}
              </div>
              <div className="mt-1.5 text-xs text-[#d3dee1] leading-snug">
                {item.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default HomeCTA;
