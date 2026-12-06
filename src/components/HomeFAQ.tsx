import React, { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";

interface HomeFAQProps { onOpenContact: (interest?: string) => void; }
const items = [
  { q: "How do we know whether Business Central is right for our organisation?", a: "We begin with a structured discovery of your operating model, reporting needs, integrations and growth plans. From there, we map requirements to standard Business Central capabilities, extensions and any justified custom development before recommending an implementation path." },
  { q: "Can you migrate us from an older Dynamics NAV environment?", a: "Yes. We assess your NAV version, customisations, data quality, integrations and statutory requirements, then define a controlled migration and cutover plan. Data reconciliation, user validation and rollback considerations are addressed before go-live." },
  { q: "Do you support Indian GST, e-invoicing and local compliance?", a: "We help configure and extend Business Central for relevant India localisation requirements, including GST workflows, e-invoicing and related reporting. The exact scope is validated against your legal entity structure and current statutory obligations." },
  { q: "Can Coreenact manage Business Central after go-live?", a: "Yes. Managed services can include functional and technical support, incident triage, release and environment coordination, enhancement delivery, user assistance and periodic health reviews under an agreed SLA." },
  { q: "How do AI and Power Platform fit into an ERP programme?", a: "We identify high-value workflows for Power Automate, Power Apps, Copilot and agentic AI, then connect them to governed business data and ERP processes. Automation is prioritised around measurable outcomes, security and human oversight." },
];
export const HomeFAQ: React.FC<HomeFAQProps> = ({ onOpenContact }) => {
 const [active, setActive] = useState<number | null>(0);
 return <section className="cx-faq-section">
  <div className="cx-faq-inner">
   <div className="cx-faq-intro"><p className="cx-eyebrow cx-eyebrow-dark"><span/> GOOD QUESTIONS, CLEAR ANSWERS</p><h2>Clarity before<br/>commitment.</h2><p>Choosing an ERP partner is a consequential decision. Here are answers to the questions we hear most often.</p><button className="cx-faq-contact" onClick={()=>onOpenContact("ERP transformation consultation")}>Talk through your requirements <ArrowUpRight size={16}/></button></div>
   <div className="cx-faq-list">{items.map((item,i)=><article className={active===i?"cx-faq-item is-open":"cx-faq-item"} key={item.q}><button aria-expanded={active===i} onClick={()=>setActive(active===i?null:i)}><span className="cx-faq-number">0{i+1}</span><strong>{item.q}</strong><ChevronDown size={18}/></button>{active===i&&<div className="cx-faq-answer">{item.a}</div>}</article>)}</div>
  </div>
 </section>;
};
