import React from "react";
import { ArrowRight } from "lucide-react";

interface DiscoveryCtaBandProps {
  onOpenContact: (interest?: string) => void;
}

/**
 * The one conversion band that closes the home page: a single question, one
 * sentence about who the visitor is asking, and one action. It used to sit at
 * the foot of the capability bento; when that section went, this stayed, because
 * it is the last place on the page that offers a conversation before the footer.
 */
export const DiscoveryCtaBand: React.FC<DiscoveryCtaBandProps> = ({ onOpenContact }) => {
  return (
    <section
      id="schedule-a-session"
      className="relative bg-white py-16 border-t border-slate-200/80 text-left overflow-hidden"
    >
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 sm:p-8 rounded-2xl bg-blue-50/60 border border-blue-200/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <div className="text-sm font-bold text-slate-900">
              Ready to elevate your Microsoft Dynamics 365 footprint?
            </div>
            <div className="text-xs text-slate-600">
              Talk to certified Microsoft Solutions Practice Leads in New Delhi NCR &amp; Canada.
            </div>
          </div>
          <button
            onClick={() => onOpenContact("General Enterprise Consultation")}
            className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold transition shadow-sm cursor-pointer whitespace-nowrap flex items-center gap-2"
          >
            <span>Schedule Discovery Session</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default DiscoveryCtaBand;
