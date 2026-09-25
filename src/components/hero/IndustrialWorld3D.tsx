"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/**
 * Procedural Hazard Stripe Texture
 */
function createHazardTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#1E2530";
    ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = "#D98A3D";
    for (let i = -128; i < 256; i += 32) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + 32, 128);
      ctx.lineTo(i + 48, 128);
      ctx.lineTo(i + 16, 0);
      ctx.closePath();
      ctx.fill();
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

/**
 * Custom Shader for Viscous Flowing Golden Oil inside Transparent Pipes
 */
const OilFlowShader = {
  vertexShader: `
    varying vec2 vUv;
    varying vec3 vNormal;
    varying vec3 vViewPosition;

    void main() {
      vUv = uv;
      vNormal = normalize(normalMatrix * normal);
      vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
      vViewPosition = -mvPosition.xyz;
      gl_Position = projectionMatrix * mvPosition;
    }
  `,
  fragmentShader: `
    uniform float uTime;
    uniform vec3 uColorCore;
    uniform vec3 uColorBody;
    uniform vec3 uColorRim;
    uniform float uSpeed;

    varying vec2 vUv;
    varying vec3 vNormal;
    varying vec3 vViewPosition;

    void main() {
      vec3 normal = normalize(vNormal);
      vec3 viewDir = normalize(vViewPosition);

      // Continuous viscous oil flow along the pipe coordinate
      float flowCoord = vUv.x * 10.0 - uTime * uSpeed;
      
      // Viscous flow harmonics (laminar fluid velocity curves)
      float wave1 = sin(flowCoord) * 0.5 + 0.5;
      float wave2 = sin(flowCoord * 2.2 + vUv.y * 6.28) * 0.35;
      float flowIntensity = clamp(wave1 + wave2, 0.0, 1.0);

      // Micro striations for viscous oil appearance
      float striation = sin(vUv.y * 20.0 + flowCoord * 0.6) * 0.1;

      // Fresnel edge glow for liquid depth & refraction sheen
      float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.4);

      // Core liquid gradient
      vec3 liquid = mix(uColorBody, uColorCore, flowIntensity * 0.7 + striation);
      liquid = mix(liquid, uColorRim, fresnel * 0.9);

      // Internal luminous pulse
      float pulse = 0.96 + 0.08 * sin(uTime * 2.2);
      gl_FragColor = vec4(liquid * pulse, 0.98);
    }
  `,
};

export default function IndustrialWorld3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webGLSupported, setWebGLSupported] = useState(true);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. WebGL Support Verification
    try {
      const testCanvas = document.createElement("canvas");
      const gl =
        testCanvas.getContext("webgl") ||
        testCanvas.getContext("experimental-webgl");
      if (!gl) {
        setWebGLSupported(false);
        return;
      }
    } catch {
      setWebGLSupported(false);
      return;
    }

    // 2. Scene Setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#080A0E");
    // Restrained atmospheric exponential fog so geometry stays crisp and visible
    scene.fog = new THREE.FogExp2("#080A0E", 0.012);

    // 3. Recomposed Isometric Perspective Camera
    // Narrow FOV (28 deg) for orthographic-like telephoto isometric compression
    const aspect = container.clientWidth / container.clientHeight;
    const camera = new THREE.PerspectiveCamera(28, aspect, 0.1, 200);
    
    // Controlled isometric angle, framing campus perfectly to fill screen boundaries without huge gaps
    const baseCamPos = new THREE.Vector3(21, 23, 21);
    const camTarget = new THREE.Vector3(1.5, 0.8, -0.4);
    camera.position.copy(baseCamPos);
    camera.lookAt(camTarget);

    // 4. Renderer Setup
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
      alpha: false,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    container.appendChild(renderer.domElement);

    // 5. High-Contrast Architectural Lighting Setup (No Black-on-Black & No Neon Blue Cast)
    // Cool rich ambient light ensuring shadows reveal form rather than crushing to black
    const ambientLight = new THREE.AmbientLight(0x283242, 1.8);
    scene.add(ambientLight);

    // Warm Key Directional Sunlight / Main Industrial Floodlight
    const keyLight = new THREE.DirectionalLight(0xfff5e6, 2.8);
    keyLight.position.set(28, 42, 22);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 2048;
    keyLight.shadow.mapSize.height = 2048;
    keyLight.shadow.camera.near = 10;
    keyLight.shadow.camera.far = 95;
    keyLight.shadow.camera.left = -22;
    keyLight.shadow.camera.right = 22;
    keyLight.shadow.camera.top = 22;
    keyLight.shadow.camera.bottom = -22;
    keyLight.shadow.bias = -0.0004;
    scene.add(keyLight);

    // Titanium Sky Rim Light (Neutral architectural slate-blue fill to highlight silhouettes without turning blue)
    const rimLight = new THREE.DirectionalLight(0x8da0b8, 0.85);
    rimLight.position.set(-24, 24, -24);
    scene.add(rimLight);

    // Localized Warm Amber Point Lights for Active Industrial Work Centers
    const blendGlow = new THREE.PointLight(0xffa83b, 3.2, 18, 1.5);
    blendGlow.position.set(-1.5, 4.5, -6);
    scene.add(blendGlow);

    const tankGlow = new THREE.PointLight(0xd98a3d, 2.4, 20, 1.6);
    tankGlow.position.set(9, 4.2, -7);
    scene.add(tankGlow);

    const packagingGlow = new THREE.PointLight(0xffb84d, 2.8, 18, 1.5);
    packagingGlow.position.set(7, 3.8, 6);
    scene.add(packagingGlow);

    const labGlow = new THREE.PointLight(0x38bdf8, 1.6, 14, 1.8);
    labGlow.position.set(-10, 3.2, -6);
    scene.add(labGlow);

    // 6. Materials Palette (High Tonal Separation & Tactile Realism)
    const concreteMat = new THREE.MeshStandardMaterial({
      color: 0x222a36,
      roughness: 0.88,
      metalness: 0.12,
    });
    const curbMat = new THREE.MeshStandardMaterial({
      color: 0x364354,
      roughness: 0.70,
      metalness: 0.25,
    });
    const asphaltMat = new THREE.MeshStandardMaterial({
      color: 0x161c24,
      roughness: 0.82,
      metalness: 0.15,
    });
    const steelDarkMat = new THREE.MeshStandardMaterial({
      color: 0x242b36,
      roughness: 0.65,
      metalness: 0.45,
    });
    const steelMediumMat = new THREE.MeshStandardMaterial({
      color: 0x3a4657,
      roughness: 0.55,
      metalness: 0.52,
    });
    const steelBrightMat = new THREE.MeshStandardMaterial({
      color: 0x5a6c82,
      roughness: 0.38,
      metalness: 0.68,
    });
    const tankSilverMat = new THREE.MeshStandardMaterial({
      color: 0x52637a,
      roughness: 0.40,
      metalness: 0.65,
    });
    const goldMetalMat = new THREE.MeshStandardMaterial({
      color: 0xd98a3d,
      roughness: 0.32,
      metalness: 0.80,
    });
    const brassValveMat = new THREE.MeshStandardMaterial({
      color: 0xe5a158,
      roughness: 0.28,
      metalness: 0.85,
    });
    const glassPipeMat = new THREE.MeshPhysicalMaterial({
      color: 0xd6eeff,
      roughness: 0.05,
      transmission: 0.92,
      thickness: 0.22,
      transparent: true,
      opacity: 0.45,
      metalness: 0.08,
    });
    const hazardMat = new THREE.MeshStandardMaterial({
      map: createHazardTexture(),
      roughness: 0.70,
      metalness: 0.20,
    });

    // Custom Flowing Oil Uniforms
    const oilUniforms = {
      uTime: { value: 0 },
      uSpeed: { value: 2.4 },
      uColorCore: { value: new THREE.Color("#FFC857") },
      uColorBody: { value: new THREE.Color("#E07A10") },
      uColorRim: { value: new THREE.Color("#9A3412") },
    };

    const flowingOilMat = new THREE.ShaderMaterial({
      vertexShader: OilFlowShader.vertexShader,
      fragmentShader: OilFlowShader.fragmentShader,
      uniforms: oilUniforms,
      transparent: true,
      side: THREE.DoubleSide,
    });

    // Root Group
    const factoryGroup = new THREE.Group();
    scene.add(factoryGroup);

    // =========================================================================
    // 7. ENVIRONMENT CONSTRUCTION (INTENTIONALLY BOUNDED CAMPUS: 32 x 28)
    // =========================================================================

    // A. GROUND SLAB & REFINED PERIMETER CURB
    const campusWidth = 32;
    const campusDepth = 28;

    // Main Industrial Base Slab
    const groundGeo = new THREE.BoxGeometry(campusWidth, 0.8, campusDepth);
    const groundMesh = new THREE.Mesh(groundGeo, concreteMat);
    groundMesh.position.y = -0.4;
    groundMesh.receiveShadow = true;
    factoryGroup.add(groundMesh);

    // Perimeter Ledge / Foundation Curb (Defines clean campus boundary)
    const curbGeo = new THREE.BoxGeometry(campusWidth + 0.6, 0.4, campusDepth + 0.6);
    const curbMesh = new THREE.Mesh(curbGeo, curbMat);
    curbMesh.position.y = -0.6;
    curbMesh.receiveShadow = true;
    factoryGroup.add(curbMesh);

    // Internal Transit Road / Loading Corridor (L-shaped transit system)
    const roadNorthSouth = new THREE.Mesh(
      new THREE.PlaneGeometry(6.5, 23),
      asphaltMat
    );
    roadNorthSouth.rotation.x = -Math.PI / 2;
    roadNorthSouth.position.set(-4.5, 0.02, 0.5);
    roadNorthSouth.receiveShadow = true;
    factoryGroup.add(roadNorthSouth);

    const roadEastWest = new THREE.Mesh(
      new THREE.PlaneGeometry(16, 6.0),
      asphaltMat
    );
    roadEastWest.rotation.x = -Math.PI / 2;
    roadEastWest.position.set(3.5, 0.02, 6.5);
    roadEastWest.receiveShadow = true;
    factoryGroup.add(roadEastWest);

    // Road Markings (Crisp white dashed centerline and yellow safety edges)
    for (let i = -10; i <= 9; i += 3.5) {
      const lineMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(0.25, 1.8),
        new THREE.MeshBasicMaterial({ color: 0x94a3b8 })
      );
      lineMesh.rotation.x = -Math.PI / 2;
      lineMesh.position.set(-4.5, 0.03, i);
      factoryGroup.add(lineMesh);
    }

    // Pedestrian Walkway with Zebra Stripes connecting Lab to Blending
    for (let z = -4; z <= -1; z += 0.8) {
      const stripe = new THREE.Mesh(
        new THREE.PlaneGeometry(3.5, 0.4),
        new THREE.MeshBasicMaterial({ color: 0xcfd8e3 })
      );
      stripe.rotation.x = -Math.PI / 2;
      stripe.position.set(-4.5, 0.03, z);
      factoryGroup.add(stripe);
    }

    // B. CLUSTER 1: BASE OIL STORAGE TANK FARM (BACK-RIGHT, X: 4 to 13, Z: -12 to -3)
    const tankGroup = new THREE.Group();
    tankGroup.position.set(8.5, 0, -7.5);

    // Secondary Containment Bund Wall around Tank Farm
    const bundGeo = new THREE.BoxGeometry(11.5, 0.35, 9.5);
    const bundMesh = new THREE.Mesh(bundGeo, curbMat);
    bundMesh.position.set(0, 0.18, 0);
    bundMesh.receiveShadow = true;
    tankGroup.add(bundMesh);

    const makeStorageTank = (
      radius: number,
      height: number,
      x: number,
      z: number
    ) => {
      const g = new THREE.Group();
      g.position.set(x, 0.35, z);

      // Tank Body
      const bodyGeo = new THREE.CylinderGeometry(radius, radius, height, 32);
      const body = new THREE.Mesh(bodyGeo, tankSilverMat);
      body.position.y = height / 2;
      body.castShadow = true;
      body.receiveShadow = true;
      g.add(body);

      // Domed Top
      const domeGeo = new THREE.SphereGeometry(
        radius,
        32,
        16,
        0,
        Math.PI * 2,
        0,
        Math.PI / 2
      );
      const dome = new THREE.Mesh(domeGeo, steelBrightMat);
      dome.position.y = height;
      dome.scale.y = 0.32;
      dome.castShadow = true;
      g.add(dome);

      // Circumference Stiffener Rings
      for (let r = 1.0; r < height; r += height / 3.2) {
        const ringGeo = new THREE.TorusGeometry(radius + 0.05, 0.05, 8, 32);
        const ring = new THREE.Mesh(ringGeo, steelBrightMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.y = r;
        g.add(ring);
      }

      // External Vertical Level Sight Gauge (Luminous amber indicator)
      const gaugeGeo = new THREE.BoxGeometry(0.1, height * 0.72, 0.1);
      const gaugeMat = new THREE.MeshBasicMaterial({ color: 0xffaa33 });
      const gauge = new THREE.Mesh(gaugeGeo, gaugeMat);
      gauge.position.set(radius + 0.08, height * 0.45, 0);
      g.add(gauge);

      // Catwalk Railing on Top
      const railGeo = new THREE.TorusGeometry(radius * 0.85, 0.04, 6, 24);
      const rail = new THREE.Mesh(railGeo, goldMetalMat);
      rail.rotation.x = Math.PI / 2;
      rail.position.y = height + 0.55;
      g.add(rail);

      return g;
    };

    tankGroup.add(makeStorageTank(2.5, 6.8, 2.2, 0.5));
    tankGroup.add(makeStorageTank(2.1, 5.8, -2.5, -1.5));
    tankGroup.add(makeStorageTank(1.7, 4.8, 0.5, 3.0));

    // Two Slim Additive Intermediate Tanks
    const makeAdditiveTank = (x: number, z: number) => {
      const g = new THREE.Group();
      g.position.set(x, 0.35, z);
      const body = new THREE.Mesh(
        new THREE.CylinderGeometry(0.85, 0.85, 3.8, 20),
        steelBrightMat
      );
      body.position.y = 1.9;
      body.castShadow = true;
      g.add(body);
      const cap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.9, 0.9, 0.15, 20),
        goldMetalMat
      );
      cap.position.y = 3.85;
      g.add(cap);
      return g;
    };

    tankGroup.add(makeAdditiveTank(-3.8, 1.8));
    tankGroup.add(makeAdditiveTank(-3.8, 3.4));

    // Centrifugal Pump Manifold Station at Tank Base
    const pumpSkid = new THREE.Group();
    pumpSkid.position.set(-1.5, 0.35, -3.2);
    for (let p = 0; p < 2; p++) {
      const pMesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.8, 0.6, 1.2),
        steelDarkMat
      );
      pMesh.position.set(p * 1.5, 0.3, 0);
      pumpSkid.add(pMesh);
      const motor = new THREE.Mesh(
        new THREE.CylinderGeometry(0.25, 0.25, 0.7, 16),
        steelBrightMat
      );
      motor.rotation.x = Math.PI / 2;
      motor.position.set(p * 1.5, 0.45, 0.2);
      pumpSkid.add(motor);
      // Small Brass Pressure Gauge
      const dial = new THREE.Mesh(
        new THREE.CylinderGeometry(0.12, 0.12, 0.06, 12),
        brassValveMat
      );
      dial.position.set(p * 1.5, 0.75, -0.2);
      pumpSkid.add(dial);
    }
    tankGroup.add(pumpSkid);

    factoryGroup.add(tankGroup);

    // C. CLUSTER 2: AUTOMATED BLENDING & SYNTHESIS FACILITY (CENTER-BACK, X: -2 to 3, Z: -10 to -3)
    const blendFacility = new THREE.Group();
    blendFacility.position.set(0.5, 0, -7.5);

    // Stainless Steel Elevated Skid Deck
    const blendSlabGeo = new THREE.BoxGeometry(8.5, 0.35, 7.5);
    const blendSlab = new THREE.Mesh(blendSlabGeo, steelDarkMat);
    blendSlab.position.y = 0.18;
    blendSlab.receiveShadow = true;
    blendFacility.add(blendSlab);

    // Catwalk Access Platform with Safety Handrail
    const blendCatwalk = new THREE.Mesh(
      new THREE.BoxGeometry(8.2, 0.12, 1.4),
      steelMediumMat
    );
    blendCatwalk.position.set(0, 3.2, 2.2);
    blendFacility.add(blendCatwalk);

    const catwalkRail = new THREE.Mesh(
      new THREE.BoxGeometry(8.2, 0.7, 0.05),
      goldMetalMat
    );
    catwalkRail.position.set(0, 3.6, 2.85);
    blendFacility.add(catwalkRail);

    // Vertical Blending Kettles with Agitator Motors
    const agitators: THREE.Group[] = [];

    const makeBlendingKettle = (x: number, z: number, r: number, h: number) => {
      const g = new THREE.Group();
      g.position.set(x, 0.35, z);

      // Stainless Steel Vessel
      const kettleGeo = new THREE.CylinderGeometry(r, r, h, 28);
      const kettle = new THREE.Mesh(kettleGeo, steelBrightMat);
      kettle.position.y = h / 2;
      kettle.castShadow = true;
      kettle.receiveShadow = true;
      g.add(kettle);

      // Flanged Top Cover with Brass Bolts
      const flanged = new THREE.Mesh(
        new THREE.CylinderGeometry(r * 1.05, r * 1.05, 0.15, 28),
        goldMetalMat
      );
      flanged.position.y = h;
      g.add(flanged);

      // High-Torque Agitator Motor on Top
      const motorBase = new THREE.Mesh(
        new THREE.CylinderGeometry(0.4, 0.5, 0.5, 16),
        steelDarkMat
      );
      motorBase.position.y = h + 0.25;
      g.add(motorBase);

      const motorBody = new THREE.Mesh(
        new THREE.BoxGeometry(0.6, 0.7, 0.6),
        steelMediumMat
      );
      motorBody.position.y = h + 0.7;
      g.add(motorBody);

      // Rotating Agitator Shaft & Impeller Indicator
      const impellerGroup = new THREE.Group();
      impellerGroup.position.y = h + 1.15;
      const blade = new THREE.Mesh(
        new THREE.BoxGeometry(0.7, 0.06, 0.14),
        goldMetalMat
      );
      impellerGroup.add(blade);
      g.add(impellerGroup);
      agitators.push(impellerGroup);

      // Borosilicate Inspection Sight-Glass Band (Glowing amber lubricant visible)
      const sightGlass = new THREE.Mesh(
        new THREE.CylinderGeometry(r + 0.02, r + 0.02, 0.45, 28),
        flowingOilMat
      );
      sightGlass.position.y = h * 0.52;
      g.add(sightGlass);

      return g;
    };

    blendFacility.add(makeBlendingKettle(-2.4, -0.8, 1.5, 4.4));
    blendFacility.add(makeBlendingKettle(1.8, -1.0, 1.4, 4.0));
    factoryGroup.add(blendFacility);

    // Overhead Structural Pipe Gantry Over Blending Unit
    const gantry = new THREE.Mesh(
      new THREE.BoxGeometry(9.0, 0.25, 0.25),
      steelMediumMat
    );
    gantry.position.set(0.5, 5.2, -7.5);
    factoryGroup.add(gantry);

    const pillarLeft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 5.2, 12),
      steelMediumMat
    );
    pillarLeft.position.set(-3.8, 2.6, -7.5);
    factoryGroup.add(pillarLeft);

    const pillarRight = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 5.2, 12),
      steelMediumMat
    );
    pillarRight.position.set(4.8, 2.6, -7.5);
    factoryGroup.add(pillarRight);

    // C2. IN-LINE DUAL FILTER BANK / HEAT EXCHANGER (Between Blending and Packaging)
    const filterBank = new THREE.Group();
    filterBank.position.set(4.2, 0, -2.5);
    for (let f = 0; f < 2; f++) {
      const filterCyl = new THREE.Mesh(
        new THREE.CylinderGeometry(0.4, 0.4, 2.6, 16),
        steelBrightMat
      );
      filterCyl.position.set(f * 1.0, 1.3, 0);
      filterCyl.castShadow = true;
      filterBank.add(filterCyl);
      // Small Brass Valve Wheel
      const valve = new THREE.Mesh(
        new THREE.TorusGeometry(0.16, 0.03, 6, 12),
        brassValveMat
      );
      valve.rotation.x = Math.PI / 2;
      valve.position.set(f * 1.0, 2.4, 0.3);
      filterBank.add(valve);
    }
    factoryGroup.add(filterBank);

    // D. CLUSTER 3: CONTINUOUS GOLDEN LUBRICANT PIPELINE NETWORK (SIGNATURE ARTERY)
    // Connects: Storage Tanks -> Blending Facility -> Filters -> Packaging & Drum Filling!
    const pipeNetwork = new THREE.Group();

    const createOilConduit = (
      curvePoints: THREE.Vector3[],
      outerRadius: number = 0.24,
      innerRadius: number = 0.17
    ) => {
      const g = new THREE.Group();
      const curve = new THREE.CatmullRomCurve3(curvePoints);

      // Flowing amber fluid core
      const coreGeo = new THREE.TubeGeometry(curve, 64, innerRadius, 16, false);
      const coreMesh = new THREE.Mesh(coreGeo, flowingOilMat);
      g.add(coreMesh);

      // Transparent protective borosilicate glass sleeve
      const sleeveGeo = new THREE.TubeGeometry(curve, 64, outerRadius, 16, false);
      const sleeveMesh = new THREE.Mesh(sleeveGeo, glassPipeMat);
      g.add(sleeveMesh);

      // Metallic mounting flanges and brackets along pipe
      const numFlanges = Math.floor(curve.getLength() / 2.6);
      for (let i = 1; i <= numFlanges; i++) {
        const t = i / (numFlanges + 1);
        const pt = curve.getPoint(t);
        const tangent = curve.getTangent(t);
        const flange = new THREE.Mesh(
          new THREE.CylinderGeometry(outerRadius * 1.4, outerRadius * 1.4, 0.08, 16),
          brassValveMat
        );
        flange.position.copy(pt);
        flange.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tangent);
        g.add(flange);
      }

      return g;
    };

    // Primary Artery 1: Storage Tank Farm -> Blending Facility Gantry
    pipeNetwork.add(
      createOilConduit([
        new THREE.Vector3(7.2, 4.4, -8.2),
        new THREE.Vector3(4.5, 4.8, -8.0),
        new THREE.Vector3(2.5, 4.8, -7.5),
        new THREE.Vector3(-0.6, 4.8, -7.5),
        new THREE.Vector3(-0.6, 3.6, -7.0),
      ])
    );

    // Primary Artery 2: Blending Facility -> Filter Bank -> Packaging Canopy
    pipeNetwork.add(
      createOilConduit([
        new THREE.Vector3(0.5, 3.0, -6.0),
        new THREE.Vector3(1.8, 3.8, -4.0),
        new THREE.Vector3(4.2, 3.8, -1.8),
        new THREE.Vector3(5.5, 3.8, 2.5),
        new THREE.Vector3(6.5, 2.6, 5.5),
      ])
    );

    // Primary Artery 3: Elevated Bridge Support Cross-Link
    pipeNetwork.add(
      createOilConduit([
        new THREE.Vector3(9.5, 3.2, -4.5),
        new THREE.Vector3(7.0, 3.8, -4.5),
        new THREE.Vector3(4.2, 3.8, -4.5),
      ])
    );

    factoryGroup.add(pipeNetwork);

    // E. CLUSTER 4: PACKAGING & DRUM FILLING BAY (FRONT-RIGHT, X: 4 to 12, Z: 3 to 10)
    const packagingGroup = new THREE.Group();
    packagingGroup.position.set(7.5, 0, 6.5);

    // Raised Loading Dock Platform
    const dockGeo = new THREE.BoxGeometry(9.0, 0.45, 7.5);
    const dockMesh = new THREE.Mesh(dockGeo, concreteMat);
    dockMesh.position.y = 0.22;
    dockMesh.receiveShadow = true;
    packagingGroup.add(dockMesh);

    // Hazard Safety Striping on Dock Front Face
    const hazardEdge = new THREE.Mesh(
      new THREE.PlaneGeometry(9.0, 0.44),
      hazardMat
    );
    hazardEdge.position.set(0, 0.22, 3.76);
    packagingGroup.add(hazardEdge);

    // Packaging Canopy: Open Industrial Structural Steel Truss Framework
    // (Allows full visibility of internal automated conveyor, filling nozzles, and Kenzoil drums)
    const canopyFrame = new THREE.Group();
    canopyFrame.position.y = 4.1;

    // Perimeter Box Girders
    const perimeterBeams: { size: [number, number, number]; pos: [number, number, number] }[] = [
      { size: [8.5, 0.22, 0.2], pos: [0, 0, -3.1] },
      { size: [8.5, 0.22, 0.2], pos: [0, 0, 3.1] },
      { size: [0.2, 0.22, 6.4], pos: [-4.15, 0, 0] },
      { size: [0.2, 0.22, 6.4], pos: [4.15, 0, 0] },
    ];
    perimeterBeams.forEach((b) => {
      const bm = new THREE.Mesh(new THREE.BoxGeometry(...b.size), steelMediumMat);
      bm.position.set(...b.pos);
      canopyFrame.add(bm);
    });

    // Transverse Open Lattice Rafters (spaced apart so interior is unobstructed)
    for (let rx = -2.6; rx <= 2.6; rx += 2.6) {
      const rafter = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 0.2, 6.2),
        steelBrightMat
      );
      rafter.position.set(rx, 0, 0);
      canopyFrame.add(rafter);
    }

    // Slender Longitudinal Purlins
    for (let rz = -2.0; rz <= 2.0; rz += 1.33) {
      const purlin = new THREE.Mesh(
        new THREE.BoxGeometry(8.3, 0.08, 0.1),
        steelDarkMat
      );
      purlin.position.set(0, 0.12, rz);
      canopyFrame.add(purlin);
    }

    // Protective Corrugated Brow on Back 25% only (leaves front 75% completely open to camera)
    const browMesh = new THREE.Mesh(
      new THREE.BoxGeometry(8.4, 0.08, 1.6),
      steelDarkMat
    );
    browMesh.position.set(0, 0.16, -2.3);
    canopyFrame.add(browMesh);

    packagingGroup.add(canopyFrame);

    // 4 Canopy Corner Steel Columns
    const canopyCols = [
      [-3.8, -2.8],
      [3.8, -2.8],
      [-3.8, 2.8],
      [3.8, 2.8],
    ];
    canopyCols.forEach(([cx, cz]) => {
      const col = new THREE.Mesh(
        new THREE.CylinderGeometry(0.12, 0.12, 4.2, 12),
        steelMediumMat
      );
      col.position.set(cx, 2.1, cz);
      packagingGroup.add(col);
    });

    // Roller Conveyor Line with Automated Filling Nozzle Arm
    const conveyorBed = new THREE.Mesh(
      new THREE.BoxGeometry(1.8, 0.35, 6.0),
      steelDarkMat
    );
    conveyorBed.position.set(-1.2, 0.6, 0);
    packagingGroup.add(conveyorBed);

    // Automated Overhead Filling Nozzle Arm
    const nozzleArm = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 1.2, 12),
      goldMetalMat
    );
    nozzleArm.position.set(-1.2, 2.6, 0.5);
    packagingGroup.add(nozzleArm);

    // Moving Kenzoil Drums on Conveyor
    const movingDrums: THREE.Mesh[] = [];
    const drumGeo = new THREE.CylinderGeometry(0.42, 0.42, 1.0, 20);

    const makeKenzoilDrum = () => {
      const drumMat = new THREE.MeshStandardMaterial({
        color: 0x222a36,
        roughness: 0.35,
        metalness: 0.82,
      });
      const d = new THREE.Mesh(drumGeo, drumMat);
      d.castShadow = true;

      // Golden Kenzoil Rim Rings
      const ringTop = new THREE.Mesh(
        new THREE.TorusGeometry(0.43, 0.025, 8, 20),
        goldMetalMat
      );
      ringTop.rotation.x = Math.PI / 2;
      ringTop.position.y = 0.48;
      d.add(ringTop);

      const ringMid = new THREE.Mesh(
        new THREE.TorusGeometry(0.43, 0.025, 8, 20),
        goldMetalMat
      );
      ringMid.rotation.x = Math.PI / 2;
      ringMid.position.y = 0;
      d.add(ringMid);

      return d;
    };

    for (let i = 0; i < 4; i++) {
      const drum = makeKenzoilDrum();
      drum.position.set(-1.2, 1.28, -2.2 + i * 1.4);
      packagingGroup.add(drum);
      movingDrums.push(drum);
    }

    // Static Stacks of Palletized Drums waiting for pickup on Dock
    const makePalletStack = (px: number, pz: number) => {
      const palletGroup = new THREE.Group();
      palletGroup.position.set(px, 0.45, pz);

      // Wooden Pallet Base
      const woodMat = new THREE.MeshStandardMaterial({
        color: 0x6e573e,
        roughness: 0.85,
        metalness: 0.05,
      });
      const pallet = new THREE.Mesh(
        new THREE.BoxGeometry(1.8, 0.16, 1.8),
        woodMat
      );
      pallet.position.y = 0.08;
      palletGroup.add(pallet);

      const offsets = [
        [-0.45, -0.45],
        [0.45, -0.45],
        [-0.45, 0.45],
        [0.45, 0.45],
      ];
      offsets.forEach(([dx, dz]) => {
        const drum = makeKenzoilDrum();
        drum.scale.set(0.9, 0.9, 0.9);
        drum.position.set(dx, 0.65, dz);
        palletGroup.add(drum);
      });

      return palletGroup;
    };

    packagingGroup.add(makePalletStack(2.2, -1.2));
    packagingGroup.add(makePalletStack(2.2, 1.5));
    factoryGroup.add(packagingGroup);

    // F. THE NARRATIVE MOVING CART (EMPTY -> ARRIVES -> LOADS DRUMS -> DEPARTS -> RESETS)
    const cartGroup = new THREE.Group();
    cartGroup.position.set(-4.5, 0.02, -8);

    // Cart Chassis (Signature Kenzoil Amber & Steel)
    const cartChassis = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 0.45, 2.6),
      goldMetalMat
    );
    cartChassis.position.y = 0.42;
    cartChassis.castShadow = true;
    cartGroup.add(cartChassis);

    // Front Steering Cab / Console
    const cab = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 0.6, 0.7),
      steelDarkMat
    );
    cab.position.set(0, 0.85, 0.85);
    cartGroup.add(cab);

    // Amber Safety Flasher on Cab
    const cartBeacon = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 0.14, 12),
      new THREE.MeshBasicMaterial({ color: 0xffaa00 })
    );
    cartBeacon.position.set(0, 1.25, 0.85);
    cartGroup.add(cartBeacon);

    // Low Flatbed Deck (where oil containers are loaded)
    const flatbedDeck = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 0.08, 1.6),
      steelBrightMat
    );
    flatbedDeck.position.set(0, 0.68, -0.4);
    cartGroup.add(flatbedDeck);

    // Pallet with Finished Kenzoil Lubricant Drums on Cart (Toggled during loading loop)
    const cartLoadedPallet = new THREE.Group();
    cartLoadedPallet.position.set(0, 0.72, -0.4);

    const palletWood = new THREE.Mesh(
      new THREE.BoxGeometry(1.3, 0.1, 1.4),
      new THREE.MeshStandardMaterial({ color: 0x6e573e, roughness: 0.85 })
    );
    palletWood.position.y = 0.05;
    cartLoadedPallet.add(palletWood);

    const drumOffsets = [
      [-0.32, -0.32],
      [0.32, -0.32],
      [-0.32, 0.32],
      [0.32, 0.32],
    ];
    drumOffsets.forEach(([dx, dz]) => {
      const d = makeKenzoilDrum();
      d.scale.set(0.68, 0.68, 0.68);
      d.position.set(dx, 0.45, dz);
      cartLoadedPallet.add(d);
    });

    cartLoadedPallet.visible = false; // Starts empty
    cartGroup.add(cartLoadedPallet);

    // 4 Rubber Tires
    const wheelGeo = new THREE.CylinderGeometry(0.26, 0.26, 0.2, 16);
    const wheelMat = new THREE.MeshStandardMaterial({
      color: 0x12161f,
      roughness: 0.9,
    });
    const wheels: THREE.Mesh[] = [];
    const wheelPositions = [
      [-0.78, 0.26, 0.7],
      [0.78, 0.26, 0.7],
      [-0.78, 0.26, -0.7],
      [0.78, 0.26, -0.7],
    ];
    wheelPositions.forEach(([wx, wy, wz]) => {
      const w = new THREE.Mesh(wheelGeo, wheelMat);
      w.rotation.z = Math.PI / 2;
      w.position.set(wx, wy, wz);
      cartGroup.add(w);
      wheels.push(w);
    });

    factoryGroup.add(cartGroup);

    // G. CLUSTER 5: WAREHOUSE & MATERIAL STAGING (FRONT-LEFT, X: -13 to -5, Z: 2 to 12)
    const warehouseGroup = new THREE.Group();
    warehouseGroup.position.set(-9.5, 0, 6.5);

    // Main Warehouse Building
    const warehouseGeo = new THREE.BoxGeometry(6.5, 4.6, 8.5);
    const warehouseMesh = new THREE.Mesh(warehouseGeo, steelDarkMat);
    warehouseMesh.position.y = 2.3;
    warehouseMesh.castShadow = true;
    warehouseMesh.receiveShadow = true;
    warehouseGroup.add(warehouseMesh);

    // Industrial Rolled Sectional Door
    const rollDoor = new THREE.Mesh(
      new THREE.PlaneGeometry(3.6, 3.2),
      steelBrightMat
    );
    rollDoor.position.set(3.26, 1.6, 0);
    rollDoor.rotation.y = Math.PI / 2;
    warehouseGroup.add(rollDoor);

    // Loading Awning with Amber Edge
    const awning = new THREE.Mesh(
      new THREE.BoxGeometry(1.6, 0.12, 4.2),
      goldMetalMat
    );
    awning.position.set(3.8, 3.4, 0);
    warehouseGroup.add(awning);

    // External Storage Rack with Drum Pallets
    const rackFrame = new THREE.Mesh(
      new THREE.BoxGeometry(0.8, 3.2, 3.6),
      steelMediumMat
    );
    rackFrame.position.set(-3.6, 1.6, 0);
    warehouseGroup.add(rackFrame);

    // Utility Substation / Transformer Unit
    const transformer = new THREE.Group();
    transformer.position.set(-3.6, 0, -3.2);
    const transBody = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 1.8, 1.4),
      steelMediumMat
    );
    transBody.position.y = 0.9;
    transformer.add(transBody);
    for (let c = 0; c < 3; c++) {
      const insulator = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.12, 0.4, 10),
        goldMetalMat
      );
      insulator.position.set(-0.35 + c * 0.35, 1.95, 0);
      transformer.add(insulator);
    }
    warehouseGroup.add(transformer);

    factoryGroup.add(warehouseGroup);

    // H. CLUSTER 6: QUALITY CONTROL LAB & MAINTENANCE (BACK-LEFT, X: -13 to -6, Z: -12 to -3)
    const labBuilding = new THREE.Group();
    labBuilding.position.set(-10.0, 0, -7.5);

    // Modern Lab Shell
    const labGeo = new THREE.BoxGeometry(6.5, 4.8, 7.5);
    const labMesh = new THREE.Mesh(labGeo, steelDarkMat);
    labMesh.position.y = 2.4;
    labMesh.castShadow = true;
    labMesh.receiveShadow = true;
    labBuilding.add(labMesh);

    // Tinted Ribbon Windows with warm interior light
    const windowGeo = new THREE.BoxGeometry(6.55, 0.95, 5.0);
    const windowMat = new THREE.MeshStandardMaterial({
      color: 0x1a2e45,
      roughness: 0.1,
      metalness: 0.85,
      emissive: 0x163454,
      emissiveIntensity: 0.5,
    });
    const windowMesh = new THREE.Mesh(windowGeo, windowMat);
    windowMesh.position.set(0, 2.9, 0);
    labBuilding.add(windowMesh);

    // Gold Roof Fascia Accent
    const roofTrim = new THREE.Mesh(
      new THREE.BoxGeometry(6.7, 0.22, 7.7),
      goldMetalMat
    );
    roofTrim.position.y = 4.85;
    labBuilding.add(roofTrim);

    // Roof-Mounted Industrial Ventilation Exhaust Fans
    const fans: THREE.Group[] = [];
    const makeRoofFan = (fx: number, fz: number) => {
      const fg = new THREE.Group();
      fg.position.set(fx, 4.95, fz);

      const shroud = new THREE.Mesh(
        new THREE.CylinderGeometry(0.65, 0.75, 0.45, 20),
        steelBrightMat
      );
      shroud.position.y = 0.22;
      fg.add(shroud);

      const rotor = new THREE.Group();
      rotor.position.y = 0.32;
      for (let b = 0; b < 4; b++) {
        const bMesh = new THREE.Mesh(
          new THREE.BoxGeometry(0.55, 0.03, 0.16),
          goldMetalMat
        );
        bMesh.rotation.y = (b * Math.PI) / 2;
        rotor.add(bMesh);
      }
      fg.add(rotor);
      fans.push(rotor);

      return fg;
    };

    labBuilding.add(makeRoofFan(-1.5, -1.5));
    labBuilding.add(makeRoofFan(1.5, 1.2));
    factoryGroup.add(labBuilding);

    // I. SUBTLE COOLING TOWER STEAM / HEAT HAZE WISPS
    const steamDiscs: { mesh: THREE.Mesh; speed: number; initialY: number; maxY: number }[] = [];
    for (let s = 0; s < 4; s++) {
      const discMat = new THREE.MeshBasicMaterial({
        color: 0x94a3b8,
        transparent: true,
        opacity: 0.12,
        side: THREE.DoubleSide,
      });
      const disc = new THREE.Mesh(
        new THREE.RingGeometry(0.15, 0.75 + s * 0.12, 16),
        discMat
      );
      disc.rotation.x = -Math.PI / 2;
      disc.position.set(-1.0 + (s % 2) * 0.3, 5.2 + s * 0.5, -7.0 + Math.floor(s / 2) * 0.3);
      factoryGroup.add(disc);
      steamDiscs.push({
        mesh: disc,
        speed: 0.012 + s * 0.003,
        initialY: 5.2,
        maxY: 7.8,
      });
    }

    // J. OPERATIONAL TELEMETRY LED NODES
    const indicatorMatGreen = new THREE.MeshBasicMaterial({ color: 0x22c55e });
    const indicatorMatAmber = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
    const ledGeo = new THREE.SphereGeometry(0.08, 12, 12);

    const leds: { mesh: THREE.Mesh; type: "pulse" | "blink"; phase: number }[] = [];
    const ledPositions = [
      new THREE.Vector3(0.5, 5.4, -7.5),
      new THREE.Vector3(8.5, 7.8, -7.5),
      new THREE.Vector3(7.5, 4.3, 6.5),
      new THREE.Vector3(-10.0, 5.0, -7.5),
      new THREE.Vector3(4.2, 2.8, -2.5),
    ];

    ledPositions.forEach((pos, idx) => {
      const led = new THREE.Mesh(
        ledGeo,
        idx % 2 === 0 ? indicatorMatGreen : indicatorMatAmber
      );
      led.position.copy(pos);
      factoryGroup.add(led);
      leds.push({
        mesh: led,
        type: idx % 2 === 0 ? "pulse" : "blink",
        phase: idx * 1.2,
      });
    });

    // 8. INTERACTIVE MOUSE PARALLAX & CAMERA RESPONSIVENESS
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
      targetMouseX = x;
      targetMouseY = y;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // Handle Resize & Responsive Camera Framing
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;

      if (w < 768) {
        // Mobile: Focused framing on central blending & flowing oil pipeline
        baseCamPos.set(27, 30, 27);
        camTarget.set(1.5, 1.2, 0);
      } else if (w < 1024) {
        // Tablet: Balanced framing
        baseCamPos.set(24, 26, 24);
        camTarget.set(1.2, 1.0, -0.2);
      } else {
        // Desktop: Full campus framing fitted directly to screen boundaries without empty gaps
        baseCamPos.set(21, 23, 21);
        camTarget.set(1.5, 0.8, -0.4);
      }
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    // 9. ANIMATION LOOP
    const startTime = performance.now();
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = (performance.now() - startTime) * 0.001;

      // Smooth mouse interpolation (Damping factor 0.04)
      mouseX += (targetMouseX - mouseX) * 0.04;
      mouseY += (targetMouseY - mouseY) * 0.04;

      // Subtle organic breathing drift (slow, imperceptible, continuous life)
      const breathX = Math.sin(elapsedTime * 0.16) * 0.35;
      const breathY = Math.cos(elapsedTime * 0.12) * 0.25;
      const breathZ = Math.cos(elapsedTime * 0.16) * 0.35;

      // Camera parallax: gentle tilt without breaking isometric stability
      camera.position.x = baseCamPos.x + mouseX * 2.0 + breathX;
      camera.position.y = baseCamPos.y + mouseY * 1.2 + breathY;
      camera.position.z = baseCamPos.z + mouseX * 1.6 + breathZ;
      camera.lookAt(camTarget.x + mouseX * 0.4, camTarget.y, camTarget.z);

      // Update Oil Flow Shader Time Uniform
      oilUniforms.uTime.value = elapsedTime;

      // Animate Agitator Motors
      agitators.forEach((ag, idx) => {
        ag.rotation.y += 0.042 * (idx % 2 === 0 ? 1 : -1);
      });

      // Animate Ventilation Fans
      fans.forEach((fan, idx) => {
        fan.rotation.y += 0.075 * (idx === 0 ? 1.2 : 0.85);
      });

      // Animate Moving Drums on Conveyor
      movingDrums.forEach((drum) => {
        drum.position.z += 0.016;
        if (drum.position.z > 2.8) {
          drum.position.z = -2.6;
        }
      });

      // =======================================================================
      // CART NARRATIVE LOOP (EMPTY -> ARRIVES AT DOCK -> LOADS -> DEPARTS -> RESETS)
      // Loop duration: 18 seconds
      // =======================================================================
      const LOOP_TIME = 18.0;
      const cycleProgress = (elapsedTime % LOOP_TIME) / LOOP_TIME; // 0 to 1

      if (cycleProgress < 0.38) {
        // PHASE 1: Empty cart travels along road toward packaging dock
        const p = cycleProgress / 0.38;
        cartGroup.position.set(-4.5, 0.02, -8.0 + p * 14.5); // z: -8 to 6.5
        cartGroup.rotation.y = 0; // Facing south
        cartLoadedPallet.visible = false; // EMPTY
        wheels.forEach((w) => (w.rotation.x += 0.08));
      } else if (cycleProgress < 0.50) {
        // PHASE 2: Cart reaches Loading Dock, pauses and loads finished oil containers!
        cartGroup.position.set(-4.5 + (cycleProgress - 0.38) * 4.0, 0.02, 6.5);
        cartGroup.rotation.y = Math.PI / 2; // Turned toward dock
        cartLoadedPallet.visible = true; // LOADED WITH CONTAINERS!
        // Slight suspension settle bounce when containers land on deck
        const settle = Math.sin((cycleProgress - 0.38) * 50) * 0.03;
        cartChassis.position.y = 0.42 - Math.max(0, settle);
      } else if (cycleProgress < 0.88) {
        // PHASE 3: Loaded Cart departs and travels back along corridor with containers
        const p = (cycleProgress - 0.50) / 0.38;
        cartGroup.position.set(-4.5, 0.02, 6.5 - p * 14.5); // z: 6.5 to -8
        cartGroup.rotation.y = Math.PI; // Facing north
        cartLoadedPallet.visible = true; // FULL WITH FINISHED LUBRICANT!
        cartChassis.position.y = 0.42;
        wheels.forEach((w) => (w.rotation.x -= 0.08));
      } else {
        // PHASE 4: Reaches dispatch area, unloads, resets for next cycle
        cartGroup.position.set(-4.5, 0.02, -8.0);
        cartGroup.rotation.y = 0;
        cartLoadedPallet.visible = false; // UNLOADED
      }

      // Rotating safety beacon on cart cab
      cartBeacon.rotation.y += 0.12;

      // Animate Steam Wisps
      steamDiscs.forEach((sd) => {
        sd.mesh.position.y += sd.speed;
        const progress = (sd.mesh.position.y - sd.initialY) / (sd.maxY - sd.initialY);
        (sd.mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(
          0,
          0.14 * (1.0 - progress)
        );
        sd.mesh.scale.set(1 + progress * 0.45, 1 + progress * 0.45, 1);
        if (sd.mesh.position.y > sd.maxY) {
          sd.mesh.position.y = sd.initialY;
        }
      });

      // Animate LED Status Pulsing
      leds.forEach((led) => {
        if (led.type === "pulse") {
          const s = 0.85 + 0.25 * Math.sin(elapsedTime * 2.8 + led.phase);
          led.mesh.scale.set(s, s, s);
        } else {
          const on = Math.sin(elapsedTime * 3.5 + led.phase) > 0;
          led.mesh.visible = on;
        }
      });

      renderer.render(scene, camera);
    };

    animate();

    // 10. Clean Cleanup on Unmount
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });

      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (!webGLSupported) {
    return (
      <div className="absolute inset-0 bg-[#080A0E] flex items-center justify-center pointer-events-none">
        <div className="w-full h-full opacity-35 bg-[radial-gradient(ellipse_at_center,_rgba(217,138,61,0.18)_0%,_transparent_70%)]" />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 w-full h-full overflow-hidden pointer-events-auto"
      style={{ touchAction: "none" }}
    />
  );
}
