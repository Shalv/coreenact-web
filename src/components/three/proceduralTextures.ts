import * as THREE from "three";

export interface ProceduralTextureSet {
  floorGrid: THREE.CanvasTexture;
  brushedBump: THREE.CanvasTexture;
  brushedRoughness: THREE.CanvasTexture;
  circuitPanel: THREE.CanvasTexture;
  contactShadow: THREE.CanvasTexture;
  dispose: () => void;
}

/**
 * Generates all surface textures procedurally in-memory so the 3D scene
 * has zero external texture dependencies or 404 risk.
 */
export function createProceduralTextureSet(
  maxAnisotropy: number,
  isDarkPreset: boolean
): ProceduralTextureSet {
  const anisotropy = Math.max(1, Math.min(8, maxAnisotropy || 1));

  // 1. Architectural floor grid albedo (SRGB)
  const floorCanvas = document.createElement("canvas");
  floorCanvas.width = 512;
  floorCanvas.height = 512;
  const fctx = floorCanvas.getContext("2d")!;
  fctx.fillStyle = isDarkPreset ? "#062130" : "#e3ecee";
  fctx.fillRect(0, 0, 512, 512);

  // Subtle architectural tile seams & sub-grid
  fctx.strokeStyle = isDarkPreset
    ? "rgba(161, 182, 191, 0.14)"
    : "rgba(9, 60, 86, 0.10)";
  fctx.lineWidth = 2;
  fctx.strokeRect(1, 1, 510, 510);

  fctx.strokeStyle = isDarkPreset
    ? "rgba(161, 182, 191, 0.05)"
    : "rgba(9, 60, 86, 0.045)";
  fctx.lineWidth = 1;
  const step = 64;
  for (let i = step; i < 512; i += step) {
    fctx.beginPath();
    fctx.moveTo(i, 0);
    fctx.lineTo(i, 512);
    fctx.stroke();

    fctx.beginPath();
    fctx.moveTo(0, i);
    fctx.lineTo(512, i);
    fctx.stroke();
  }

  // Precision crosshair tick at tile intersection
  fctx.strokeStyle = isDarkPreset
    ? "rgba(133, 198, 2, 0.35)"
    : "rgba(9, 60, 86, 0.25)";
  fctx.lineWidth = 2;
  fctx.beginPath();
  fctx.moveTo(0, 12);
  fctx.lineTo(0, 0);
  fctx.lineTo(12, 0);
  fctx.stroke();

  const floorGrid = new THREE.CanvasTexture(floorCanvas);
  floorGrid.colorSpace = THREE.SRGBColorSpace;
  floorGrid.wrapS = THREE.RepeatWrapping;
  floorGrid.wrapT = THREE.RepeatWrapping;
  floorGrid.repeat.set(16, 16);
  floorGrid.anisotropy = anisotropy;

  // 2. Anisotropic brushed metal bump map (Linear / NoColorSpace)
  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = 256;
  bumpCanvas.height = 256;
  const bctx = bumpCanvas.getContext("2d")!;
  bctx.fillStyle = "#808080";
  bctx.fillRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y++) {
    const shade = 112 + Math.floor(((Math.sin(y * 1.7) + 1) * 0.5) * 32);
    bctx.fillStyle = `rgb(${shade},${shade},${shade})`;
    bctx.fillRect(0, y, 256, 1);
  }
  const brushedBump = new THREE.CanvasTexture(bumpCanvas);
  brushedBump.wrapS = THREE.RepeatWrapping;
  brushedBump.wrapT = THREE.RepeatWrapping;
  brushedBump.repeat.set(2, 2);
  brushedBump.anisotropy = anisotropy;

  // 3. Brushed metal roughness map (Linear / NoColorSpace)
  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = 256;
  roughCanvas.height = 256;
  const rctx = roughCanvas.getContext("2d")!;
  rctx.fillStyle = "#484848";
  rctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 2) {
    const v = 58 + ((y * 19) % 42);
    rctx.fillStyle = `rgb(${v},${v},${v})`;
    rctx.fillRect(0, y, 256, 1);
  }
  const brushedRoughness = new THREE.CanvasTexture(roughCanvas);
  brushedRoughness.wrapS = THREE.RepeatWrapping;
  brushedRoughness.wrapT = THREE.RepeatWrapping;
  brushedRoughness.repeat.set(2, 2);
  brushedRoughness.anisotropy = anisotropy;

  // 4. Server & Telemetry Bus Panel texture (SRGB)
  const panelCanvas = document.createElement("canvas");
  panelCanvas.width = 256;
  panelCanvas.height = 256;
  const pctx = panelCanvas.getContext("2d")!;
  pctx.fillStyle = "#082433";
  pctx.fillRect(0, 0, 256, 256);

  // Fine horizontal blade louvers
  for (let y = 16; y < 240; y += 20) {
    pctx.fillStyle = "#03131c";
    pctx.fillRect(18, y, 176, 10);
    pctx.fillStyle = y % 40 === 16 ? "#85c602" : "#4c7284";
    pctx.fillRect(206, y + 2, 26, 6);
  }
  pctx.strokeStyle = "#4c7284";
  pctx.lineWidth = 3;
  pctx.strokeRect(8, 8, 240, 240);

  const circuitPanel = new THREE.CanvasTexture(panelCanvas);
  circuitPanel.colorSpace = THREE.SRGBColorSpace;
  circuitPanel.anisotropy = anisotropy;

  // 5. Radial Contact Shadow (SRGB)
  const shadowCanvas = document.createElement("canvas");
  shadowCanvas.width = 256;
  shadowCanvas.height = 256;
  const sctx = shadowCanvas.getContext("2d")!;
  const grad = sctx.createRadialGradient(128, 128, 18, 128, 128, 124);
  grad.addColorStop(0, "rgba(3, 19, 28, 0.72)");
  grad.addColorStop(0.45, "rgba(3, 19, 28, 0.34)");
  grad.addColorStop(1, "rgba(3, 19, 28, 0.0)");
  sctx.fillStyle = grad;
  sctx.fillRect(0, 0, 256, 256);

  const contactShadow = new THREE.CanvasTexture(shadowCanvas);
  contactShadow.colorSpace = THREE.SRGBColorSpace;

  return {
    floorGrid,
    brushedBump,
    brushedRoughness,
    circuitPanel,
    contactShadow,
    dispose: () => {
      floorGrid.dispose();
      brushedBump.dispose();
      brushedRoughness.dispose();
      circuitPanel.dispose();
      contactShadow.dispose();
    },
  };
}
