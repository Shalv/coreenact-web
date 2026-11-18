import React from "react";

/**
 * LogoMarquee
 * ---------------------------------------------------------------------------
 * A slow belt of the stack the practice actually ships on. It sits directly
 * under the hero so the first thing after the headline is evidence rather than
 * another paragraph. The track is duplicated and translated by half its width,
 * which is what makes the loop seamless without any JS timing.
 *
 * Every mark is shown in its published brand colours - no grayscale, no tint,
 * no dimming. A partner logo is a credential, and a credential you cannot read
 * the colour of is not a credential. Hovering only pauses the belt and lifts
 * the mark; it never recolours it.
 */

const MARKS: Array<{ src: string; alt: string }> = [
  { src: "/logos/dynamics-365-business-central.png", alt: "Dynamics 365 Business Central" },
  { src: "/logos/microsoft-dynamics-365.png", alt: "Microsoft Dynamics 365" },
  { src: "/logos/microsoft-copilot.svg", alt: "Microsoft Copilot" },
  { src: "/logos/microsoft-power-platform.webp", alt: "Microsoft Power Platform" },
  { src: "/logos/microsoft-power-bi.png", alt: "Microsoft Power BI" },
  { src: "/logos/microsoft-azure.png", alt: "Microsoft Azure" },
  { src: "/logos/microsoft-sql-server.svg", alt: "Microsoft SQL Server" },
  { src: "/logos/microsoft-loop.png", alt: "Microsoft Loop" },
  { src: "/logos/copilot-studio-agent.webp", alt: "Copilot Studio agents" },
  { src: "/logos/coreenact-payroll.png", alt: "Coreenact Payroll" },
  { src: "/logos/coreenact-360.png", alt: "Coreenact 360" },
  { src: "/logos/coreenact-educate.png", alt: "Coreenact Educate" },
];

export const LogoMarquee: React.FC = () => {
  const group = (keyPrefix: string, hidden = false) => (
    <div
      key={keyPrefix}
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-14 pr-14"
    >
      {MARKS.map((mark) => (
        <div
          key={`${keyPrefix}-${mark.src}`}
          className="flex shrink-0 items-center justify-center h-14 w-28 sm:w-32 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1"
        >
          <img
            src={mark.src}
            alt={mark.alt}
            loading="lazy"
            decoding="async"
            className="max-h-9 max-w-[72px] object-contain"
          />
        </div>
      ))}
    </div>
  );

  return (
    <section
      aria-label="Platforms and products Coreenact works with"
      className="relative py-10 overflow-hidden"
    >
      <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <p className="text-center text-[11px] font-mono uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">
          Enterprise platforms · Certified delivery
        </p>
      </div>

      {/* Two identical groups, so a -50% translate lands exactly on the seam */}
      <div
        className="group mt-7 flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_9%,#000_91%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,#000_9%,#000_91%,transparent)]"
      >
        <div className="flex min-w-max animate-marquee group-hover:[animation-play-state:paused]">
          {group("a")}
          {group("b", true)}
        </div>
      </div>
    </section>
  );
};

export default LogoMarquee;
