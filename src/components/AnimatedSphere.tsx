import React, { useEffect, useMemo, useRef, useState } from "react";
import { useTheme } from "../context/ThemeContext";
import {
  Enact360Icon,
  EducateIcon,
  PayrollIcon,
} from "./icons/CoreEnactIcons";
import {
  AzureIcon,
  BusinessCentralIcon,
  CopilotIcon,
  DynamicsIcon,
  ExcelIcon,
  FabricIcon,
  LoopIcon,
  OneDriveIcon,
  OutlookIcon,
  PowerAutomateIcon,
  PowerBIIcon,
  PowerAppsIcon,
  PowerPlatformIcon,
  SharePointIcon,
  SqlServerIcon,
  TeamsIcon,
  VisualStudioIcon,
  VivaIcon,
} from "./icons/MicrosoftIcons";

/**
 * AnimatedSphere
 * ---------------------------------------------------------------------------
 * Hero background art: a rotating 3D ASCII-art sphere on canvas (ported from
 * the Optimus reference), with the Microsoft Dynamics 365 Business Central
 * isotype held at the sphere's centre and a set of Microsoft ecosystem service
 * badges orbiting on the sphere surface.
 *
 * The badges are DOM elements (not canvas draws) so the vector marks stay crisp
 * at any DPI and can be themed with Tailwind. They are driven by the *same*
 * rotation maths as the glyph field (`spherePoint`), and their transforms are
 * written straight to refs inside the animation frame, so the component never
 * re-renders while animating.
 *
 * Paint order is a true depth sort, all on canvas: far-side glyphs -> centre
 * logo -> near-side glyphs -> orbiting badges. Because glyphs from the front of
 * the shell sweep over the logo, and the logo itself is translucent so the
 * field shows through it, it reads as sitting inside the sphere. A radial
 * keep-out ring stops orbiting badges from ever covering it.
 */

/**
 * Real brand files supplied for this project, living in `public/logos/`.
 * Anything not listed here falls back to the inline mark in MicrosoftIcons.tsx,
 * so adding a file + a `src` entry is all it takes to upgrade a badge.
 * Every raster here was verified to carry a real alpha channel, so none of them
 * paints an opaque rectangle over the badge backplate in dark mode.
 */
export const LOGO_ASSETS = {
  businessCentral: "/logos/dynamics-365-business-central.png",
  dynamics365: "/logos/microsoft-dynamics-365.png",
  powerBi: "/logos/microsoft-power-bi.png",
  powerPlatform: "/logos/microsoft-power-platform.webp",
  powerApps: "/logos/microsoft-power-apps.webp",
  azure: "/logos/microsoft-azure.png",
  copilot: "/logos/microsoft-copilot.svg",
  loop: "/logos/microsoft-loop.png",
  outlook: "/logos/microsoft-outlook.png",
  sqlServer: "/logos/microsoft-sql-server.svg",
  visualStudio: "/logos/microsoft-visual-studio.webp",
  // CoreEnact's own offerings, knocked out from the supplied JPEG artwork.
  educate: "/logos/coreenact-educate.png",
  payroll: "/logos/coreenact-payroll.png",
  enact360: "/logos/coreenact-360.png",
} as const;

type ServiceNode = {
  id: string;
  label: string;
  /** Brand file from `public/logos/`; omitted = inline mark only. */
  src?: string;
  /** Brand-accurate inline mark, and the fallback if `src` fails to load. */
  Icon: React.FC<{ className?: string }>;
  /**
   * How much of the badge the logo fills, in percent. Raster brand files
   * carry their own transparent margins and wide aspect ratios, so they need
   * a larger fill than the tight square vectors.
   */
  inset?: number;
};

/**
 * Orbiting set: the Microsoft ecosystem plus CoreEnact's own products.
 * Business Central is deliberately excluded from the orbit — it is the fixed
 * centre piece, and a second copy circling it reads as a bug.
 */
const SERVICES: ServiceNode[] = [
  { id: "powerbi", label: "Microsoft Power BI", src: LOGO_ASSETS.powerBi, inset: 74, Icon: PowerBIIcon },
  { id: "azure", label: "Microsoft Azure", src: LOGO_ASSETS.azure, inset: 80, Icon: AzureIcon },
  { id: "copilot", label: "Microsoft Copilot", src: LOGO_ASSETS.copilot, inset: 70, Icon: CopilotIcon },
  { id: "loop", label: "Microsoft Loop", src: LOGO_ASSETS.loop, inset: 66, Icon: LoopIcon },
  { id: "outlook", label: "Microsoft Outlook", src: LOGO_ASSETS.outlook, inset: 76, Icon: OutlookIcon },
  { id: "sqlserver", label: "Microsoft SQL Server", src: LOGO_ASSETS.sqlServer, inset: 68, Icon: SqlServerIcon },
  { id: "visualstudio", label: "Microsoft Visual Studio", src: LOGO_ASSETS.visualStudio, inset: 68, Icon: VisualStudioIcon },
  { id: "dynamics365", label: "Microsoft Dynamics 365", src: LOGO_ASSETS.dynamics365, inset: 78, Icon: DynamicsIcon },
  { id: "powerplatform", label: "Microsoft Power Platform", src: LOGO_ASSETS.powerPlatform, inset: 62, Icon: PowerPlatformIcon },
  { id: "powerapps", label: "Microsoft Power Apps", src: LOGO_ASSETS.powerApps, inset: 66, Icon: PowerAppsIcon },
  { id: "automate", label: "Microsoft Power Automate", Icon: PowerAutomateIcon },
  { id: "excel", label: "Microsoft Excel", Icon: ExcelIcon },
  { id: "teams", label: "Microsoft Teams", Icon: TeamsIcon },
  { id: "viva", label: "Microsoft Viva", Icon: VivaIcon },
  { id: "onedrive", label: "Microsoft OneDrive", Icon: OneDriveIcon },
  { id: "sharepoint", label: "Microsoft SharePoint", Icon: SharePointIcon },
  { id: "fabric", label: "Microsoft Fabric", Icon: FabricIcon },
  // CoreEnact marks are tightly cropped to their own artwork (no built-in
  // margin like the Microsoft files), so they need a smaller fill to carry
  // the same visual weight. Educate is wide, hence the larger value there.
  { id: "educate", label: "CoreEnact Educate", src: LOGO_ASSETS.educate, inset: 64, Icon: EducateIcon },
  { id: "payroll", label: "CoreEnact Payroll", src: LOGO_ASSETS.payroll, inset: 58, Icon: PayrollIcon },
  { id: "enact360", label: "CoreEnact 360", src: LOGO_ASSETS.enact360, inset: 58, Icon: Enact360Icon },
];

const GLYPHS = "░▒▓█▀▄▌▐│─┤├┬╭╮╰╯";
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
/** Icons orbit slightly outside the glyph shell so they read as a separate layer. */
const ORBIT_RADIUS_FACTOR = 1.04;
/**
 * The centre mark is deliberately translucent. Depth sorting alone still reads
 * as "solid object on top"; letting the field show *through* it is what sells
 * the logo as suspended inside the sphere. Dark mode stays higher because the
 * near-black background already eats into the mark's contrast.
 */
const CORE_OPACITY = { light: 0.55, dark: 0.7 };

/** Per-frame rotation basis — trig hoisted out of the ~900-point inner loops. */
type FrameRotation = {
  drift: number;
  cosY: number;
  sinY: number;
  cosX: number;
  sinX: number;
};

const rotationAt = (time: number): FrameRotation => ({
  drift: time * 0.5,
  cosY: Math.cos(time * 0.3),
  sinY: Math.sin(time * 0.3),
  cosX: Math.cos(time * 0.2),
  sinX: Math.sin(time * 0.2),
});

/**
 * Maps spherical coordinates to a rotated point on the unit sphere.
 * Shared by the ASCII field and the orbiting badges so both layers stay locked
 * to the same 3D rotation (azimuthal drift, then Y axis, then X axis).
 */
const spherePoint = (theta: number, phi: number, rot: FrameRotation) => {
  const st = Math.sin(theta);
  const x = st * Math.cos(phi + rot.drift);
  const y = st * Math.sin(phi + rot.drift);
  const z = Math.cos(theta);

  const newX = x * rot.cosY - z * rot.sinY;
  const newZ = x * rot.sinY + z * rot.cosY;

  const newY = y * rot.cosX - newZ * rot.sinX;
  const finalZ = y * rot.sinX + newZ * rot.cosX;

  return { x: newX, y: newY, z: finalZ };
};

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

/** Even spread over the sphere surface (Fibonacci / golden-angle lattice). */
const useServiceLayout = (nodes: ServiceNode[]) =>
  useMemo(
    () =>
      nodes.map((node, i) => ({
        node,
        theta: Math.acos(clamp01(1 - (2 * (i + 0.5)) / nodes.length)),
        phi: GOLDEN_ANGLE * i,
      })),
    [nodes],
  );

export const AnimatedSphere: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const badgeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const frameRef = useRef(0);
  const { isDark } = useTheme();

  // Any badge whose licensed asset 404s falls back to its inline mark.
  const [failedAssets, setFailedAssets] = useState<Record<string, boolean>>({});
  // Same safety net for the centre plate, which is not part of `SERVICES`.
  const [coreAssetFailed, setCoreAssetFailed] = useState(false);
  const layout = useServiceLayout(SERVICES);

  // Keep the latest theme color available to the render loop without restarting it.
  const colorRef = useRef("0, 0, 0");
  colorRef.current = isDark ? "56, 189, 248" : "0, 0, 0";
  // Same trick for the theme flag: the frame loop reads it without ever being
  // torn down when the user switches modes.
  const darkRef = useRef(isDark);
  darkRef.current = isDark;

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduceMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Cached CSS size — avoids a forced layout read on every animation frame.
    let width = 0;
    let height = 0;
    let coreSize = 120;
    let badgeSize = 44;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = root.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);

      // Responsive badge / centre diameters, published as CSS custom properties
      // so every badge resizes without touching their inline styles per frame.
      const span = Math.min(width, height);
      badgeSize = Math.round(Math.min(50, Math.max(24, span * 0.066)));
      coreSize = Math.round(Math.min(172, Math.max(76, span * 0.24)));
      root.style.setProperty("--sphere-badge", `${badgeSize}px`);
      root.style.setProperty("--sphere-core", `${coreSize}px`);
    };

    resize();
    const observer =
      typeof ResizeObserver === "function" ? new ResizeObserver(resize) : null;
    if (observer) observer.observe(root);
    else window.addEventListener("resize", resize);

    let time = 0;

    const moveBadges = (radius: number) => {
      const rot = rotationAt(time);
      const orbitRadius = radius * ORBIT_RADIUS_FACTOR;
      // Orbiting badges must never cover the centre plate.
      const keepOut = coreSize * 0.5 + badgeSize * 0.75;

      for (let i = 0; i < layout.length; i += 1) {
        const el = badgeRefs.current[i];
        if (!el) continue;

        const { theta, phi } = layout[i];
        const point = spherePoint(theta, phi, rot);
        let dx = point.x * orbitRadius;
        let dy = point.y * orbitRadius;

        // Depth cues: near badges grow and strengthen, far badges shrink and
        // dissolve so they read as passing behind the glyph shell.
        const depth = (point.z + 1) / 2;
        const scale = 0.66 + 0.4 * depth;
        let opacity = clamp01((point.z + 0.22) / 0.72) * 0.98;

        // Radial keep-out: slide the badge just outside the plate instead of
        // letting it cross the logo, and dip its opacity while it goes around.
        const distance = Math.hypot(dx, dy);
        if (distance < keepOut) {
          const push = keepOut / (distance || 1);
          dx *= push;
          dy *= push;
          opacity *= 0.55;
        }

        el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.visibility = opacity < 0.02 ? "hidden" : "visible";
      }
    };

    // The centre logo is drawn onto this canvas instead of being a DOM layer, so
    // it can take part in the depth sort: the far half of the shell is painted
    // first, then the logo, then the near half sweeps across in front of it.
    // That crossing is the cue that makes it read as *inside* the sphere.
    let coreImg: HTMLImageElement | null = null;
    const coreLoader = new Image();
    coreLoader.decoding = "async";
    coreLoader.onload = () => {
      coreImg = coreLoader;
      // Under reduced motion there is no next frame, so force a repaint once
      // the file has actually decoded.
      if (reduceMotion) render();
    };
    coreLoader.onerror = () => setCoreAssetFailed(true);
    coreLoader.src = LOGO_ASSETS.businessCentral;

    const drawCore = (cx: number, cy: number) => {
      if (!coreImg) return;
      const box = coreSize * 0.8;
      const ratio = coreImg.naturalWidth / coreImg.naturalHeight || 1;
      const w = ratio >= 1 ? box : box * ratio;
      const h = ratio >= 1 ? box / ratio : box;
      ctx.save();
      ctx.globalAlpha = darkRef.current ? CORE_OPACITY.dark : CORE_OPACITY.light;
      // Soft silhouette glow: keeps the navy isotype off the near-black field
      // in dark mode without reintroducing a plate. Drawn at the same reduced
      // alpha, so it suggests depth rather than lifting the mark back forward.
      ctx.shadowColor = darkRef.current
        ? "rgba(56, 189, 248, 0.55)"
        : "rgba(2, 32, 71, 0.16)";
      ctx.shadowBlur = box * 0.22;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(coreImg, cx - w / 2, cy - h / 2, w, h);
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;
      const radius = Math.min(width, height) * 0.525;
      const rot = rotationAt(time);

      ctx.font = "12px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const points: { x: number; y: number; z: number; char: string }[] = [];

      for (let phi = 0; phi < Math.PI * 2; phi += 0.15) {
        for (let theta = 0; theta < Math.PI; theta += 0.15) {
          const p = spherePoint(theta, phi, rot);
          const depth = (p.z + 1) / 2;
          points.push({
            x: centerX + p.x * radius,
            y: centerY + p.y * radius,
            z: p.z,
            char: GLYPHS[Math.floor(depth * (GLYPHS.length - 1))],
          });
        }
      }

      // Painter's order: far glyphs first, near glyphs last. The logo is
      // inserted at its true depth (z = 0) as the sweep crosses the equator,
      // so it covers back-facing glyphs and is covered by front-facing ones.
      points.sort((a, b) => a.z - b.z);

      const rgb = colorRef.current;
      // Field opacity is baked into the glyph alpha rather than set on the
      // canvas element, otherwise it would dim the centre logo too.
      const fieldOpacity = darkRef.current ? 0.62 : 0.72;
      let coreDrawn = false;
      for (const point of points) {
        if (!coreDrawn && point.z >= 0) {
          drawCore(centerX, centerY);
          coreDrawn = true;
        }
        const alpha = Math.min(1, 0.55 + (point.z + 1) * 0.3) * fieldOpacity;
        ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
        ctx.fillText(point.char, point.x, point.y);
      }
      if (!coreDrawn) drawCore(centerX, centerY);

      moveBadges(radius);

      if (!reduceMotion) {
        time += 0.02;
        frameRef.current = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      coreLoader.onload = null;
      coreLoader.onerror = null;
      if (observer) observer.disconnect();
      else window.removeEventListener("resize", resize);
      cancelAnimationFrame(frameRef.current);
    };
    // `layout` is memoised and the theme is read through refs, so the
    // animation loop is created once and never restarted by React re-renders.
  }, [layout]);

  const glyphFadeMask =
    "radial-gradient(circle at center, black 30%, transparent 70%)";

  const canvasStyle: React.CSSProperties = {
    display: "block",
    WebkitMaskImage: glyphFadeMask,
    maskImage: glyphFadeMask,
  };

  const badgeStyle: React.CSSProperties = {
    backgroundColor: isDark ? "rgba(15,23,42,0.92)" : "rgba(255,255,255,0.96)",
    borderColor: isDark ? "rgba(56,189,248,0.24)" : "rgba(0,90,158,0.16)",
    boxShadow: isDark
      ? "0 0 16px rgba(56,189,248,0.18), inset 0 1px 0 rgba(255,255,255,0.06)"
      : "0 2px 10px rgba(2,32,71,0.10), inset 0 1px 0 rgba(255,255,255,0.85)",
  };

  // Only used by the failed-asset fallback above, where the mark is a DOM node
  // and therefore has no canvas silhouette glow. Matches `CORE_OPACITY` so the
  // fallback recedes into the field the same way the real logo does.
  const coreGlowStyle: React.CSSProperties = {
    opacity: isDark ? CORE_OPACITY.dark : CORE_OPACITY.light,
    filter: isDark
      ? "brightness(1.22) saturate(1.12) drop-shadow(0 0 16px rgba(56,189,248,0.5)) drop-shadow(0 8px 18px rgba(0,0,0,0.65))"
      : "drop-shadow(0 8px 18px rgba(2,32,71,0.20)) drop-shadow(0 0 12px rgba(0,90,158,0.10))",
  };

  return (
    <div
      ref={rootRef}
      className="relative isolate h-full w-full [--sphere-badge:44px] [--sphere-core:120px]"
      role="img"
      aria-label="Rotating sphere of CoreEnact and Microsoft 365, Dynamics and Power Platform services orbiting the Dynamics 365 Business Central logo at its centre"
    >
      {/* Layer 1 — safety net only. The isotype is normally drawn *inside* the
          canvas depth sort; if the file ever fails to load, put the inline mark
          back at the centre so the sphere is never left hollow. */}
      {coreAssetFailed && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 select-none"
          style={coreGlowStyle}
        >
          <div className="grid h-[var(--sphere-core)] w-[var(--sphere-core)] place-items-center">
            <BusinessCentralIcon className="h-[80%] w-[80%]" />
          </div>
        </div>
      )}

      {/* Layer 2 — ASCII glyph field, with the centre logo depth-sorted into it
          so the near half of the shell sweeps in front of the logo */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 z-[1] h-full w-full"
        style={canvasStyle}
      />

      {/* Layer 3 — service badges orbiting on the sphere surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] select-none"
      >
        {layout.map(({ node }, i) => {
          const Icon = node.Icon;
          const useAsset = Boolean(node.src && !failedAssets[node.id]);
          const fill = node.inset ?? 62;
          return (
            <div
              key={node.id}
              ref={(el) => {
                badgeRefs.current[i] = el;
              }}
              className="absolute left-1/2 top-1/2 flex h-[var(--sphere-badge)] w-[var(--sphere-badge)] items-center justify-center rounded-full border backdrop-blur-sm will-change-transform"
              style={{
                ...badgeStyle,
                transform: "translate3d(0, 0, 0)",
                opacity: 0,
                // Anchored on the sphere origin before the loop offsets it.
                marginLeft: "calc(var(--sphere-badge) / -2)",
                marginTop: "calc(var(--sphere-badge) / -2)",
              }}
              data-service={node.id}
            >
              {useAsset ? (
                <img
                  src={node.src}
                  alt={`${node.label} logo`}
                  width={48}
                  height={48}
                  loading="eager"
                  decoding="async"
                  className="object-contain"
                  style={{ width: `${fill}%`, height: `${fill}%` }}
                  onError={() =>
                    setFailedAssets((prev) => ({ ...prev, [node.id]: true }))
                  }
                />
              ) : (
                <Icon className="h-[62%] w-[62%]" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AnimatedSphere;
