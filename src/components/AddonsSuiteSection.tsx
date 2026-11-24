import React from "react";
import { AddonItem } from "../data/addonsData";
import { AddonsListCard } from "./AddonsListCard";

interface AddonsSuiteSectionProps {
  onSelectAddon: (addon: AddonItem) => void;
  onOpenConsultation: (addonName?: string) => void;
}

/**
 * The Business Central add-on suite: nine extensions the practice ships and
 * supports, each with a detail modal of its own at /addons/<slug>.
 *
 * It used to sit on the home page between the technology stack and the case
 * studies. It belongs to Solutions now, because the suite is a set of products
 * rather than a reason to keep reading the landing page, and the pillar grid
 * above it is what frames it. The id stays "addons" so the footer's link and any
 * saved anchor still land on the same band.
 */
export const AddonsSuiteSection: React.FC<AddonsSuiteSectionProps> = ({
  onSelectAddon,
  onOpenConsultation,
}) => (
  <section
    id="addons"
    className="py-20 bg-white dark:bg-[#03131c] text-slate-900 dark:text-white border-y border-slate-200/80 dark:border-blue-900/40 relative overflow-hidden scroll-mt-28"
  >
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="text-center mb-8 space-y-2">
        <p className="text-xs font-semibold text-blue-700 dark:text-sky-300">
          Microsoft Dynamics 365 Business Central Extensions
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-heading">
          Business Central Add-on Suite
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-300 max-w-xl mx-auto">
          Nine certified AL modules engineered directly inside Business Central to automate approvals, India GST, and external channel integrations.
        </p>
      </div>

      <AddonsListCard onSelectAddon={onSelectAddon} onOpenConsultation={onOpenConsultation} />
    </div>
  </section>
);
