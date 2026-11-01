import React from "react";
import { useMotionReduced } from "../../lib/motion";

/**
 * ManufacturingProcess
 * ---------------------------------------------------------------------------
 * The hero backdrop: a working process drawing of a manufacturing ERP run -
 * demand, schedule, materials, procurement, then shop floor, quality,
 * warehouse and ledger - plumbed together with work moving along the lines.
 *
 * It is drawn rather than photographed for three reasons: it stays crisp at any
 * viewport (footage upscaled to 1578px cannot), every element can be given a
 * real process name instead of abstract motion, and it scales down to nothing on
 * a slow connection. The clip behind it in HeroFilm only supplies light - this
 * layer is what says what the practice actually does. The composition
 * deliberately leaves the centre column empty, which is where the headline sits,
 * so the plant lives in the margins and the words stand on shade.
 *
 * Two layouts are drawn, never both: a wide one for desktop, where the caption
 * column leaves the flanks free, and a tall one for phones, where the flow
 * descends through the middle. Under reduced motion nothing loops, nothing
 * travels and the gears stop, but the drawing itself stays complete.
 *
 * The cadence is deliberately slow - eleven seconds to walk a spine, a minute
 * and a half per gear turn - because a plant that hums reads as work, while one
 * that flickers reads as a screensaver.
 */

/* --- The stages, in the order a plant actually runs them ------------------- */

interface Stage {
  readonly key: string;
  readonly label: string;
  readonly short: string;
  readonly code: string;
  readonly icon: keyof typeof ICONS;
}

const STAGES: readonly Stage[] = [
  { key: "demand", label: "Demand Planning", short: "Demand", code: "MRP", icon: "trend" },
  { key: "mps", label: "Production Scheduling", short: "Schedule", code: "MPS", icon: "calendar" },
  { key: "bom", label: "Bill of Materials", short: "Bill of Mat.", code: "BOM", icon: "layers" },
  { key: "proc", label: "Procurement", short: "Procure", code: "PO", icon: "cart" },
  { key: "shop", label: "Shop Floor Control", short: "Shop Floor", code: "SFC", icon: "gear" },
  { key: "qc", label: "Quality Control", short: "Quality", code: "QC", icon: "shield" },
  { key: "wh", label: "Warehouse & Shipping", short: "Warehouse", code: "WMS", icon: "box" },
  { key: "fin", label: "Finance & Insights", short: "Ledger", code: "GL", icon: "bars" },
];

/* --- Line icons, each drawn in a 20 x 20 box ------------------------------- */

const ICONS = {
  trend: (
    <>
      <path d="M2 3v14h16" />
      <path d="M5 13.4 9 9.2l3 2.7 5-6.2" />
    </>
  ),
  calendar: (
    <>
      <path d="M2.6 4.6h14.8v13H2.6z" />
      <path d="M2.6 8.8h14.8M7.4 8.8V17.6" />
    </>
  ),
  layers: (
    <>
      <path d="M10 2.6 2.8 6.5 10 10.4l7.2-3.9-7.2-3.9Z" />
      <path d="M2.8 11.6 10 15.5l7.2-3.9" />
    </>
  ),
  cart: (
    <>
      <path d="M2 3.4h2.4L6.4 12h8.2l1.9-6.4H5.2" />
      <circle cx="8.2" cy="15.8" r="1.3" />
      <circle cx="13.9" cy="15.8" r="1.3" />
    </>
  ),
  gear: (
    <>
      <circle cx="10" cy="10" r="3.1" />
      <path d="M10 1.8v2.7M10 15.5v2.7M1.8 10h2.7M15.5 10h2.7M4.2 4.2l1.9 1.9M13.9 13.9l1.9 1.9M15.8 4.2 13.9 6.1M6.1 13.9l-1.9 1.9" />
    </>
  ),
  shield: (
    <>
      <path d="M10 2.2 16.6 4.7v5c0 3.6-2.7 6.4-6.6 8-3.9-1.6-6.6-4.4-6.6-8v-5L10 2.2Z" />
      <path d="M6.9 10.1 9.2 12.4 13.3 8" />
    </>
  ),
  box: (
    <>
      <path d="M2.6 7.2 10 3.2l7.4 4v8.6H2.6V7.2Z" />
      <path d="M7.5 15.8v-5h5v5" />
    </>
  ),
  bars: (
    <>
      <path d="M2.4 17.2h15.2" />
      <path d="M5.4 17.2V9.6M10 17.2V4.4M14.6 17.2v-4.9" />
    </>
  ),
} as const;

/* --- The drawing carries no colours. Every part is named, and the paint comes
       from the HERO STAGE PALETTE tokens in src/index.css, so the same artwork
       reads as a blueprint on white or as a lit schematic in the dark theme. --- */

/* --------------------------------------------------------------------------- */

const Packet: React.FC<{ d: string; dur: number; delay: number }> = ({ d, dur, delay }) => (
  <g>
    <circle r={7} className="px-packet-halo">
      <animateMotion dur={`${dur}s`} begin={`-${delay}s`} repeatCount="indefinite" path={d} />
    </circle>
    <circle r={2.4} className="px-packet-core">
      <animateMotion dur={`${dur}s`} begin={`-${delay}s`} repeatCount="indefinite" path={d} />
    </circle>
  </g>
);

const Gear: React.FC<{
  cx: number;
  cy: number;
  r: number;
  teeth?: number;
  reverse?: boolean;
}> = ({ cx, cy, r, teeth = 12, reverse = false }) => {
  const spokes = Array.from({ length: teeth }, (_, i) => {
    const a = (i / teeth) * Math.PI * 2;
    return (
      <line
        key={i}
        x1={Math.cos(a) * r * 0.94}
        y1={Math.sin(a) * r * 0.94}
        x2={Math.cos(a) * r * 1.18}
        y2={Math.sin(a) * r * 1.18}
        strokeWidth={r * 0.16}
        strokeLinecap="round"
      />
    );
  });

  return (
    <g transform={`translate(${cx} ${cy})`} className="px-gear-host" strokeWidth={1.2}>
      <g className={reverse ? "px-gear px-gear-rev" : "px-gear"}>
        <circle r={r} />
        <circle r={r * 0.32} />
        {spokes}
      </g>
    </g>
  );
};

const Chip: React.FC<{
  x: number;
  y: number;
  w: number;
  stage: Stage;
  index: number;
  animate: boolean;
}> = ({ x, y, w, stage, index, animate }) => {
  const half = w / 2;

  return (
    <g transform={`translate(${x} ${y})`}>
      <rect className="px-chip" x={-half} y={-24} width={w} height={48} rx={13} />
      <g
        transform={`translate(${-half + 13} -10)`}
        className="px-chip-icon"
        strokeWidth={1.25}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {ICONS[stage.icon]}
      </g>
      <text className="px-proc-label" x={-half + 42} y={-1}>
        {stage.label}
      </text>
      <text className="px-proc-code" x={-half + 42} y={14}>
        {stage.code}
      </text>
      <circle
        className={animate ? "px-node-ring" : undefined}
        cx={half - 16}
        cy={-12}
        r={4}
        fill="none"
        strokeWidth={1}
        opacity={animate ? undefined : 0.3}
        style={{ animationDelay: `${index * 0.8}s` }}
      />
      <circle
        className={animate ? "px-lamp" : undefined}
        cx={half - 16}
        cy={-12}
        r={2}
        opacity={animate ? undefined : 0.3}
        style={{ animationDelay: `${index * 0.6}s` }}
      />
    </g>
  );
};

/** A small annotated instrument: a line that keeps drawing itself, and a row of
    bars that move. No figures, because the site does not have any to show here. */
const Panel: React.FC<{ x: number; y: number; w: number; h: number; caption: string; animate: boolean }> = ({
  x,
  y,
  w,
  h,
  caption,
  animate,
}) => {
  const bars = [0, 1, 2, 3, 4, 5];

  return (
    <g transform={`translate(${x} ${y})`}>
      <rect className="px-chip" width={w} height={h} rx={12} />
      <text className="px-proc-code" x={14} y={20}>
        {caption}
      </text>
      <path
        className="px-spark-line"
        pathLength={1}
        d={`M14 ${h - 26} C ${w * 0.18} ${h - 44}, ${w * 0.26} ${h - 14}, ${w * 0.38} ${h - 30} S ${w * 0.56} ${h - 52}, ${w * 0.68} ${h - 22} S ${w * 0.86} ${h - 40}, ${w - 14} ${h - 34}`}
        strokeWidth={1.4}
        strokeLinecap="round"
      />
      <g>
        {bars.map((b) => (
          <rect
            key={b}
            className={animate ? "px-bar" : undefined}
            x={14 + b * 9}
            y={h - 18 - (10 + (b % 3) * 6)}
            width={4}
            height={10 + (b % 3) * 6}
            rx={1.5}
            style={{ animationDelay: `${b * 0.45}s` }}
          />
        ))}
      </g>
    </g>
  );
};

/* --- Wide composition ------------------------------------------------------ */

const W = 1600;
const H = 900;
const LEFT_X = 180;
const RIGHT_X = 1420;
const CHIP_W = 250;
const ROWS = [232, 384, 536, 688];

const SPINE_LEFT = `M${LEFT_X} ${ROWS[0]} V${ROWS[3]}`;
const SPINE_RIGHT = `M${RIGHT_X} ${ROWS[3]} V${ROWS[0]}`;
const TRANSFER = `M${LEFT_X} ${ROWS[3]} C${LEFT_X} 786, 292 818, 476 818 H1124 C1308 818, ${RIGHT_X} 786, ${RIGHT_X} ${ROWS[3]}`;
const FEEDBACK = `M${RIGHT_X} ${ROWS[0]} C${RIGHT_X} 146, 1300 132, 1150 132 H450 C300 132, ${LEFT_X} 146, ${LEFT_X} ${ROWS[0]}`;

const Wide = ({ animate }: { animate: boolean }) => (
  <>
    <rect width={W} height={H} fill="url(#pxGrid)" />
    {/* One floor datum running the width, with the conveyor set into it */}
    <line className="px-hair-line" x1={0} y1={862} x2={300} y2={862} strokeWidth={1} />
    <line className="px-hair-line" x1={580} y1={862} x2={W} y2={862} strokeWidth={1} />

    {/* Machine silhouettes, parked in the corners so they never compete with type */}
    <Gear cx={82} cy={118} r={44} teeth={13} />
    <Gear cx={1518} cy={752} r={54} teeth={15} reverse />
    <Gear cx={1546} cy={642} r={22} teeth={9} />

    {/* The wires, and the work travelling along them */}
    {[SPINE_LEFT, SPINE_RIGHT, TRANSFER, FEEDBACK].map((d, i) => (
      <path key={`base-${i}`} className="px-stream" d={d} />
    ))}
    {[SPINE_LEFT, SPINE_RIGHT, TRANSFER, FEEDBACK].map((d, i) => (
      <path
        key={`flow-${i}`}
        className="px-stream-flow"
        d={d}
        style={{ animationDuration: i > 1 ? "23s" : "17s", animationDelay: `-${i * 3.6}s` }}
      />
    ))}
    {animate && (
      <>
        <Packet d={SPINE_LEFT} dur={11} delay={0} />
        <Packet d={SPINE_LEFT} dur={11} delay={5.5} />
        <Packet d={SPINE_RIGHT} dur={11} delay={2.8} />
        <Packet d={SPINE_RIGHT} dur={11} delay={8.2} />
        <Packet d={TRANSFER} dur={19} delay={0} />
        <Packet d={TRANSFER} dur={19} delay={6.3} />
        <Packet d={TRANSFER} dur={19} delay={12.6} />
        <Packet d={FEEDBACK} dur={19} delay={3.2} />
        <Packet d={FEEDBACK} dur={19} delay={9.5} />
        <Packet d={FEEDBACK} dur={19} delay={15.8} />
      </>
    )}

    {/* Stages: planning and materials down the left, execution and money up the
        right, and the loop closing itself - which is what an ERP run actually is */}
    {STAGES.slice(0, 4).map((stage, i) => (
      <Chip key={stage.key} x={LEFT_X} y={ROWS[i]} w={CHIP_W} stage={stage} index={i} animate={animate} />
    ))}
    {STAGES.slice(4).map((stage, i) => (
      <Chip key={stage.key} x={RIGHT_X} y={ROWS[3 - i]} w={CHIP_W} stage={stage} index={i + 4} animate={animate} />
    ))}

    <Panel x={46} y={744} w={232} h={104} caption="PROCESS FLOW" animate={animate} />
    <Panel x={1352} y={20} w={200} h={104} caption="MATERIAL FLOW" animate={animate} />

    {/* A conveyor at the foot of the drawing, carrying work in board boxes */}
    <g transform="translate(300 862)">
      <clipPath id="pxBeltClip">
        <rect x={0} y={-18} width={280} height={22} />
      </clipPath>
      <line x1={0} y1={0} x2={280} y2={0} className="px-stream" />
      <g clipPath="url(#pxBeltClip)">
        {[0, 1, 2, 3].map((t) => (
          <g key={t} transform={`translate(${t * 96} 0)`}>
            <g className={animate ? "px-belt-run" : undefined}>
              <rect className="px-chip" x={-11} y={-14} width={22} height={13} rx={2.5} />
            </g>
          </g>
        ))}
      </g>
    </g>
  </>
);

/* --- Tall composition ------------------------------------------------------ */

const TW = 420;
const TH = 1180;
const T_ROWS = [176, 288, 400, 512, 624, 736, 848, 960];
const T_XS = T_ROWS.map((_, i) => (i % 2 === 0 ? 112 : 308));

/** One continuous curve through every stage centre, so the eye can follow the run. */
const T_SPINE = (() => {
  let d = `M${T_XS[0]} ${T_ROWS[0]}`;
  for (let i = 1; i < T_ROWS.length; i += 1) {
    const my = (T_ROWS[i - 1] + T_ROWS[i]) / 2;
    d += ` C${T_XS[i - 1]} ${my}, ${T_XS[i]} ${my}, ${T_XS[i]} ${T_ROWS[i]}`;
  }
  return d;
})();

/** The same run closing on itself up the far edge. */
const T_LOOP = `M${T_XS[7]} ${T_ROWS[7]} C410 1010, 414 940, 414 ${T_ROWS[0] + 60} C414 ${T_ROWS[0] - 10}, 380 ${T_ROWS[0] - 34}, ${T_XS[0] + 20} ${T_ROWS[0] - 34}`;

const Tall = ({ animate }: { animate: boolean }) => (
  <>
    <rect width={TW} height={TH} fill="url(#pxGrid)" />
    <Gear cx={372} cy={1160} r={54} teeth={15} />
    <Gear cx={44} cy={1088} r={26} teeth={10} reverse />

    <path className="px-stream" d={T_SPINE} />
    <path className="px-stream" d={T_LOOP} />
    <path className="px-stream-flow" d={T_SPINE} style={{ animationDuration: "19s" }} />
    <path className="px-stream-flow" d={T_LOOP} style={{ animationDuration: "25s", animationDelay: "-6s" }} />
    {animate && (
      <>
        <Packet d={T_SPINE} dur={16} delay={0} />
        <Packet d={T_SPINE} dur={16} delay={8} />
        <Packet d={T_LOOP} dur={14} delay={3} />
      </>
    )}

    {STAGES.map((stage, i) => (
      <Chip
        key={stage.key}
        x={T_XS[i]}
        y={T_ROWS[i]}
        w={192}
        stage={{ ...stage, label: stage.short }}
        index={i}
        animate={animate}
      />
    ))}
  </>
);

/* --------------------------------------------------------------------------- */

interface ManufacturingProcessProps {
  className?: string;
}

const useWideViewport = () => {
  const [wide, setWide] = React.useState(
    () => typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches
  );

  React.useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => setWide(event.matches);
    query.addEventListener("change", onChange);
    setWide(query.matches);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return wide;
};

export const ManufacturingProcess: React.FC<ManufacturingProcessProps> = ({ className }) => {
  const reduced = useMotionReduced();
  const wide = useWideViewport();
  const animate = !reduced;

  return (
    <div className={className} aria-hidden="true">
      <svg
        viewBox={wide ? `0 0 ${W} ${H}` : `0 0 ${TW} ${TH}`}
        preserveAspectRatio="xMidYMid slice"
        className="block h-full w-full"
      >
        <defs>
          <pattern id="pxGrid" width={40} height={40} patternUnits="userSpaceOnUse">
            <path className="px-grid-line" d="M40 0H0v40" fill="none" strokeWidth={1} />
          </pattern>
          <radialGradient id="pxStageGlow" cx="50%" cy="46%" r="62%">
            <stop className="px-glow-0" offset="0%" />
            <stop className="px-glow-1" offset="100%" />
          </radialGradient>
          {/* One vertical ramp shared by every plate in the drawing. Object
              bounding box, so each chip gets its own highlight at the top and
              its own cool base at the bottom - which is what makes them read as
              glass sitting on the lit canvas rather than as outlined pills. */}
          <linearGradient id="pxChipGlass" x1="0" y1="0" x2="0" y2="1">
            <stop className="px-chip-g-0" offset="0%" />
            <stop className="px-chip-g-1" offset="54%" />
            <stop className="px-chip-g-2" offset="100%" />
          </linearGradient>
        </defs>

        <rect width="100%" height="100%" fill="url(#pxStageGlow)" />
        <g className={animate ? "px-drift-layer" : undefined}>{wide ? <Wide animate={animate} /> : <Tall animate={animate} />}</g>
      </svg>
    </div>
  );
};

export default ManufacturingProcess;
