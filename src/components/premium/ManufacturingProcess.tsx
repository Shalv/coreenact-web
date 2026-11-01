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
 *
 * It is drawn as objects, not as a diagram. One lamp sits up and to the left of
 * the canvas and every part then owes the same debt to it: shadows fall down and
 * right, the lit edge of a thing is its upper side, a wheel is steel turning
 * under a light that does not turn with it, and a plate only catches a glint
 * while the light pass is genuinely crossing it. Mechanics settle the rest - two
 * meshing wheels must run the opposite way and the smaller one must run faster
 * in exact proportion to its teeth, and work on a transfer line indexes: it
 * moves, it stops at the station, it moves. Those constraints are the whole
 * difference between a schematic and a machine.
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

/**
 * One lamp for the whole canvas, sitting up and to the left of it. Every object
 * answers it the same three questions: which way its shadow falls (down-right,
 * by SHADOW), which of its edges is lit (the top, by the lit rim) and when it
 * catches the moving light. A drawing where two objects disagree about the light
 * reads as two drawings, however carefully each one is drawn.
 */
const SHADOW = { x: 4.2, y: 6 };

/** Every plate on the stage is cut to the same depth, so a line that passes
    behind one is known to be hidden for exactly this much of its travel. */
const CHIP_H = 48;

/**
 * Pitch radius per tooth, shared by every wheel on the stage. That is what makes
 * a pair of gears believable rather than decorative: the centre distance of a
 * meshing pair is (teethA + teethB) * MODULE / 2 exactly as it is on a real
 * shaft, so wheels that touch are wheels that could touch.
 */
const MODULE = 5.4;
const pitchRadius = (teeth: number) => (teeth * MODULE) / 2;

/** Seconds per revolution. A wheel's period follows its teeth - the pinion is
    quicker by the ratio, never by whatever length of time looked pleasant. */
const GEAR_BASE = 104;
const gearPeriod = (teeth: number) => (GEAR_BASE * teeth) / 15;

/** Place a pinion so it meshes with a wheel, at `bearing` degrees from it. */
const meshAt = (cx: number, cy: number, wheelTeeth: number, pinionTeeth: number, bearing: number) => {
  const distance = pitchRadius(wheelTeeth) + pitchRadius(pinionTeeth);
  const rad = (bearing * Math.PI) / 180;
  return {
    cx: Math.round((cx + Math.cos(rad) * distance) * 10) / 10,
    cy: Math.round((cy + Math.sin(rad) * distance) * 10) / 10,
  };
};

/**
 * The toothed outline of a machined wheel, as one closed polygon: root, flank
 * rising, tip, flank falling, root. Straight flanks rather than an involute -
 * at these radii nobody can see the difference, and the shape stays readable.
 */
const gearOutline = (teeth: number) => {
  const rRoot = pitchRadius(teeth) * 0.84;
  const rTip = pitchRadius(teeth) * 1.12;
  const step = (Math.PI * 2) / teeth;
  const at = (fraction: number, radius: number) => {
    const a = fraction * step;
    return `${(Math.cos(a) * radius).toFixed(2)} ${(Math.sin(a) * radius).toFixed(2)}`;
  };

  const points: string[] = [];
  for (let i = 0; i < teeth; i += 1) {
    points.push(
      at(i * step + 0.001 - 0.3, rRoot),
      at(i * step - 0.14, rTip),
      at(i * step + 0.14, rTip),
      at(i * step + 0.3, rRoot)
    );
  }

  return `M${points.join(" L")}Z`;
};

const Gear: React.FC<{
  cx: number;
  cy: number;
  teeth: number;
  reverse?: boolean;
}> = ({ cx, cy, teeth, reverse = false }) => {
  const r = pitchRadius(teeth);
  const bolts = Array.from({ length: teeth > 11 ? 5 : 4 }, (_, i) => {
    const a = (i / (teeth > 11 ? 5 : 4)) * Math.PI * 2 - Math.PI / 2;
    return (
      <circle
        key={i}
        className="px-bolt"
        cx={Math.cos(a) * r * 0.58}
        cy={Math.sin(a) * r * 0.58}
        r={Math.max(1.6, r * 0.1)}
      />
    );
  });

  return (
    <g>
      {/* Its weight: a shadow on the canvas, cast away from the lamp. */}
      <ellipse
        className="px-cast"
        cx={cx + SHADOW.x}
        cy={cy + SHADOW.y}
        rx={r * 1.3}
        ry={r * 1.12}
      />
      {/* The disc it is cut from. Static, so the body shading stays put. */}
      <circle className="px-gear-body" cx={cx} cy={cy} r={r * 1.12} />
      <g transform={`translate(${cx} ${cy})`} className="px-gear-host" strokeWidth={1.1}>
        <g
          className={reverse ? "px-gear px-gear-rev" : "px-gear"}
          style={{ animationDuration: `${gearPeriod(teeth).toFixed(1)}s` }}
        >
          <path className="px-gear-tooth" d={gearOutline(teeth)} />
          <circle className="px-gear-rim" r={r * 0.72} />
          {bolts}
          {/* A keyway in the bore, so the wheel cannot slip on its shaft. */}
          <rect className="px-bore" x={-r * 0.13} y={-r * 0.26} width={r * 0.26} height={r * 0.52} rx={1.5} />
        </g>
      </g>
      {/* And the light on it, which does not turn with the metal. This single
          static wedge is what makes a spinning shape read as steel. */}
      <circle className="px-gear-spec" cx={cx} cy={cy} r={r * 1.12} />
      <circle className="px-gear-rim" cx={cx} cy={cy} r={r * 0.16} />
    </g>
  );
};

/** A pair that meshes: the pinion is placed on the line between the two pitch
    circles, turns the other way, and completes a turn in the ratio of teeth. */
const GearTrain: React.FC<{
  cx: number;
  cy: number;
  wheelTeeth: number;
  pinionTeeth: number;
  bearing: number;
}> = ({ cx, cy, wheelTeeth, pinionTeeth, bearing }) => {
  const pinion = meshAt(cx, cy, wheelTeeth, pinionTeeth, bearing);

  return (
    <>
      <Gear cx={cx} cy={cy} teeth={wheelTeeth} />
      <Gear cx={pinion.cx} cy={pinion.cy} teeth={pinionTeeth} reverse />
    </>
  );
};

/** Work travelling inside a conduit. Real transfer lines index - the item runs,
    it stops at the station while the operation is done, it runs again - so the
    carriages carry a hold at every station they pass. Two identical keyPoints in
    a row are the stop; nothing about it is faked with opacity. */
const Carriage: React.FC<{
  d: string;
  dur: number;
  delay: number;
  keyPoints?: string;
  keyTimes?: string;
}> = ({ d, dur, delay, keyPoints, keyTimes }) => (
  <g>
    <animateMotion
      dur={`${dur}s`}
      begin={`-${delay}s`}
      repeatCount="indefinite"
      path={d}
      calcMode={keyPoints ? "linear" : undefined}
      keyPoints={keyPoints}
      keyTimes={keyTimes}
    />
    <ellipse className="px-cast" cx={SHADOW.x * 0.6} cy={SHADOW.y * 0.7} rx={8.5} ry={5.5} />
    <rect className="px-crate" x={-5.5} y={-4.6} width={11} height={9.2} rx={2} />
    <rect className="px-crate-face" x={-4.4} y={-3.7} width={8.8} height={1.5} rx={0.75} />
  </g>
);

/**
 * Build an indexing run for a carriage: constant travel speed along the path,
 * with a hold of `dwell` seconds at each station. The station fractions come
 * from the drawing's own geometry and the times follow from the distances, so a
 * crate is never moving at two different speeds on two different segments of one
 * line - which is what a line with one belt and one motor cannot do.
 */
const indexingRun = (stations: readonly number[], dur: number, dwell: number) => {
  const running = dur - stations.length * dwell;
  const points: number[] = [0];
  const times: number[] = [0];
  let elapsed = 0;
  let previous = 0;

  stations.forEach((station) => {
    elapsed += (station - previous) * running;
    previous = station;
    points.push(station, station);
    times.push(elapsed / dur, (elapsed + dwell) / dur);
    elapsed += dwell;
  });

  points.push(1);
  times.push(1);

  return {
    keyPoints: points.map((v) => v.toFixed(4)).join(";"),
    keyTimes: times.map((v) => v.toFixed(4)).join(";"),
  };
};

/** A signal, not a crate: work that has already become data runs down the wire
    as a pulse, so the eye is never told two different things about the same
    line. */
const Pulse: React.FC<{ d: string; dur: number; delay: number }> = ({ d, dur, delay }) => (
  <g>
    <circle r={7} className="px-packet-halo">
      <animateMotion dur={`${dur}s`} begin={`-${delay}s`} repeatCount="indefinite" path={d} />
    </circle>
    <circle r={2.4} className="px-packet-core">
      <animateMotion dur={`${dur}s`} begin={`-${delay}s`} repeatCount="indefinite" path={d} />
    </circle>
  </g>
);

/**
 * When a plate catches the lamp.
 *
 * The sweep is a band 44% of the stage wide, and it is only lit between the
 * ninth and the thirtieth percent of its nineteen second pass - roughly 1.7 to
 * 5.7 seconds - during which its leading edge walks from about a twentieth of the
 * way in to just past halfway and its trailing edge from a quarter of the way to
 * three quarters. So the left flank is crossed at 1.7 s and the right column at
 * 5.7 s. A glint peaks about 1.4 seconds into its own cycle, which makes the
 * delay the difference between the two: 0.27 s for the left, 4.27 s for the
 * right, and the two share the sweep's period so they never drift apart. Nothing
 * on this canvas flashes on a schedule of its own.
 */
const SWEEP_PERIOD = 19;
const glintDelay = (x: number, width: number) => {
  const across = Math.min(1, Math.max(0, (x / width - 0.06) / 0.82));
  return 0.27 + across * 4;
};

/**
 * The face of a plate - everything two objects of this kind owe to the same
 * lamp: the shadow it stands on, the rim the light catches along its top, the
 * rim it leaves in shade underneath, ink engraved into the surface rather than
 * printed on it, and a glint that lights only while the sweep is genuinely
 * crossing this plate, arriving later the further right it sits.
 */
const PlateBody: React.FC<{
  w: number;
  h: number;
  x: number;
  canvasWidth: number;
  radius?: number;
  children?: React.ReactNode;
}> = ({ w, h, x, canvasWidth, radius = 13, children }) => {
  const half = w / 2;
  const band = Math.min(w * 0.34, 96);
  const travel = (w - band) / 2 - 4;

  return (
    <>
      <ellipse className="px-cast" cx={SHADOW.x * 1.4} cy={SHADOW.y * 0.8} rx={half * 1.04} ry={h * 0.64} />
      <rect className="px-chip" x={-half} y={-h / 2} width={w} height={h} rx={radius} />
      <path
        className="px-edge-lit"
        d={`M${-half} ${-h / 2 + radius} A${radius} ${radius} 0 0 1 ${-half + radius} ${-h / 2} H${half - radius} A${radius} ${radius} 0 0 1 ${half} ${-h / 2 + radius}`}
      />
      <path
        className="px-edge-shade"
        d={`M${-half} ${h / 2 - radius} A${radius} ${radius} 0 0 0 ${-half + radius} ${h / 2} H${half - radius} A${radius} ${radius} 0 0 0 ${half} ${h / 2 - radius}`}
      />
      {children}
      {/* Last, so the light crosses over the ink the way it crosses over the
          glass. The band is narrower than the plate and travels only as far as
          its own edge, so nothing of it ever escapes the surface. */}
      <rect
        className="px-glint"
        x={-band / 2}
        y={-h / 2 + 2}
        width={band}
        height={h - 4}
        rx={6}
        style={
          {
            animationDuration: `${SWEEP_PERIOD}s`,
            animationDelay: `${glintDelay(x, canvasWidth).toFixed(2)}s`,
            "--px-glint-travel": `${travel.toFixed(1)}px`,
          } as React.CSSProperties
        }
      />
    </>
  );
};

/** Ink engraved into the plate: the highlight is painted half a pixel below the
    letter, which is what a groove cut into glass does and what a label stuck on
    top of one never does. */
const Etch: React.FC<{
  x: number;
  y: number;
  className: string;
  children: React.ReactNode;
}> = ({ x, y, className, children }) => (
  <>
    <text className={`${className} px-etch`} x={x} y={y + 0.7}>
      {children}
    </text>
    <text className={className} x={x} y={y}>
      {children}
    </text>
  </>
);

const Chip: React.FC<{
  x: number;
  y: number;
  w: number;
  stage: Stage;
  index: number;
  animate: boolean;
  canvasWidth: number;
}> = ({ x, y, w, stage, index, animate, canvasWidth }) => {
  const half = w / 2;

  return (
    <g transform={`translate(${x} ${y})`}>
      <PlateBody w={w} h={CHIP_H} x={x} canvasWidth={canvasWidth}>
        <g
          transform={`translate(${-half + 13} -10)`}
          className="px-chip-icon"
          strokeWidth={1.25}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {ICONS[stage.icon]}
        </g>
        <Etch x={-half + 42} y={-1} className="px-proc-label">
          {stage.label}
        </Etch>
        <Etch x={-half + 42} y={14} className="px-proc-code">
          {stage.code}
        </Etch>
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
        {animate && (
          <circle
            className="px-lamp-glow"
            cx={half - 16}
            cy={-12}
            r={9}
            style={{ animationDelay: `${index * 0.6}s` }}
          />
        )}
        <circle
          className={animate ? "px-lamp" : undefined}
          cx={half - 16}
          cy={-12}
          r={2}
          opacity={animate ? undefined : 0.3}
          style={{ animationDelay: `${index * 0.6}s` }}
        />
      </PlateBody>
    </g>
  );
};

/** A small annotated instrument: a line that keeps drawing itself, and a row of
    bars standing on a ruler. No figures, because the site does not have any to
    show here. It is a plate like every other plate, so it takes the same light
    and casts the same shadow. */
const Panel: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  caption: string;
  animate: boolean;
  canvasWidth: number;
}> = ({ x, y, w, h, caption, animate, canvasWidth }) => {
  const bars = [0, 1, 2, 3, 4, 5];
  const left = -w / 2;
  const top = -h / 2;

  return (
    <g transform={`translate(${x + w / 2} ${y + h / 2})`}>
      <PlateBody w={w} h={h} x={x + w / 2} canvasWidth={canvasWidth} radius={12}>
        <Etch x={left + 14} y={top + 20} className="px-proc-code">
          {caption}
        </Etch>
        <path
          className="px-spark-line"
          pathLength={1}
          d={`M${left + 14} ${top + h - 26} C ${left + w * 0.18} ${top + h - 44}, ${left + w * 0.26} ${top + h - 14}, ${left + w * 0.38} ${top + h - 30} S ${left + w * 0.56} ${top + h - 52}, ${left + w * 0.68} ${top + h - 22} S ${left + w * 0.86} ${top + h - 40}, ${left + w - 14} ${top + h - 34}`}
          strokeWidth={1.4}
          strokeLinecap="round"
        />
        <line className="px-hair-line" x1={left + 12} y1={top + h - 17} x2={left + 70} y2={top + h - 17} strokeWidth={1} />
        <g>
          {bars.map((b) => (
            <rect
              key={b}
              className={animate ? "px-bar" : undefined}
              x={left + 14 + b * 9}
              y={top + h - 18 - (10 + (b % 3) * 6)}
              width={4}
              height={10 + (b % 3) * 6}
              rx={1.5}
              style={{ animationDelay: `${b * 0.45}s` }}
            />
          ))}
        </g>
      </PlateBody>
    </g>
  );
};

/** A belt only looks like a belt if the rollers are turning at the speed the
    band is travelling: surface speed v over radius r is v/r radians a second, so
    the period below is derived from the run, not chosen to match it nicely. */
const Pulley: React.FC<{ cx: number; cy: number; r: number; period: number; reverse?: boolean }> = ({
  cx,
  cy,
  r,
  period,
  reverse = false,
}) => (
  <g>
    <ellipse className="px-cast" cx={cx + SHADOW.x * 0.6} cy={cy + SHADOW.y * 0.6} rx={r * 1.3} ry={r * 1.1} />
    <circle className="px-gear-body" cx={cx} cy={cy} r={r} />
    <g transform={`translate(${cx} ${cy})`} className="px-gear-host" strokeWidth={1}>
      <g className={reverse ? "px-gear px-gear-rev" : "px-gear"} style={{ animationDuration: `${period.toFixed(1)}s` }}>
        <circle className="px-gear-rim" r={r * 0.98} />
        <line className="px-gear-rim" x1={-r * 0.72} y1={0} x2={r * 0.72} y2={0} strokeWidth={1.6} />
        <line className="px-gear-rim" x1={0} y1={-r * 0.72} x2={0} y2={r * 0.72} strokeWidth={1.6} />
      </g>
    </g>
    <circle className="px-gear-spec" cx={cx} cy={cy} r={r} />
    <circle className="px-bore" cx={cx} cy={cy} r={r * 0.18} />
  </g>
);

/* --- Wide composition ------------------------------------------------------ */

const W = 1600;
const H = 900;
/* The columns sit far enough inside the canvas that the viewport can never cut a
   plate in half - objects that stop at the edge of a screen read as a cropped
   picture, objects that stop behind one read as a room. */
const LEFT_X = 215;
const RIGHT_X = 1385;
const CHIP_W = 250;
const ROWS = [232, 384, 536, 688];

const SPINE_LEFT = `M${LEFT_X} ${ROWS[0]} V${ROWS[3]}`;
const SPINE_RIGHT = `M${RIGHT_X} ${ROWS[3]} V${ROWS[0]}`;
const TRANSFER = `M${LEFT_X} ${ROWS[3]} C${LEFT_X} 786, 292 818, 476 818 H1124 C1308 818, ${RIGHT_X} 786, ${RIGHT_X} ${ROWS[3]}`;
const FEEDBACK = `M${RIGHT_X} ${ROWS[0]} C${RIGHT_X} 146, 1300 132, 1150 132 H450 C300 132, ${LEFT_X} 146, ${LEFT_X} ${ROWS[0]}`;

/* The routes that carry work, and the one that carries a signal. */
const CONDUITS = [SPINE_LEFT, SPINE_RIGHT, TRANSFER];

/* Stations on a spine are the gaps between its plates, and that is where a crate
   holds: queued in front of the machine, not inside it. The work therefore does
   not travel the whole conduit - the pipe goes behind each plate, so a crate
   appears at one plate's lower edge and disappears at the next one's upper edge,
   which is exactly the length the paths below are cut to. */
const RUN_TOP = ROWS[0] + CHIP_H / 2;
const RUN_BOTTOM = ROWS[3] - CHIP_H / 2;
const CARRIAGE_DOWN = `M${LEFT_X} ${RUN_TOP} V${RUN_BOTTOM}`;
const CARRIAGE_UP = `M${RIGHT_X} ${RUN_BOTTOM} V${RUN_TOP}`;
const CARRIAGE_TRANSFER = `M${LEFT_X} ${RUN_BOTTOM} C${LEFT_X} 786, 292 818, 476 818 H1124 C1308 818, ${RIGHT_X} 786, ${RIGHT_X} ${RUN_BOTTOM}`;

const SPINE_STATIONS = [0, 1, 2].map((i) => {
  const gap = (ROWS[i] + ROWS[i + 1]) / 2;
  return (gap - RUN_TOP) / (RUN_BOTTOM - RUN_TOP);
});

/* One belt, one motor: three holds of eight tenths of a second inside an eleven
   second cycle, the rest of the time at a single unchanging speed. */
const STATION_RUN = indexingRun(SPINE_STATIONS, 11, 0.8);
const LOAD_RUN = { keyPoints: "0;0;1;1", keyTimes: "0;0.1;0.9;1" };

/* The belt: 96 units of travel every 9.2 seconds is 10.4 units a second, and a
   roller of radius 14 under that band surface turns once every 2*pi*r/v seconds. */
const BELT_PERIOD = 9.2;
const BELT_STEP = 96;
const ROLLER_R = 14;
const ROLLER_SPIN = (2 * Math.PI * ROLLER_R * BELT_PERIOD) / BELT_STEP;

const Wide = ({ animate }: { animate: boolean }) => (
  <>
    {/* Oversized on purpose: the stage is letterboxed rather than cropped, so
        the grid has to reach past the drawing's own bounds or the canvas would
        end in a visible horizontal line inside the hero. */}
    <rect x={-400} y={-400} width={W + 800} height={H + 800} fill="url(#pxGrid)" />
    {/* One floor datum running the width, with the conveyor set into it */}
    <line className="px-hair-line" x1={0} y1={862} x2={300} y2={862} strokeWidth={1} />
    <line className="px-hair-line" x1={580} y1={862} x2={W} y2={862} strokeWidth={1} />

    {/* The machinery, in the two free pockets of the plant: a wheel and its
        pinion above the planning column, a second train in the gap between the
        execution stages, and a flywheel stowed at the foot of the run. */}
    <GearTrain cx={132} cy={160} wheelTeeth={15} pinionTeeth={7} bearing={-58} />
    <GearTrain cx={1468} cy={308} wheelTeeth={14} pinionTeeth={7} bearing={-142} />
    <Gear cx={1452} cy={764} teeth={17} reverse />

    {/* Conduits: a casing with depth, a seam line, and a lit channel down the
        middle of it. Then the work inside. */}
    {CONDUITS.map((d, i) => (
      <path key={`case-${i}`} className="px-conduit" d={d} />
    ))}
    {[...CONDUITS, FEEDBACK].map((d, i) => (
      <path key={`base-${i}`} className="px-stream" d={d} />
    ))}
    {CONDUITS.map((d, i) => (
      <path key={`lume-${i}`} className="px-lumen" d={d} />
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
        {/* Crates on the lines that move material, indexing at every station. */}
        <Carriage d={CARRIAGE_DOWN} dur={11} delay={0} {...STATION_RUN} />
        <Carriage d={CARRIAGE_DOWN} dur={11} delay={5.5} {...STATION_RUN} />
        <Carriage d={CARRIAGE_UP} dur={11} delay={2.8} {...STATION_RUN} />
        <Carriage d={CARRIAGE_TRANSFER} dur={19} delay={0} {...LOAD_RUN} />
        <Carriage d={CARRIAGE_TRANSFER} dur={19} delay={9.5} {...LOAD_RUN} />
        {/* And light on the wire that only carries a correction. */}
        <Pulse d={FEEDBACK} dur={19} delay={3.2} />
        <Pulse d={FEEDBACK} dur={19} delay={9.5} />
        <Pulse d={FEEDBACK} dur={19} delay={15.8} />
      </>
    )}

    {/* Stages: planning and materials down the left, execution and money up the
        right, and the loop closing itself - which is what an ERP run actually is */}
    {STAGES.slice(0, 4).map((stage, i) => (
      <Chip key={stage.key} x={LEFT_X} y={ROWS[i]} w={CHIP_W} stage={stage} index={i} animate={animate} canvasWidth={W} />
    ))}
    {STAGES.slice(4).map((stage, i) => (
      <Chip key={stage.key} x={RIGHT_X} y={ROWS[3 - i]} w={CHIP_W} stage={stage} index={i + 4} animate={animate} canvasWidth={W} />
    ))}

    <Panel x={72} y={744} w={232} h={104} caption="PROCESS FLOW" animate={animate} canvasWidth={W} />
    <Panel x={1300} y={20} w={200} h={104} caption="MATERIAL FLOW" animate={animate} canvasWidth={W} />

    {/* A conveyor at the foot of the drawing. The band carries the crates, the
        rollers underneath it turn at the speed the band travels, and both ends
        of that statement are the same number. */}
    <g transform="translate(300 862)">
      <clipPath id="pxBeltClip">
        <rect x={0} y={-18} width={280} height={22} />
      </clipPath>
      <line x1={0} y1={0} x2={280} y2={0} className="px-conduit" />
      <line x1={0} y1={0} x2={280} y2={0} className="px-stream" />
      <Pulley cx={0} cy={-8} r={ROLLER_R} period={ROLLER_SPIN} />
      <Pulley cx={280} cy={-8} r={ROLLER_R} period={ROLLER_SPIN} />
      <g clipPath="url(#pxBeltClip)">
        {[0, 1, 2, 3].map((t) => (
          <g key={t} transform={`translate(${t * BELT_STEP} 0)`}>
            <g className={animate ? "px-belt-run" : undefined}>
              <ellipse className="px-cast" cx={SHADOW.x * 0.5} cy={-1} rx={13} ry={2.6} />
              <rect className="px-chip" x={-11} y={-14} width={22} height={13} rx={2.5} />
              <rect className="px-crate-face" x={-9.5} y={-13} width={19} height={1.6} rx={0.8} />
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

const T_CHIP_W = 192;

/* The loop's work enters at the right edge of the last plate and leaves at the
   top edge of the first, so neither of its holds happens hidden behind a panel:
   the casing plugs into the machine, the crate only ever travels where it can be
   seen. */
const T_LOOP_RUN = `M${T_XS[7] + T_CHIP_W / 2} ${T_ROWS[7]} C410 1010, 414 940, 414 ${T_ROWS[0] + 60} C414 ${T_ROWS[0] - 10}, 380 ${T_ROWS[0] - 34}, ${T_XS[0] + 20} ${T_ROWS[0] - 34}`;

const Tall = ({ animate }: { animate: boolean }) => (
  <>
    <rect x={-300} y={-300} width={TW + 600} height={TH + 600} fill="url(#pxGrid)" />

    {/* Machinery stowed on the floor below the last station: a wheel with its
        pinion geared to it, and a loose flywheel on the far side of the same
        footing. Both sit inside the canvas, so nothing is cut by the phone's
        edge. */}
    <GearTrain cx={352} cy={1112} wheelTeeth={13} pinionTeeth={7} bearing={-118} />
    <Gear cx={62} cy={1128} teeth={9} reverse />

    {/* The same casings as the plant. Down the spine the crates run at a
       constant band speed - the default paced motion is what one belt really
       does - because the two columns here are four units apart and a dwell the
       eye cannot see is not a dwell. On the loop, where there is room, the work
       still loads and unloads at a standstill. */}
    <path className="px-conduit" d={T_SPINE} />
    <path className="px-conduit" d={T_LOOP} />
    <path className="px-stream" d={T_SPINE} />
    <path className="px-stream" d={T_LOOP} />
    <path className="px-lumen" d={T_SPINE} />
    <path className="px-lumen" d={T_LOOP} />
    <path className="px-stream-flow" d={T_SPINE} style={{ animationDuration: "19s" }} />
    <path className="px-stream-flow" d={T_LOOP} style={{ animationDuration: "25s", animationDelay: "-6s" }} />
    {animate && (
      <>
        <Carriage d={T_SPINE} dur={16} delay={0} />
        <Carriage d={T_SPINE} dur={16} delay={8} />
        <Carriage d={T_LOOP_RUN} dur={14} delay={3} {...LOAD_RUN} />
      </>
    )}

    {STAGES.map((stage, i) => (
      <Chip
        key={stage.key}
        x={T_XS[i]}
        y={T_ROWS[i]}
        w={T_CHIP_W}
        stage={{ ...stage, label: stage.short }}
        index={i}
        animate={animate}
        canvasWidth={TW}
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
        /* Letterboxed, never cropped. A schematic can survive being cut - a
           machine cannot: a wheel that ends at the edge of a phone is a half
           wheel, and a plate sawn in two reads as a picture rather than as an
           object standing in a room. The cost is thin bands at the extremes,
           which the stage's own washes already cover. */
        preserveAspectRatio="xMidYMid meet"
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
          {/* Contact shadow. Object bounding box, so each object gets its own
              soft blob under it instead of sharing one global ramp. */}
          <radialGradient id="pxCastShadow" cx="50%" cy="50%" r="50%">
            <stop className="px-cast-0" offset="0%" />
            <stop className="px-cast-1" offset="58%" />
            <stop className="px-cast-2" offset="100%" />
          </radialGradient>
          {/* Steel, and the lamp on it. Both ramps are fixed to the object and
              both put the bright side up and to the left, because that is where
              the one light source of this canvas is. The wheel turns under them. */}
          <radialGradient id="pxGearSteel" cx="32%" cy="30%" r="82%">
            <stop className="px-steel-0" offset="0%" />
            <stop className="px-steel-1" offset="52%" />
            <stop className="px-steel-2" offset="100%" />
          </radialGradient>
          <linearGradient id="pxGearSpec" x1="6%" y1="0%" x2="64%" y2="70%">
            <stop className="px-spec-1" offset="0%" />
            <stop className="px-spec-0" offset="46%" />
          </linearGradient>
          {/* The travelling highlight on a plate: a band, not a wash, so it can
              be seen crossing the glass rather than simply brightening it. */}
          <linearGradient id="pxPlateGlint" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop className="px-glint-0" offset="0%" />
            <stop className="px-glint-1" offset="50%" />
            <stop className="px-glint-0" offset="100%" />
          </linearGradient>
          <radialGradient id="pxLampGlow" cx="50%" cy="50%" r="50%">
            <stop className="px-lamp-glow-0" offset="0%" />
            <stop className="px-lamp-glow-1" offset="100%" />
          </radialGradient>
        </defs>

        <rect width="100%" height="100%" fill="url(#pxStageGlow)" />
        <g className={animate ? "px-drift-layer" : undefined}>{wide ? <Wide animate={animate} /> : <Tall animate={animate} />}</g>
      </svg>
    </div>
  );
};

export default ManufacturingProcess;
