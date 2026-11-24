/**
 * Presentation metadata for INDUSTRIES_CATALOG.
 *
 * The list page (/industries) and every detail page (/industries/:id) render
 * the same banners and Microsoft product badges, so the mapping lives here
 * rather than inside one of the two components.
 */
import React from "react";
import {
  Factory,
  GraduationCap,
  ShoppingBag,
  Zap,
  Briefcase,
  HardHat,
  Ship,
  Stethoscope,
  Truck,
  Layers,
} from "lucide-react";
import industryOpsImg from "../assets/images/indian_industry_ops_1790050360620.jpg";
import copilotBcImg from "../assets/images/copilot_dynamics_business_central_1790325891460.jpg";
import spotlightEdcoreImg from "../assets/images/spotlight_edcore_campus_1795506833684.jpg";
import enterpriseTeamImg from "../assets/images/enterprise_consulting_team_1790047798645.jpg";
import cloudInfraImg from "../assets/images/cloud_infrastructure_noc_1794976150229.jpg";
import cybersecurityImg from "../assets/images/cybersecurity_governance_shield_1794976148943.jpg";
import dynamicsCoreImg from "../assets/images/dynamics_365_core_erp_1790754528919.jpg";
import heroArchitecturalStudioImg from "../assets/images/hero_architectural_studio_1795509423451.jpg";
import indianEnterpriseTeamImg from "../assets/images/indian_enterprise_team_1790050320734.jpg";

export const INDUSTRY_IMAGES: Record<string, string> = {
  manufacturing: industryOpsImg,
  fmcg: dynamicsCoreImg,
  retail: copilotBcImg,
  education: spotlightEdcoreImg,
  "professional-services": enterpriseTeamImg,
  construction: heroArchitecturalStudioImg,
  "maritime-logistics": cloudInfraImg,
  healthcare: cybersecurityImg,
  distribution: indianEnterpriseTeamImg,
};

export const INDUSTRY_MS_APP: Record<
  string,
  "business-central" | "power-bi" | "copilot" | "teams" | "power-apps" | "azure" | "dataverse" | "power-automate"
> = {
  manufacturing: "business-central",
  fmcg: "power-bi",
  retail: "business-central",
  education: "business-central",
  "professional-services": "teams",
  construction: "power-apps",
  "maritime-logistics": "azure",
  healthcare: "dataverse",
  distribution: "power-automate",
};

/** Industry catalogue icons are stored by name, so resolve them in one place. */
export const getIndustryIcon = (iconName: string) => {
  switch (iconName) {
    case "Factory":
      return <Factory className="w-5 h-5" />;
    case "GraduationCap":
      return <GraduationCap className="w-5 h-5" />;
    case "ShoppingBag":
      return <ShoppingBag className="w-5 h-5" />;
    case "Zap":
      return <Zap className="w-5 h-5" />;
    case "Briefcase":
      return <Briefcase className="w-5 h-5" />;
    case "HardHat":
      return <HardHat className="w-5 h-5" />;
    case "Ship":
      return <Ship className="w-5 h-5" />;
    case "Stethoscope":
      return <Stethoscope className="w-5 h-5" />;
    case "Truck":
      return <Truck className="w-5 h-5" />;
    default:
      return <Layers className="w-5 h-5" />;
  }
};
