import * as THREE from "three";
import type { ProceduralTextureSet } from "./proceduralTextures";

export type ArchitectureNodeId =
  | "erp-core"
  | "erp-audit"
  | "cyber-security"
  | "cloud-infra"
  | "api-fabric";

export interface ArchitectureNodeSpec {
  id: ArchitectureNodeId;
  code: string;
  title: string;
  subtitle: string;
  summary: string;
  serviceId?: string;
  metrics: string;
  position: [number, number, number];
  cameraOffset: [number, number, number];
  targetOffset: [number, number, number];
}

export const ARCHITECTURE_NODES: ArchitectureNodeSpec[] = [
  {
    id: "erp-core",
    code: "01",
    title: "ERP & AI Orchestration Core",
    subtitle: "Dynamics 365 Business Central · Autonomous Agents",
    summary:
      "Multi-entity financial ledger, supply chain engine, and Copilot agent orchestration grounded on real-time operational telemetry.",
    serviceId: "erp-consulting",
    metrics: "40% faster go-live · 99.9% uptime SLA",
    position: [0, 0, 0],
    cameraOffset: [4.8, 3.6, 6.2],
    targetOffset: [0, 1.35, 0],
  },
  {
    id: "cloud-infra",
    code: "02",
    title: "IT Infrastructure & Cloud Cluster",
    subtitle: "Azure · AWS · Hybrid SD-WAN & 24/7 NOC",
    summary:
      "Redundant compute blades, liquid-cooled routing manifolds, and multi-region failover architecture engineered for zero unplanned downtime.",
    serviceId: "it-infrastructure",
    metrics: "99.95% HA resilience · Automated DR",
    position: [-4.4, 0, -2.0],
    cameraOffset: [3.6, 2.8, 4.6],
    targetOffset: [0, 1.1, 0],
  },
  {
    id: "cyber-security",
    code: "03",
    title: "Cybersecurity & Zero-Trust Bastion",
    subtitle: "IAM · Segregation of Duties · ISO 27001 / SOC 2",
    summary:
      "Layered identity perimeter, concentric hardware encryption gimbals, and continuous Segregation of Duties enforcement across finance and IT.",
    serviceId: "security-governance",
    metrics: "Zero-trust RBAC · Audit-ready logs",
    position: [4.4, 0, -2.0],
    cameraOffset: [-3.6, 2.8, 4.6],
    targetOffset: [0, 1.1, 0],
  },
  {
    id: "erp-audit",
    code: "04",
    title: "ERP Audit & Diagnostics Rig",
    subtitle: "Code Quality · SQL Indexing · License Optimization",
    summary:
      "Independent system health telemetry scanning database locks, custom extension overhead, and unused enterprise seat allocations.",
    serviceId: "erp-audit",
    metrics: "18% avg license savings · SQL tune",
    position: [-3.9, 0, 2.9],
    cameraOffset: [3.4, 2.6, 4.4],
    targetOffset: [0, 0.95, 0],
  },
  {
    id: "api-fabric",
    code: "05",
    title: "API Middleware & Data Fabric Hub",
    subtitle: "REST / GraphQL · Power BI · Banking & WMS",
    summary:
      "High-throughput bidirectional middleware conduits connecting ERP core ledgers with warehouse, e-commerce, and executive BI pipelines.",
    serviceId: "managed-services",
    metrics: "<120ms p95 sync · Bi-directional bus",
    position: [3.9, 0, 2.9],
    cameraOffset: [-3.4, 2.6, 4.4],
    targetOffset: [0, 0.95, 0],
  },
];

export interface ExplodableLayer {
  object: THREE.Object3D;
  baseY: number;
  explodeY: number;
}

export interface BuiltArchitectureScene {
  root: THREE.Group;
  nodeGroups: Map<ArchitectureNodeId, THREE.Group>;
  hitProxies: THREE.Mesh[];
  explodableLayers: ExplodableLayer[];
  rotorObjects: THREE.Object3D[];
  conduitCurves: THREE.CatmullRomCurve3[];
  packetInstancedMesh: THREE.InstancedMesh;
  packetCount: number;
  ringMesh: THREE.Mesh;
  dispose: () => void;
}

function createPolygonShape(sides: number, radius: number, rotation = 0): THREE.Shape {
  const shape = new THREE.Shape();
  for (let i = 0; i < sides; i++) {
    const angle = rotation + (i / sides) * Math.PI * 2;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  return shape;
}

function createShieldShape(width: number, height: number): THREE.Shape {
  const w = width * 0.5;
  const h = height;
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.lineTo(w * 0.85, h * 0.25);
  s.lineTo(w, h * 0.82);
  s.lineTo(0, h);
  s.lineTo(-w, h * 0.82);
  s.lineTo(-w * 0.85, h * 0.25);
  s.closePath();
  return s;
}

export function buildEnterpriseArchitectureScene(
  textures: ProceduralTextureSet,
  isSoftwareGl: boolean
): BuiltArchitectureScene {
  const root = new THREE.Group();
  const nodeGroups = new Map<ArchitectureNodeId, THREE.Group>();
  const hitProxies: THREE.Mesh[] = [];
  const explodableLayers: ExplodableLayer[] = [];
  const rotorObjects: THREE.Object3D[] = [];
  const conduitCurves: THREE.CatmullRomCurve3[] = [];

  const geometriesToDispose: THREE.BufferGeometry[] = [];
  const materialsToDispose: THREE.Material[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometriesToDispose.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materialsToDispose.push(m);
    return m;
  };

  // Shared PBR Materials with calibrated metalness & roughness contrast (>= 0.25 diff)
  const slateMatteMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x162a35,
      roughness: 0.78,
      metalness: 0.12,
    })
  );

  const ceramicPlinthMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xd9e4e6,
      roughness: 0.62,
      metalness: 0.08,
    })
  );

  const brushedNavyMetalMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x093c56,
      roughness: 0.26,
      metalness: 0.88,
      clearcoat: 0.45,
      clearcoatRoughness: 0.2,
      bumpMap: textures.brushedBump,
      bumpScale: 0.008,
      roughnessMap: textures.brushedRoughness,
    })
  );

  const anodizedTitaniumMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x829da9,
      roughness: 0.24,
      metalness: 0.92,
      anisotropy: isSoftwareGl ? 0 : 0.75,
      bumpMap: textures.brushedBump,
      bumpScale: 0.006,
    })
  );

  const copperAccentMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x4c7284,
      roughness: 0.28,
      metalness: 0.86,
    })
  );

  const limeAccentMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x85c602,
      emissive: 0x4e7b0d,
      emissiveIntensity: 0.9,
      roughness: 0.22,
      metalness: 0.35,
    })
  );

  const telemetryPanelMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.circuitPanel,
      roughness: 0.42,
      metalness: 0.45,
      emissive: 0x224910,
      emissiveIntensity: 0.35,
    })
  );

  const opticalGlassMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xdff2f5,
      metalness: 0.0,
      roughness: 0.08,
      transmission: isSoftwareGl ? 0 : 0.86,
      transparent: true,
      opacity: isSoftwareGl ? 0.36 : 1,
      ior: 1.56,
      thickness: 0.8,
      attenuationColor: new THREE.Color(0x093c56),
      attenuationDistance: 2.2,
      clearcoat: 1.0,
      depthWrite: false,
    })
  );

  const contactShadowMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: textures.contactShadow,
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
    })
  );

  const hitProxyMat = trackMat(
    new THREE.MeshBasicMaterial({
      visible: false,
    })
  );

  const registerExplodable = (object: THREE.Object3D, explodeY: number) => {
    explodableLayers.push({
      object,
      baseY: object.position.y,
      explodeY,
    });
  };

  const addContactShadow = (parent: THREE.Group, radius: number) => {
    const geo = trackGeo(new THREE.PlaneGeometry(radius * 2, radius * 2));
    geo.rotateX(-Math.PI / 2);
    const shadow = new THREE.Mesh(geo, contactShadowMat);
    shadow.position.y = 0.008;
    shadow.renderOrder = 1;
    parent.add(shadow);
  };

  const addHitProxy = (
    parent: THREE.Group,
    nodeId: ArchitectureNodeId,
    w: number,
    h: number,
    d: number
  ) => {
    const proxyGeo = trackGeo(new THREE.BoxGeometry(w, h, d));
    const proxy = new THREE.Mesh(proxyGeo, hitProxyMat);
    proxy.position.y = h * 0.5;
    proxy.layers.set(1);
    proxy.userData.nodeId = nodeId;
    parent.add(proxy);
    hitProxies.push(proxy);
  };

  // Helper to configure shadow casting
  const enableShadows = (mesh: THREE.Mesh, cast = true, receive = true) => {
    mesh.castShadow = cast;
    mesh.receiveShadow = receive;
    return mesh;
  };

  // =========================================================================
  // 1. CENTRAL ERP & AI ORCHESTRATION CORE (10-part composite assembly)
  // =========================================================================
  {
    const spec = ARCHITECTURE_NODES[0];
    const group = new THREE.Group();
    group.position.set(...spec.position);
    group.name = spec.id;

    addContactShadow(group, 2.25);

    // Part 1: Stepped beveled octagonal stone/slate plinth (ExtrudeGeometry)
    const octShape = createPolygonShape(8, 1.55, Math.PI / 8);
    const baseGeo = trackGeo(
      new THREE.ExtrudeGeometry(octShape, {
        depth: 0.22,
        bevelEnabled: true,
        bevelThickness: 0.05,
        bevelSize: 0.05,
        bevelSegments: 3,
      })
    );
    baseGeo.rotateX(-Math.PI / 2);
    const baseMesh = enableShadows(new THREE.Mesh(baseGeo, slateMatteMat));
    baseMesh.position.y = 0.05;
    group.add(baseMesh);

    // Part 2: Turned anodized turbine collar (LatheGeometry)
    const collarPoints = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(1.26, 0.0),
      new THREE.Vector2(1.22, 0.14),
      new THREE.Vector2(1.06, 0.24),
      new THREE.Vector2(1.06, 0.4),
      new THREE.Vector2(0.0, 0.4),
    ];
    const collarGeo = trackGeo(new THREE.LatheGeometry(collarPoints, 32));
    const collarMesh = enableShadows(new THREE.Mesh(collarGeo, ceramicPlinthMat));
    collarMesh.position.y = 0.31;
    group.add(collarMesh);

    // Part 3: Lime telemetry status collar ring
    const statusRingGeo = trackGeo(new THREE.TorusGeometry(1.09, 0.032, 12, 48));
    statusRingGeo.rotateX(Math.PI / 2);
    const statusRing = new THREE.Mesh(statusRingGeo, limeAccentMat);
    statusRing.position.y = 0.68;
    group.add(statusRing);
    registerExplodable(statusRing, 0.35);

    // Parts 4–7: 4 Radial compute monolith blades (ExtrudeGeometry)
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(-0.18, 0);
    bladeShape.lineTo(0.18, 0);
    bladeShape.lineTo(0.14, 1.25);
    bladeShape.lineTo(-0.14, 1.25);
    bladeShape.closePath();
    const bladeGeo = trackGeo(
      new THREE.ExtrudeGeometry(bladeShape, {
        depth: 0.34,
        bevelEnabled: true,
        bevelThickness: 0.025,
        bevelSize: 0.025,
        bevelSegments: 2,
      })
    );
    bladeGeo.translate(0, 0, -0.17);

    const bladesCluster = new THREE.Group();
    bladesCluster.position.y = 0.72;
    for (let i = 0; i < 4; i++) {
      const bladeHolder = new THREE.Group();
      bladeHolder.rotation.y = (i * Math.PI) / 2 + Math.PI / 4;
      const bladeMesh = enableShadows(new THREE.Mesh(bladeGeo, brushedNavyMetalMat));
      bladeMesh.position.z = 0.68;
      bladeHolder.add(bladeMesh);

      const panelGeo = trackGeo(new THREE.BoxGeometry(0.24, 0.9, 0.02));
      const panelMesh = new THREE.Mesh(panelGeo, telemetryPanelMat);
      panelMesh.position.set(0, 0.62, 0.87);
      bladeHolder.add(panelMesh);

      bladesCluster.add(bladeHolder);
    }
    group.add(bladesCluster);
    registerExplodable(bladesCluster, 0.55);

    // Part 8: Rotating internal AI reasoning core + twin titanium gimbals
    const coreAssembly = new THREE.Group();
    coreAssembly.position.y = 1.55;

    const crystalGeo = trackGeo(new THREE.OctahedronGeometry(0.36, 0));
    const crystalMesh = enableShadows(new THREE.Mesh(crystalGeo, limeAccentMat), true, false);
    coreAssembly.add(crystalMesh);

    const gimbalOuterGeo = trackGeo(new THREE.TorusGeometry(0.54, 0.026, 12, 48));
    const gimbalOuter = enableShadows(new THREE.Mesh(gimbalOuterGeo, anodizedTitaniumMat));
    gimbalOuter.rotation.x = Math.PI / 5;
    coreAssembly.add(gimbalOuter);

    const gimbalInnerGeo = trackGeo(new THREE.TorusGeometry(0.44, 0.022, 12, 40));
    const gimbalInner = enableShadows(new THREE.Mesh(gimbalInnerGeo, brushedNavyMetalMat));
    gimbalInner.rotation.y = Math.PI / 3;
    coreAssembly.add(gimbalInner);

    group.add(coreAssembly);
    rotorObjects.push(coreAssembly);
    registerExplodable(coreAssembly, 1.15);

    // Part 9: Optical sapphire containment dome (outer transparent hull)
    const domeGeo = trackGeo(
      new THREE.CylinderGeometry(0.68, 0.82, 1.55, 32, 1, false)
    );
    const domeMesh = new THREE.Mesh(domeGeo, opticalGlassMat);
    domeMesh.position.y = 1.55;
    domeMesh.renderOrder = 4;
    group.add(domeMesh);
    registerExplodable(domeMesh, 1.65);

    // Part 10: Precision chamfered crown cap (LatheGeometry)
    const crownPoints = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.78, 0.0),
      new THREE.Vector2(0.74, 0.14),
      new THREE.Vector2(0.42, 0.24),
      new THREE.Vector2(0.0, 0.24),
    ];
    const crownGeo = trackGeo(new THREE.LatheGeometry(crownPoints, 32));
    const crownMesh = enableShadows(new THREE.Mesh(crownGeo, anodizedTitaniumMat));
    crownMesh.position.y = 2.32;
    group.add(crownMesh);
    registerExplodable(crownMesh, 2.25);

    // Outer orbital guide ring flush above plinth (with polygonOffset to avoid z-fighting)
    const ringMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x4c7284,
        roughness: 0.35,
        metalness: 0.78,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      })
    );
    const ringGeo = trackGeo(new THREE.RingGeometry(2.12, 2.2, 64));
    ringGeo.rotateX(-Math.PI / 2);
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.y = 0.02;
    group.add(ringMesh);

    addHitProxy(group, spec.id, 2.8, 2.9, 2.8);
    root.add(group);
    nodeGroups.set(spec.id, group);
  }

  // =========================================================================
  // 2. CLOUD & IT INFRASTRUCTURE RACK CLUSTER (9-part assembly)
  // =========================================================================
  {
    const spec = ARCHITECTURE_NODES[1];
    const group = new THREE.Group();
    group.position.set(...spec.position);
    group.rotation.y = Math.PI * 0.16;
    group.name = spec.id;
    addContactShadow(group, 1.7);

    // Base plinth
    const padShape = createPolygonShape(6, 1.25, Math.PI / 6);
    const padGeo = trackGeo(
      new THREE.ExtrudeGeometry(padShape, {
        depth: 0.14,
        bevelEnabled: true,
        bevelThickness: 0.03,
        bevelSize: 0.03,
        bevelSegments: 2,
      })
    );
    padGeo.rotateX(-Math.PI / 2);
    group.add(enableShadows(new THREE.Mesh(padGeo, slateMatteMat)));

    // Twin server cabinets
    const rackCluster = new THREE.Group();
    rackCluster.position.y = 0.17;
    const cabGeo = trackGeo(new THREE.BoxGeometry(0.68, 1.68, 0.88));
    const frontGeo = trackGeo(new THREE.PlaneGeometry(0.54, 1.44));

    [-0.44, 0.44].forEach((xOffset) => {
      const cab = enableShadows(new THREE.Mesh(cabGeo, brushedNavyMetalMat));
      cab.position.set(xOffset, 0.84, 0);
      rackCluster.add(cab);

      const face = new THREE.Mesh(frontGeo, telemetryPanelMat);
      face.position.set(xOffset, 0.84, 0.445);
      rackCluster.add(face);
    });
    group.add(rackCluster);
    registerExplodable(rackCluster, 0.45);

    // Curved thermal cooling manifolds (TubeGeometry)
    const pipeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.44, 1.85, -0.1),
      new THREE.Vector3(-0.22, 2.15, -0.1),
      new THREE.Vector3(0.22, 2.15, -0.1),
      new THREE.Vector3(0.44, 1.85, -0.1),
    ]);
    const pipeGeo = trackGeo(new THREE.TubeGeometry(pipeCurve, 24, 0.045, 10, false));
    const pipeMesh = enableShadows(new THREE.Mesh(pipeGeo, copperAccentMat));
    group.add(pipeMesh);
    registerExplodable(pipeMesh, 1.0);

    // Top axial turbine cooling shrouds (LatheGeometry)
    const shroudPts = [
      new THREE.Vector2(0.18, 0),
      new THREE.Vector2(0.32, 0),
      new THREE.Vector2(0.28, 0.16),
      new THREE.Vector2(0.16, 0.16),
    ];
    const shroudGeo = trackGeo(new THREE.LatheGeometry(shroudPts, 24));
    const shroudGroup = new THREE.Group();
    shroudGroup.position.y = 1.85;
    [-0.44, 0.44].forEach((xOffset) => {
      const s = enableShadows(new THREE.Mesh(shroudGeo, anodizedTitaniumMat));
      s.position.x = xOffset;
      shroudGroup.add(s);
    });
    group.add(shroudGroup);
    registerExplodable(shroudGroup, 1.35);

    addHitProxy(group, spec.id, 2.2, 2.3, 1.6);
    root.add(group);
    nodeGroups.set(spec.id, group);
  }

  // =========================================================================
  // 3. CYBERSECURITY ZERO-TRUST BASTION (9-part assembly)
  // =========================================================================
  {
    const spec = ARCHITECTURE_NODES[2];
    const group = new THREE.Group();
    group.position.set(...spec.position);
    group.rotation.y = -Math.PI * 0.18;
    group.name = spec.id;
    addContactShadow(group, 1.65);

    // Armored hexagonal plinth
    const hexShape = createPolygonShape(6, 1.22);
    const hexGeo = trackGeo(
      new THREE.ExtrudeGeometry(hexShape, {
        depth: 0.16,
        bevelEnabled: true,
        bevelThickness: 0.04,
        bevelSize: 0.04,
        bevelSegments: 2,
      })
    );
    hexGeo.rotateX(-Math.PI / 2);
    const hexBase = enableShadows(new THREE.Mesh(hexGeo, slateMatteMat));
    hexBase.position.y = 0.04;
    group.add(hexBase);

    // Chamfered shield monolith (ExtrudeGeometry)
    const shieldShape = createShieldShape(1.36, 1.62);
    const shieldGeo = trackGeo(
      new THREE.ExtrudeGeometry(shieldShape, {
        depth: 0.26,
        bevelEnabled: true,
        bevelThickness: 0.05,
        bevelSize: 0.04,
        bevelSegments: 3,
      })
    );
    shieldGeo.translate(0, 0, -0.13);
    const shieldBody = enableShadows(new THREE.Mesh(shieldGeo, anodizedTitaniumMat));
    shieldBody.position.y = 0.26;
    group.add(shieldBody);
    registerExplodable(shieldBody, 0.55);

    // Acoustic matte inner recess & optical iris
    const recessGeo = trackGeo(new THREE.CylinderGeometry(0.46, 0.46, 0.34, 24));
    recessGeo.rotateX(Math.PI / 2);
    const recessMesh = enableShadows(new THREE.Mesh(recessGeo, slateMatteMat));
    recessMesh.position.set(0, 1.12, 0);
    group.add(recessMesh);
    registerExplodable(recessMesh, 0.75);

    const irisCore = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.22, 20, 20)),
      limeAccentMat
    );
    irisCore.position.set(0, 1.12, 0);
    group.add(irisCore);
    registerExplodable(irisCore, 1.05);

    // Concentric rotating gimbal perimeter ring
    const secRingGroup = new THREE.Group();
    secRingGroup.position.set(0, 1.12, 0);
    const secRing = enableShadows(
      new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.95, 0.035, 12, 48)), brushedNavyMetalMat)
    );
    secRingGroup.add(secRing);
    group.add(secRingGroup);
    rotorObjects.push(secRingGroup);
    registerExplodable(secRingGroup, 1.3);

    // Top Faraday spire (LatheGeometry)
    const spirePts = [
      new THREE.Vector2(0.0, 0),
      new THREE.Vector2(0.24, 0),
      new THREE.Vector2(0.14, 0.18),
      new THREE.Vector2(0.04, 0.46),
      new THREE.Vector2(0.0, 0.48),
    ];
    const spireMesh = enableShadows(
      new THREE.Mesh(trackGeo(new THREE.LatheGeometry(spirePts, 20)), copperAccentMat)
    );
    spireMesh.position.y = 1.9;
    group.add(spireMesh);
    registerExplodable(spireMesh, 1.8);

    addHitProxy(group, spec.id, 2.1, 2.5, 1.6);
    root.add(group);
    nodeGroups.set(spec.id, group);
  }

  // =========================================================================
  // 4. ERP AUDIT & DIAGNOSTICS RIG (8-part assembly)
  // =========================================================================
  {
    const spec = ARCHITECTURE_NODES[3];
    const group = new THREE.Group();
    group.position.set(...spec.position);
    group.rotation.y = Math.PI * 0.24;
    group.name = spec.id;
    addContactShadow(group, 1.5);

    // Calibration plinth
    const plinthPts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(1.08, 0),
      new THREE.Vector2(1.02, 0.16),
      new THREE.Vector2(0.72, 0.24),
      new THREE.Vector2(0, 0.24),
    ];
    const plinth = enableShadows(
      new THREE.Mesh(trackGeo(new THREE.LatheGeometry(plinthPts, 28)), slateMatteMat)
    );
    group.add(plinth);

    // C-frame precision scanner arm (ExtrudeGeometry)
    const armShape = new THREE.Shape();
    armShape.moveTo(-0.7, 0);
    armShape.lineTo(-0.42, 0);
    armShape.lineTo(-0.42, 1.25);
    armShape.lineTo(0.45, 1.25);
    armShape.lineTo(0.45, 1.48);
    armShape.lineTo(-0.7, 1.48);
    armShape.closePath();
    const armGeo = trackGeo(
      new THREE.ExtrudeGeometry(armShape, {
        depth: 0.3,
        bevelEnabled: true,
        bevelThickness: 0.03,
        bevelSize: 0.03,
        bevelSegments: 2,
      })
    );
    armGeo.translate(0, 0, -0.15);
    const armMesh = enableShadows(new THREE.Mesh(armGeo, brushedNavyMetalMat));
    armMesh.position.y = 0.24;
    group.add(armMesh);
    registerExplodable(armMesh, 0.55);

    // Calibration specimen stage + rotating diagnostic drum
    const stageMesh = enableShadows(
      new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.42, 0.48, 0.14, 24)), ceramicPlinthMat)
    );
    stageMesh.position.set(0.24, 0.31, 0);
    group.add(stageMesh);

    const opticHead = new THREE.Group();
    opticHead.position.set(0.24, 1.28, 0);
    const barrelMesh = enableShadows(
      new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.2, 0.16, 0.36, 20)), anodizedTitaniumMat)
    );
    opticHead.add(barrelMesh);
    const laserRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.18, 0.024, 10, 32)),
      limeAccentMat
    );
    laserRing.rotation.x = Math.PI / 2;
    laserRing.position.y = -0.18;
    opticHead.add(laserRing);
    group.add(opticHead);
    rotorObjects.push(opticHead);
    registerExplodable(opticHead, 1.15);

    addHitProxy(group, spec.id, 1.9, 2.0, 1.7);
    root.add(group);
    nodeGroups.set(spec.id, group);
  }

  // =========================================================================
  // 5. API MIDDLEWARE & DATA FABRIC HUB (8-part assembly)
  // =========================================================================
  {
    const spec = ARCHITECTURE_NODES[4];
    const group = new THREE.Group();
    group.position.set(...spec.position);
    group.rotation.y = -Math.PI * 0.22;
    group.name = spec.id;
    addContactShadow(group, 1.5);

    // Distribution manifold base (LatheGeometry)
    const manifoldPts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(1.06, 0),
      new THREE.Vector2(0.95, 0.22),
      new THREE.Vector2(0.56, 0.34),
      new THREE.Vector2(0.52, 0.95),
      new THREE.Vector2(0.68, 1.05),
      new THREE.Vector2(0.68, 1.24),
      new THREE.Vector2(0, 1.24),
    ];
    const manifoldBase = enableShadows(
      new THREE.Mesh(trackGeo(new THREE.LatheGeometry(manifoldPts, 28)), ceramicPlinthMat)
    );
    group.add(manifoldBase);

    // Matte elastomer port boots + radial copper bridges
    const bridgeGroup = new THREE.Group();
    bridgeGroup.position.y = 0.22;
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const dx = Math.cos(ang);
      const dz = Math.sin(ang);

      const archCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(dx * 0.85, 0.02, dz * 0.85),
        new THREE.Vector3(dx * 0.78, 0.65, dz * 0.78),
        new THREE.Vector3(dx * 0.45, 1.02, dz * 0.45),
      ]);
      const archMesh = enableShadows(
        new THREE.Mesh(trackGeo(new THREE.TubeGeometry(archCurve, 18, 0.045, 8, false)), brushedNavyMetalMat)
      );
      bridgeGroup.add(archMesh);

      const bootMesh = enableShadows(
        new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.11, 0.13, 0.16, 12)), slateMatteMat)
      );
      bootMesh.position.set(dx * 0.85, 0.06, dz * 0.85);
      bridgeGroup.add(bootMesh);
    }
    group.add(bridgeGroup);
    registerExplodable(bridgeGroup, 0.65);

    // Top optical splitter prism + cap
    const prismCap = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.38, 0.48, 0.42, 6)),
      opticalGlassMat
    );
    prismCap.position.y = 1.46;
    prismCap.renderOrder = 4;
    group.add(prismCap);
    registerExplodable(prismCap, 1.35);

    const splitterCore = new THREE.Mesh(
      trackGeo(new THREE.OctahedronGeometry(0.18, 0)),
      limeAccentMat
    );
    splitterCore.position.y = 1.46;
    group.add(splitterCore);
    rotorObjects.push(splitterCore);
    registerExplodable(splitterCore, 1.35);

    addHitProxy(group, spec.id, 2.0, 2.0, 2.0);
    root.add(group);
    nodeGroups.set(spec.id, group);
  }

  // =========================================================================
  // 6. GROUNDED FIBER-OPTIC CONDUITS & INSTANCED DATA PACKETS + PERIMETER PYLONS
  // =========================================================================
  const conduitMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x093c56,
      roughness: 0.4,
      metalness: 0.72,
    })
  );

  // Connect each satellite node cleanly to central ERP core
  for (let i = 1; i < ARCHITECTURE_NODES.length; i++) {
    const [sx, , sz] = ARCHITECTURE_NODES[i].position;
    const len = Math.hypot(sx, sz);
    const nx = sx / len;
    const nz = sz / len;

    const start = new THREE.Vector3(nx * 1.45, 0.1, nz * 1.45);
    const mid = new THREE.Vector3(sx * 0.5, 0.24, sz * 0.5);
    const end = new THREE.Vector3(sx - nx * 1.1, 0.1, sz - nz * 1.1);

    const curve = new THREE.CatmullRomCurve3([start, mid, end]);
    conduitCurves.push(curve);

    const tubeGeo = trackGeo(new THREE.TubeGeometry(curve, 28, 0.055, 8, false));
    const tube = enableShadows(new THREE.Mesh(tubeGeo, conduitMat), false, true);
    root.add(tube);
  }

  // InstancedMesh 1: 48 Perimeter architectural bollard markers around the campus pad
  const bollardCount = 48;
  const bollardGeo = trackGeo(new THREE.CylinderGeometry(0.032, 0.048, 0.34, 8));
  bollardGeo.translate(0, 0.17, 0);
  const bollardMesh = new THREE.InstancedMesh(bollardGeo, anodizedTitaniumMat, bollardCount);
  bollardMesh.castShadow = !isSoftwareGl;
  bollardMesh.receiveShadow = true;

  const dummyObj = new THREE.Object3D();
  const cColor = new THREE.Color();
  for (let i = 0; i < bollardCount; i++) {
    const angle = (i / bollardCount) * Math.PI * 2;
    const radius = 6.9;
    dummyObj.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
    dummyObj.rotation.set(0, -angle, 0);
    const s = 0.92 + (i % 3) * 0.08;
    dummyObj.scale.set(s, s, s);
    dummyObj.updateMatrix();
    bollardMesh.setMatrixAt(i, dummyObj.matrix);

    cColor.setHex(i % 6 === 0 ? 0x85c602 : 0x829da9);
    bollardMesh.setColorAt(i, cColor);
  }
  bollardMesh.instanceMatrix.needsUpdate = true;
  if (bollardMesh.instanceColor) bollardMesh.instanceColor.needsUpdate = true;
  bollardMesh.computeBoundingSphere();
  root.add(bollardMesh);

  // InstancedMesh 2: 64 Animated telemetry data packets travelling along conduits
  const packetCount = 64;
  const packetGeo = trackGeo(new THREE.OctahedronGeometry(0.075, 0));
  const packetInstancedMesh = new THREE.InstancedMesh(packetGeo, limeAccentMat, packetCount);
  packetInstancedMesh.frustumCulled = false;
  root.add(packetInstancedMesh);

  const ringMesh = nodeGroups.get("erp-core")!.children.find(
    (c) => (c as THREE.Mesh).geometry?.type === "RingGeometry"
  ) as THREE.Mesh;

  return {
    root,
    nodeGroups,
    hitProxies,
    explodableLayers,
    rotorObjects,
    conduitCurves,
    packetInstancedMesh,
    packetCount,
    ringMesh,
    dispose: () => {
      geometriesToDispose.forEach((g) => g.dispose());
      materialsToDispose.forEach((m) => m.dispose());
    },
  };
}
