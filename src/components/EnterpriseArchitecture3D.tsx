import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RectAreaLightUniformsLib } from "three/addons/lights/RectAreaLightUniformsLib.js";
import {
  ArrowRight,
  Box,
  ChevronDown,
  ChevronUp,
  Maximize2,
  Minimize2,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Sun,
} from "lucide-react";
import { createProceduralTextureSet } from "./three/proceduralTextures";
import {
  ARCHITECTURE_NODES,
  ArchitectureNodeId,
  ArchitectureNodeSpec,
  buildEnterpriseArchitectureScene,
} from "./three/enterpriseAssemblies";

interface EnterpriseArchitecture3DProps {
  onOpenService?: (serviceId: string) => void;
  onOpenContact?: (interest?: string) => void;
}

type LightingPreset = "daylight" | "nocturne";

const DEFAULT_CAMERA_POS = new THREE.Vector3(8.8, 6.2, 10.6);
const DEFAULT_CAMERA_TARGET = new THREE.Vector3(0, 0.9, 0.2);

// Module-scope scratch math objects to keep the render loop allocation-free
const _camGoalPos = new THREE.Vector3();
const _camGoalTarget = new THREE.Vector3();
const _packetPos = new THREE.Vector3();
const _packetTangent = new THREE.Vector3();
const _packetQuat = new THREE.Quaternion();
const _packetScale = new THREE.Vector3(1, 1, 1);
const _packetMatrix = new THREE.Matrix4();
const _upAxis = new THREE.Vector3(0, 1, 0);

const PRESET_THEMES: Record<
  LightingPreset,
  {
    bgHex: number;
    fogDensity: number;
    keyColor: number;
    keyIntensity: number;
    hemiSky: number;
    hemiGround: number;
    hemiIntensity: number;
    rimColor: number;
    rimIntensity: number;
    softboxColor: number;
    softboxIntensity: number;
    floorHex: number;
  }
> = {
  daylight: {
    bgHex: 0xe9f0f0,
    fogDensity: 0.022,
    keyColor: 0xfff3de,
    keyIntensity: 2.35,
    hemiSky: 0xd3e4ec,
    hemiGround: 0x3c4a51,
    hemiIntensity: 1.05,
    rimColor: 0xa1b6bf,
    rimIntensity: 1.1,
    softboxColor: 0xf7fafb,
    softboxIntensity: 2.2,
    floorHex: 0xe3ecee,
  },
  nocturne: {
    bgHex: 0x03131c,
    fogDensity: 0.028,
    keyColor: 0xffe8c8,
    keyIntensity: 2.1,
    hemiSky: 0x4c7284,
    hemiGround: 0x062536,
    hemiIntensity: 0.85,
    rimColor: 0x85c602,
    rimIntensity: 1.35,
    softboxColor: 0xa1b6bf,
    softboxIntensity: 2.0,
    floorHex: 0x062130,
  },
};

export const EnterpriseArchitecture3D: React.FC<EnterpriseArchitecture3DProps> = ({
  onOpenService,
  onOpenContact,
}) => {
  const canvasMountRef = useRef<HTMLDivElement>(null);

  // React UI state
  const [selectedNodeId, setSelectedNodeId] = useState<ArchitectureNodeId | "overview">(
    "overview"
  );
  const [hoveredNodeId, setHoveredNodeId] = useState<ArchitectureNodeId | null>(null);
  const [explodePercent, setExplodePercent] = useState<number>(0);
  const [lightingPreset, setLightingPreset] = useState<LightingPreset>("daylight");
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [webglUnavailable, setWebglUnavailable] = useState<boolean>(false);

  // Mutable bridge refs so UI state updates never rebuild the WebGL context
  const stateRef = useRef({
    explodeTarget: 0,
    explodeCurrent: 0,
    autoRotate: true,
    lightingPreset: "daylight" as LightingPreset,
    transitionActive: false,
    desiredCamPos: DEFAULT_CAMERA_POS.clone(),
    desiredTarget: DEFAULT_CAMERA_TARGET.clone(),
    applyLightingPreset: (_preset: LightingPreset) => {},
    resizeScene: () => {},
  });

  stateRef.current.explodeTarget = explodePercent / 100;
  stateRef.current.autoRotate = autoRotate;

  const selectedSpec: ArchitectureNodeSpec | null =
    selectedNodeId === "overview"
      ? null
      : ARCHITECTURE_NODES.find((n) => n.id === selectedNodeId) ?? null;

  const focusNode = (targetId: ArchitectureNodeId | "overview") => {
    setSelectedNodeId(targetId);
    if (targetId === "overview") {
      stateRef.current.desiredCamPos.copy(DEFAULT_CAMERA_POS);
      stateRef.current.desiredTarget.copy(DEFAULT_CAMERA_TARGET);
      stateRef.current.transitionActive = true;
      return;
    }
    const spec = ARCHITECTURE_NODES.find((n) => n.id === targetId);
    if (!spec) return;
    _camGoalTarget.set(
      spec.position[0] + spec.targetOffset[0],
      spec.position[1] + spec.targetOffset[1],
      spec.position[2] + spec.targetOffset[2]
    );
    _camGoalPos.set(
      spec.position[0] + spec.cameraOffset[0],
      spec.position[1] + spec.cameraOffset[1],
      spec.position[2] + spec.cameraOffset[2]
    );
    stateRef.current.desiredTarget.copy(_camGoalTarget);
    stateRef.current.desiredCamPos.copy(_camGoalPos);
    stateRef.current.transitionActive = true;
  };

  const handleToggleLighting = (next: LightingPreset) => {
    setLightingPreset(next);
    stateRef.current.lightingPreset = next;
    stateRef.current.applyLightingPreset(next);
  };

  // Keyboard shortcuts: H toggles control dock, Escape exits fullscreen
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "h" || e.key === "H") {
        setDockCollapsed((prev) => !prev);
      } else if (e.key === "Escape" && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isFullscreen]);

  // Trigger renderer resize smoothly after fullscreen layout change
  useEffect(() => {
    const id = requestAnimationFrame(() => stateRef.current.resizeScene());
    return () => cancelAnimationFrame(id);
  }, [isFullscreen]);

  // Initialize Three.js scene once in stable ref container
  useEffect(() => {
    const container = canvasMountRef.current;
    if (!container) return;

    // 1. Detect software WebGL via GPU renderer string
    const isSoftwareGl = (() => {
      try {
        const probeCanvas = document.createElement("canvas");
        const gl = probeCanvas.getContext("webgl2");
        if (!gl) return true;
        const ext = gl.getExtension("WEBGL_debug_renderer_info");
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param) || "");
        gl.getExtension("WEBGL_lose_context")?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const initW = Math.max(1, container.clientWidth);
    const initH = Math.max(1, container.clientHeight);
    renderer.setSize(initW, initH);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const handleContextLost = (ev: Event) => {
      ev.preventDefault();
      setWebglUnavailable(true);
    };
    const handleContextRestored = () => {
      setWebglUnavailable(false);
    };
    renderer.domElement.addEventListener("webglcontextlost", handleContextLost);
    renderer.domElement.addEventListener("webglcontextrestored", handleContextRestored);

    // 2. Scene, Fog & Procedural RoomEnvironment IBL
    const scene = new THREE.Scene();
    const initialPreset = PRESET_THEMES[stateRef.current.lightingPreset];
    scene.background = new THREE.Color(initialPreset.bgHex);
    scene.fog = new THREE.FogExp2(initialPreset.bgHex, initialPreset.fogDensity);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // 3. Camera & OrbitControls
    const camera = new THREE.PerspectiveCamera(42, initW / initH, 0.1, 120);
    camera.position.copy(DEFAULT_CAMERA_POS);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(DEFAULT_CAMERA_TARGET);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minPolarAngle = 0.22;
    controls.maxPolarAngle = Math.PI * 0.455;
    controls.minDistance = 4.6;
    controls.maxDistance = 21;
    controls.enablePan = false;
    controls.autoRotate = !isSoftwareGl && !prefersReducedMotion;
    controls.autoRotateSpeed = 0.45;
    controls.update();

    const onControlStart = () => {
      stateRef.current.transitionActive = false;
    };
    controls.addEventListener("start", onControlStart);

    // 4. Studio 3-Point Warm/Cool Lighting + Softbox
    const keyLight = new THREE.DirectionalLight(
      initialPreset.keyColor,
      initialPreset.keyIntensity
    );
    keyLight.position.set(8.5, 13.5, 9.0);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 36;
    const d = 10;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const hemiLight = new THREE.HemisphereLight(
      initialPreset.hemiSky,
      initialPreset.hemiGround,
      initialPreset.hemiIntensity
    );
    scene.add(hemiLight);

    const rimLight = new THREE.DirectionalLight(
      initialPreset.rimColor,
      initialPreset.rimIntensity
    );
    rimLight.position.set(-10, 6.5, -9);
    scene.add(rimLight);

    let softboxLight: THREE.RectAreaLight | null = null;
    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      softboxLight = new THREE.RectAreaLight(
        initialPreset.softboxColor,
        initialPreset.softboxIntensity,
        10,
        4
      );
      softboxLight.position.set(0, 9.5, -5.5);
      softboxLight.lookAt(0, 1.0, 0);
      scene.add(softboxLight);
    }

    // 5. Procedural Textures & Ground Plane
    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    let textures = createProceduralTextureSet(
      maxAnisotropy,
      stateRef.current.lightingPreset === "nocturne"
    );

    const floorGeo = new THREE.CircleGeometry(36, 64);
    floorGeo.rotateX(-Math.PI / 2);
    const floorMat = new THREE.MeshStandardMaterial({
      map: textures.floorGrid,
      roughness: 0.72,
      metalness: 0.14,
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.position.y = 0;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    // Subtle concentric campus ring inlaid onto floor
    const campusRingGeo = new THREE.RingGeometry(6.85, 6.94, 72);
    campusRingGeo.rotateX(-Math.PI / 2);
    const campusRingMat = new THREE.MeshStandardMaterial({
      color: 0x4c7284,
      roughness: 0.42,
      metalness: 0.75,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const campusRingMesh = new THREE.Mesh(campusRingGeo, campusRingMat);
    campusRingMesh.position.y = 0.015;
    scene.add(campusRingMesh);

    // 6. Composite Procedural Enterprise Assemblies
    const built = buildEnterpriseArchitectureScene(textures, isSoftwareGl);
    scene.add(built.root);

    // Lighting preset switcher callback
    stateRef.current.applyLightingPreset = (preset: LightingPreset) => {
      const cfg = PRESET_THEMES[preset];
      (scene.background as THREE.Color).setHex(cfg.bgHex);
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.setHex(cfg.bgHex);
        scene.fog.density = cfg.fogDensity;
      }
      keyLight.color.setHex(cfg.keyColor);
      keyLight.intensity = cfg.keyIntensity;
      hemiLight.color.setHex(cfg.hemiSky);
      hemiLight.groundColor.setHex(cfg.hemiGround);
      hemiLight.intensity = cfg.hemiIntensity;
      rimLight.color.setHex(cfg.rimColor);
      rimLight.intensity = cfg.rimIntensity;
      if (softboxLight) {
        softboxLight.color.setHex(cfg.softboxColor);
        softboxLight.intensity = cfg.softboxIntensity;
      }

      const oldFloorMap = textures.floorGrid;
      const nextTextures = createProceduralTextureSet(maxAnisotropy, preset === "nocturne");
      textures.dispose();
      textures = nextTextures;
      floorMat.map = textures.floorGrid;
      floorMat.needsUpdate = true;
      oldFloorMap.dispose();
    };

    // Pre-compile shaders on hardware GPUs to prevent first-interaction hitching
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // 7. Raycasting on dedicated proxy layer (Layer 1)
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    const pointerNdc = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };
    let lastMoveCheck = 0;

    const updateNdc = (ev: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (ev: PointerEvent) => {
      pointerDownPos = { x: ev.clientX, y: ev.clientY };
    };

    const onPointerMove = (ev: PointerEvent) => {
      const now = performance.now();
      if (now - lastMoveCheck < 50) return;
      lastMoveCheck = now;

      updateNdc(ev);
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(built.hitProxies, false);
      if (hits.length > 0) {
        const hitId = hits[0].object.userData.nodeId as ArchitectureNodeId;
        renderer.domElement.style.cursor = "pointer";
        setHoveredNodeId((prev) => (prev === hitId ? prev : hitId));
      } else {
        renderer.domElement.style.cursor = "grab";
        setHoveredNodeId((prev) => (prev === null ? prev : null));
      }
    };

    const onPointerUp = (ev: PointerEvent) => {
      const dist = Math.hypot(ev.clientX - pointerDownPos.x, ev.clientY - pointerDownPos.y);
      if (dist > 6) return; // Ignore orbit drags
      updateNdc(ev);
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(built.hitProxies, false);
      if (hits.length > 0) {
        const hitId = hits[0].object.userData.nodeId as ArchitectureNodeId;
        focusNode(hitId);
      }
    };

    renderer.domElement.style.cursor = "grab";
    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("pointerup", onPointerUp);

    // 8. Responsive resize observer
    const handleResize = () => {
      if (!container) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    stateRef.current.resizeScene = handleResize;

    const resizeObserver =
      typeof ResizeObserver === "function" ? new ResizeObserver(handleResize) : null;
    if (resizeObserver) resizeObserver.observe(container);
    else window.addEventListener("resize", handleResize);

    // 9. Animation Loop with software-WebGL afterDraw pacing
    let frameId = 0;
    let disposed = false;
    let prevTime = performance.now();
    let elapsed = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (sync && status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - prevTime) * 0.001));
      prevTime = now;
      if (!prefersReducedMotion) {
        elapsed += dt;
      }

      const st = stateRef.current;

      // Sync OrbitControls auto-rotate state without re-creating controls
      controls.autoRotate =
        !isSoftwareGl && !prefersReducedMotion && st.autoRotate && !st.transitionActive;

      // Smooth exponential damping for camera view presets
      if (st.transitionActive) {
        const lambda = 5.5;
        camera.position.x = THREE.MathUtils.damp(
          camera.position.x,
          st.desiredCamPos.x,
          lambda,
          dt
        );
        camera.position.y = THREE.MathUtils.damp(
          camera.position.y,
          st.desiredCamPos.y,
          lambda,
          dt
        );
        camera.position.z = THREE.MathUtils.damp(
          camera.position.z,
          st.desiredCamPos.z,
          lambda,
          dt
        );
        controls.target.x = THREE.MathUtils.damp(
          controls.target.x,
          st.desiredTarget.x,
          lambda,
          dt
        );
        controls.target.y = THREE.MathUtils.damp(
          controls.target.y,
          st.desiredTarget.y,
          lambda,
          dt
        );
        controls.target.z = THREE.MathUtils.damp(
          controls.target.z,
          st.desiredTarget.z,
          lambda,
          dt
        );

        const posErr = camera.position.distanceTo(st.desiredCamPos);
        const tgtErr = controls.target.distanceTo(st.desiredTarget);
        if (posErr < 0.025 && tgtErr < 0.025) {
          camera.position.copy(st.desiredCamPos);
          controls.target.copy(st.desiredTarget);
          st.transitionActive = false;
        }
      }

      // Smooth exponential damping for Exploded Architecture layers
      st.explodeCurrent = THREE.MathUtils.damp(
        st.explodeCurrent,
        st.explodeTarget,
        6.5,
        dt
      );
      for (let i = 0; i < built.explodableLayers.length; i++) {
        const layer = built.explodableLayers[i];
        layer.object.position.y = layer.baseY + layer.explodeY * st.explodeCurrent;
      }

      // Subtle mechanical rotations on gimbals / optic drums / cores
      if (!prefersReducedMotion) {
        for (let i = 0; i < built.rotorObjects.length; i++) {
          const obj = built.rotorObjects[i];
          obj.rotation.y += dt * (0.42 + (i % 3) * 0.14);
          if (i === 0) {
            obj.rotation.x = Math.sin(elapsed * 0.8) * 0.14;
          }
        }
      }

      // Instanced telemetry data packets flowing smoothly along fiber-optic conduits
      const curveCount = built.conduitCurves.length;
      if (curveCount > 0) {
        const packetsPerCurve = Math.floor(built.packetCount / curveCount);
        for (let i = 0; i < built.packetCount; i++) {
          const cIdx = i % curveCount;
          const curve = built.conduitCurves[cIdx];
          const slot = Math.floor(i / curveCount);
          const phase = (slot / packetsPerCurve + elapsed * 0.24) % 1;
          const t = cIdx % 2 === 0 ? phase : 1 - phase;

          curve.getPointAt(t, _packetPos);
          curve.getTangentAt(t, _packetTangent);
          _packetQuat.setFromUnitVectors(_upAxis, _packetTangent);
          _packetMatrix.compose(_packetPos, _packetQuat, _packetScale);
          built.packetInstancedMesh.setMatrixAt(i, _packetMatrix);
        }
        built.packetInstancedMesh.instanceMatrix.needsUpdate = true;
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    if (isSoftwareGl) {
      frameId = window.setTimeout(tick, 16);
    } else {
      frameId = requestAnimationFrame(tick);
    }

    // 10. Clean unmount disposal
    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      if (resizeObserver) resizeObserver.disconnect();
      else window.removeEventListener("resize", handleResize);

      controls.removeEventListener("start", onControlStart);
      controls.dispose();

      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      renderer.domElement.removeEventListener("webglcontextlost", handleContextLost);
      renderer.domElement.removeEventListener("webglcontextrestored", handleContextRestored);

      built.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      campusRingGeo.dispose();
      campusRingMat.dispose();
      textures.dispose();
      envRT.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const hoveredSpec = hoveredNodeId
    ? ARCHITECTURE_NODES.find((n) => n.id === hoveredNodeId) ?? null
    : null;

  const isNocturne = lightingPreset === "nocturne";

  return (
    <section
      id="architecture-3d"
      aria-label="Interactive 3D Enterprise Architecture Studio"
      className={
        isFullscreen
          ? "fixed inset-0 z-50 h-screen w-screen overflow-hidden bg-[#03131c]"
          : "relative w-full overflow-hidden border-t border-slate-200/80 bg-[#e9f0f0]"
      }
    >
      {/* Dedicated WebGL Mount Container (isolated from React HUD re-renders) */}
      <div
        ref={canvasMountRef}
        className={
          isFullscreen
            ? "h-full w-full"
            : "h-[620px] w-full sm:h-[680px] lg:h-[760px]"
        }
      />

      {/* WebGL Graceful Fallback */}
      {webglUnavailable && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#e9f0f0] p-6">
          <div className="max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <Box className="mx-auto mb-4 h-10 w-10 text-blue-600" />
            <h3 className="font-heading text-xl font-bold text-slate-900">
              Enterprise Architecture Topology
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Your browser environment currently limits WebGL hardware rendering. Explore Coreenact&apos;s ERP Consulting, ERP Audit, Cybersecurity, and IT Infrastructure blueprints directly below.
            </p>
            {onOpenContact && (
              <button
                type="button"
                onClick={() => onOpenContact("Enterprise Architecture Walkthrough")}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 cursor-pointer"
              >
                <span>Schedule Live Architecture Walkthrough</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Minimal Top-Left Header / Selected Subsystem Spec Badge */}
      <div className="pointer-events-none absolute left-4 top-4 z-10 max-w-sm sm:left-6 sm:top-6">
        <div
          className={`pointer-events-auto rounded-2xl border px-4 py-3.5 shadow-sm transition-colors ${
            isNocturne
              ? "border-slate-700/80 bg-[#03131c]/92 text-slate-100"
              : "border-slate-200/90 bg-[#f7fafb]/95 text-slate-900"
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            <span
              className={`font-mono text-[11px] font-semibold uppercase tracking-[0.18em] ${
                isNocturne ? "text-lime-400" : "text-blue-600"
              }`}
            >
              3D Architecture Studio
            </span>
            <span
              className={`font-mono text-[11px] tabular-nums ${
                isNocturne ? "text-slate-400" : "text-slate-500"
              }`}
            >
              {selectedSpec ? `${selectedSpec.code} / 05` : "Drag · Scroll · Click Nodes"}
            </span>
          </div>

          {selectedSpec ? (
            <div className="mt-2 space-y-2">
              <div>
                <h3 className="font-heading text-base font-bold leading-snug">
                  {selectedSpec.title}
                </h3>
                <p
                  className={`text-xs font-medium ${
                    isNocturne ? "text-slate-300" : "text-slate-600"
                  }`}
                >
                  {selectedSpec.subtitle}
                </p>
              </div>
              <p
                className={`text-xs leading-relaxed ${
                  isNocturne ? "text-slate-300" : "text-slate-600"
                }`}
              >
                {selectedSpec.summary}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <span
                  className={`font-mono text-[11px] font-semibold tabular-nums ${
                    isNocturne ? "text-lime-400" : "text-emerald-700"
                  }`}
                >
                  {selectedSpec.metrics}
                </span>
                <div className="flex items-center gap-2">
                  {selectedSpec.serviceId && onOpenService && (
                    <button
                      type="button"
                      onClick={() => {
                        setIsFullscreen(false);
                        onOpenService(selectedSpec.serviceId!);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 cursor-pointer whitespace-nowrap"
                    >
                      <span>View Practice</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => focusNode("overview")}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer whitespace-nowrap ${
                      isNocturne
                        ? "border-slate-700 text-slate-200 hover:bg-slate-800"
                        : "border-slate-300 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    Overview
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-1.5">
              <h2 className="font-heading text-base font-bold leading-snug sm:text-lg">
                Unified Enterprise Estate in Real-Time 3D
              </h2>
              <p
                className={`mt-1 text-xs leading-relaxed ${
                  isNocturne ? "text-slate-300" : "text-slate-600"
                }`}
              >
                {hoveredSpec
                  ? `Inspect ${hoveredSpec.code}. ${hoveredSpec.title} — click to focus camera`
                  : "Inspect ERP Core, Cloud Infrastructure, Zero-Trust Security, Audit Telemetry, and API Fabric."}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Collapsible Unified Bottom Control Dock (Zero backdrop-filter over WebGL) */}
      <div
        className={`pointer-events-none absolute bottom-4 left-1/2 z-20 w-[min(940px,94vw)] -translate-x-1/2 transition-transform duration-300 ${
          dockCollapsed ? "translate-y-[calc(100%-2.35rem)]" : "translate-y-0"
        }`}
      >
        {/* Dock Collapse / Expand Handle */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setDockCollapsed((prev) => !prev)}
            className={`pointer-events-auto inline-flex items-center gap-1.5 rounded-t-xl border border-b-0 px-3.5 py-1.5 text-[11px] font-semibold tracking-wide cursor-pointer whitespace-nowrap ${
              isNocturne
                ? "border-slate-700/90 bg-[#03131c]/95 text-slate-200 hover:text-white"
                : "border-slate-200 bg-[#f7fafb]/96 text-slate-700 hover:text-slate-900"
            }`}
            aria-expanded={!dockCollapsed}
          >
            {dockCollapsed ? (
              <>
                <ChevronUp className="h-3.5 w-3.5" />
                <span>Show 3D Controls (H)</span>
              </>
            ) : (
              <>
                <ChevronDown className="h-3.5 w-3.5" />
                <span>Hide Controls</span>
              </>
            )}
          </button>
        </div>

        {/* Main Horizontal Control Dock */}
        <div
          className={`pointer-events-auto rounded-2xl border p-2.5 shadow-lg sm:px-4 sm:py-3 ${
            isNocturne
              ? "border-slate-700/90 bg-[#03131c]/95 text-slate-100"
              : "border-slate-200 bg-[#f7fafb]/96 text-slate-900"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            {/* Camera Subsystem Presets */}
            <div className="flex flex-wrap items-center gap-1">
              <button
                type="button"
                onClick={() => focusNode("overview")}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  selectedNodeId === "overview"
                    ? "bg-blue-600 text-white"
                    : isNocturne
                      ? "text-slate-300 hover:bg-slate-800"
                      : "text-slate-700 hover:bg-slate-200/70"
                }`}
              >
                Overview
              </button>
              {ARCHITECTURE_NODES.map((node) => {
                const shortLabel =
                  node.id === "erp-core"
                    ? "ERP Core"
                    : node.id === "cloud-infra"
                      ? "IT Infra"
                      : node.id === "cyber-security"
                        ? "Cybersecurity"
                        : node.id === "erp-audit"
                          ? "ERP Audit"
                          : "API Fabric";
                const isActive = selectedNodeId === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => focusNode(node.id)}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? "bg-blue-600 text-white"
                        : isNocturne
                          ? "text-slate-300 hover:bg-slate-800"
                          : "text-slate-700 hover:bg-slate-200/70"
                    }`}
                  >
                    {shortLabel}
                  </button>
                );
              })}
            </div>

            {/* Exploded View Slider + Lighting + Auto-Rotate + Fullscreen */}
            <div className="flex flex-wrap items-center gap-2.5">
              <label className="flex items-center gap-2 text-xs font-semibold">
                <span className={isNocturne ? "text-slate-300" : "text-slate-600"}>
                  Explode
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={explodePercent}
                  onChange={(e) => setExplodePercent(Number(e.target.value))}
                  aria-label="Exploded view separation"
                  className="h-1.5 w-20 cursor-pointer accent-blue-600 sm:w-24"
                />
                <span className="w-8 text-right font-mono text-[11px] tabular-nums">
                  {explodePercent}%
                </span>
              </label>

              <div
                className={`h-4 w-px ${isNocturne ? "bg-slate-700" : "bg-slate-300"}`}
                aria-hidden="true"
              />

              <button
                type="button"
                onClick={() =>
                  handleToggleLighting(isNocturne ? "daylight" : "nocturne")
                }
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer whitespace-nowrap ${
                  isNocturne
                    ? "border-slate-700 bg-slate-800/80 text-slate-200 hover:bg-slate-700"
                    : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
                }`}
                title="Switch studio lighting environment"
              >
                {isNocturne ? (
                  <>
                    <Sun className="h-3.5 w-3.5 text-lime-400" />
                    <span>Daylight</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5 text-blue-600" />
                    <span>Nocturne</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setAutoRotate((prev) => !prev)}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer whitespace-nowrap ${
                  isNocturne
                    ? "border-slate-700 bg-slate-800/80 text-slate-200 hover:bg-slate-700"
                    : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
                }`}
                aria-label={autoRotate ? "Pause orbit" : "Resume orbit"}
              >
                {autoRotate ? (
                  <Pause className="h-3.5 w-3.5" />
                ) : (
                  <Play className="h-3.5 w-3.5" />
                )}
                <span className="hidden sm:inline">Orbit</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setExplodePercent(0);
                  focusNode("overview");
                }}
                className={`inline-flex items-center rounded-lg border p-1.5 cursor-pointer ${
                  isNocturne
                    ? "border-slate-700 bg-slate-800/80 text-slate-200 hover:bg-slate-700"
                    : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
                }`}
                aria-label="Reset camera and layers"
                title="Reset camera and exploded layers"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setIsFullscreen((prev) => !prev)}
                className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 cursor-pointer whitespace-nowrap"
                aria-label={isFullscreen ? "Exit fullscreen 3D studio" : "Expand fullscreen 3D studio"}
              >
                {isFullscreen ? (
                  <>
                    <Minimize2 className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Exit</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">100vw</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnterpriseArchitecture3D;
