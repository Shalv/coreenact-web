import React from "react";
import { ArrowUpRight, MoveUpRight } from "lucide-react";
interface HomeCTAProps { onOpenContact: (interest?: string) => void; }
export const HomeCTA: React.FC<HomeCTAProps> = ({onOpenContact}) => (
 <section className="cx-final-cta">
  <div className="cx-final-cta-bg" aria-hidden="true"/>
  <div className="cx-final-cta-inner">
   <p className="cx-eyebrow"><span/> BUILD WHAT'S NEXT</p>
   <h2>Make your next<br/>move a connected one.</h2>
   <p>Bring your business challenge. We'll help you shape a practical path across ERP, automation and ongoing support.</p>
   <button className="cx-button-primary" onClick={()=>onOpenContact("Enterprise transformation consultation")}>Start a conversation <ArrowUpRight size={17}/></button>
   <span className="cx-cta-index">COREENACT SOLUTIONS <i/> MICROSOFT BUSINESS APPLICATIONS</span>
  </div>
  <div className="cx-cta-mark" aria-hidden="true"><MoveUpRight size={76} strokeWidth={0.7}/></div>
 </section>
);
