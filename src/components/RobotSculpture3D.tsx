import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { prefersReducedMotion } from '../lib/animations';

export function RobotSculpture3D({ className = '' }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let frameId = 0;
    let isDisposed = false;
    let envRT: THREE.WebGLRenderTarget | null = null;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    try {
      const width = container.clientWidth || 640;
      const height = container.clientHeight || 520;

      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.2;
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);

      const canvas = renderer.domElement;
      canvas.style.display = 'block';
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      container.appendChild(canvas);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
      camera.position.set(0, 0.15, 6.4);

      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      envRT = pmremGenerator.fromScene(roomEnv, 0.04);
      scene.environment = envRT.texture;
      roomEnv.dispose();
      pmremGenerator.dispose();

      // Three-point studio lighting
      const hemi = new THREE.HemisphereLight(0xc7d2fe, 0x09090b, 0.85);
      scene.add(hemi);

      const keyLight = new THREE.DirectionalLight(0xffffff, 2.3);
      keyLight.position.set(4.5, 6, 5);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0x818cf8, 2.2);
      rimLight.position.set(-5, 2.5, -3.5);
      scene.add(rimLight);

      const fillLight = new THREE.DirectionalLight(0xa5b4fc, 0.75);
      fillLight.position.set(-4, -2, 4);
      scene.add(fillLight);

      // Materials (varying roughness & metalness across adjacent components)
      const titaniumMat = new THREE.MeshPhysicalMaterial({
        color: 0x20222a,
        metalness: 0.92,
        roughness: 0.22,
        anisotropy: 0.75,
        clearcoat: 0.35,
      });

      const matteChassisMat = new THREE.MeshPhysicalMaterial({
        color: 0x0f1015,
        metalness: 0.55,
        roughness: 0.52,
      });

      const brushedSilverMat = new THREE.MeshPhysicalMaterial({
        color: 0xa1a1aa,
        metalness: 0.95,
        roughness: 0.18,
      });

      const visorGlassMat = new THREE.MeshPhysicalMaterial({
        color: 0x08090d,
        metalness: 0.1,
        roughness: 0.06,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        transmission: isSoftwareGl ? 0 : 0.72,
        transparent: true,
        opacity: isSoftwareGl ? 0.78 : 1.0,
        ior: 1.58,
        thickness: 0.9,
      });

      const opticGlowMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0x818cf8,
        emissiveIntensity: 1.6,
        roughness: 0.15,
      });

      const cyanAccentMat = new THREE.MeshStandardMaterial({
        color: 0xc7d2fe,
        emissive: 0x6366f1,
        emissiveIntensity: 1.1,
        roughness: 0.25,
      });

      // Root Robot Assembly
      const robotRoot = new THREE.Group();
      scene.add(robotRoot);

      // 1. Torso / Shoulder Yoke Base
      const shoulderShape = new THREE.Shape();
      shoulderShape.moveTo(-1.35, -0.45);
      shoulderShape.lineTo(1.35, -0.45);
      shoulderShape.lineTo(1.05, 0.22);
      shoulderShape.lineTo(-1.05, 0.22);
      shoulderShape.closePath();

      const shoulderGeo = new THREE.ExtrudeGeometry(shoulderShape, {
        depth: 0.95,
        bevelEnabled: true,
        bevelThickness: 0.12,
        bevelSize: 0.1,
        bevelSegments: 3,
      });
      shoulderGeo.center();
      const shoulderMesh = new THREE.Mesh(shoulderGeo, matteChassisMat);
      shoulderMesh.position.set(0, -1.25, 0);
      robotRoot.add(shoulderMesh);

      // Torso chest core emblem plate
      const chestPlateGeo = new THREE.BoxGeometry(0.9, 0.34, 0.12);
      const chestPlate = new THREE.Mesh(chestPlateGeo, titaniumMat);
      chestPlate.position.set(0, -1.2, 0.56);
      robotRoot.add(chestPlate);

      const chestCoreGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.06, 24);
      const chestCore = new THREE.Mesh(chestCoreGeo, opticGlowMat);
      chestCore.rotation.x = Math.PI / 2;
      chestCore.position.set(0, -1.2, 0.62);
      robotRoot.add(chestCore);

      // 2. Articulated Neck Column (LatheGeometry)
      const neckPts = [
        new THREE.Vector2(0.42, -0.35),
        new THREE.Vector2(0.32, -0.18),
        new THREE.Vector2(0.36, 0),
        new THREE.Vector2(0.3, 0.18),
        new THREE.Vector2(0.4, 0.35),
      ];
      const neckGeo = new THREE.LatheGeometry(neckPts, 32);
      const neckMesh = new THREE.Mesh(neckGeo, brushedSilverMat);
      neckMesh.position.set(0, -0.62, 0);
      robotRoot.add(neckMesh);

      // Articulated Head Group (tracks pointer smoothly)
      const headGroup = new THREE.Group();
      headGroup.position.set(0, 0.25, 0);
      robotRoot.add(headGroup);

      // 3. Sculpted Head Chassis (rounded chamfered profile)
      const headShape = new THREE.Shape();
      const hw = 1.02;
      const hh = 0.72;
      const r = 0.28;
      headShape.moveTo(-hw + r, -hh);
      headShape.lineTo(hw - r, -hh);
      headShape.quadraticCurveTo(hw, -hh, hw, -hh + r);
      headShape.lineTo(hw, hh - r);
      headShape.quadraticCurveTo(hw, hh, hw - r, hh);
      headShape.lineTo(-hw + r, hh);
      headShape.quadraticCurveTo(-hw, hh, -hw, hh - r);
      headShape.lineTo(-hw, -hh + r);
      headShape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);

      const headGeo = new THREE.ExtrudeGeometry(headShape, {
        depth: 1.05,
        bevelEnabled: true,
        bevelThickness: 0.16,
        bevelSize: 0.14,
        bevelSegments: 4,
      });
      headGeo.center();
      const headShell = new THREE.Mesh(headGeo, titaniumMat);
      headGroup.add(headShell);

      // 4. Recessed Visor Frame
      const visorFrameGeo = new THREE.BoxGeometry(1.76, 0.84, 0.16);
      const visorFrame = new THREE.Mesh(visorFrameGeo, matteChassisMat);
      visorFrame.position.set(0, 0.02, 0.62);
      headGroup.add(visorFrame);

      // 5. Optical Glass Visor Shield
      const visorGlassGeo = new THREE.BoxGeometry(1.64, 0.72, 0.08);
      const visorGlass = new THREE.Mesh(visorGlassGeo, visorGlassMat);
      visorGlass.position.set(0, 0.02, 0.69);
      headGroup.add(visorGlass);

      // 6. Dual AI Optical Sensors (Eyes + Bezels)
      const eyeBezelGeo = new THREE.TorusGeometry(0.15, 0.025, 14, 32);
      const eyeLensGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.05, 24);

      [-0.42, 0.42].forEach((xPos) => {
        const bezel = new THREE.Mesh(eyeBezelGeo, brushedSilverMat);
        bezel.position.set(xPos, 0.04, 0.68);
        headGroup.add(bezel);

        const lens = new THREE.Mesh(eyeLensGeo, opticGlowMat);
        lens.rotation.x = Math.PI / 2;
        lens.position.set(xPos, 0.04, 0.67);
        headGroup.add(lens);
      });

      // Subtle digital telemetry bar below optics
      const voiceBarGeo = new THREE.BoxGeometry(0.36, 0.035, 0.03);
      const voiceBar = new THREE.Mesh(voiceBarGeo, cyanAccentMat);
      voiceBar.position.set(0, -0.2, 0.68);
      headGroup.add(voiceBar);

      // 7. Side Servo Ear Pods & Glowing Rings
      const podGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.24, 28);
      const podRingGeo = new THREE.TorusGeometry(0.22, 0.018, 12, 32);
      [-1.18, 1.18].forEach((xPos) => {
        const pod = new THREE.Mesh(podGeo, matteChassisMat);
        pod.rotation.z = Math.PI / 2;
        pod.position.set(xPos, 0.02, 0);
        headGroup.add(pod);

        const podRing = new THREE.Mesh(podRingGeo, cyanAccentMat);
        podRing.rotation.y = Math.PI / 2;
        podRing.position.set(xPos + (xPos > 0 ? 0.13 : -0.13), 0.02, 0);
        headGroup.add(podRing);
      });

      // 8. Twin Precision Telemetry Antennae
      const antStalkGeo = new THREE.CylinderGeometry(0.025, 0.045, 0.55, 16);
      const antTipGeo = new THREE.SphereGeometry(0.065, 16, 16);
      [-0.65, 0.65].forEach((xPos) => {
        const stalk = new THREE.Mesh(antStalkGeo, brushedSilverMat);
        stalk.position.set(xPos, 0.98, -0.1);
        stalk.rotation.z = xPos > 0 ? -0.12 : 0.12;
        headGroup.add(stalk);

        const tip = new THREE.Mesh(antTipGeo, opticGlowMat);
        tip.position.set(xPos + (xPos > 0 ? 0.035 : -0.035), 1.27, -0.1);
        headGroup.add(tip);
      });

      // 9. Orbiting Neural Telemetry Rings & Data Nodes
      const orbitGroup = new THREE.Group();
      orbitGroup.position.set(0, -0.1, 0);
      robotRoot.add(orbitGroup);

      const outerOrbitGeo = new THREE.TorusGeometry(2.15, 0.016, 12, 96);
      const outerOrbitMat = new THREE.MeshBasicMaterial({
        color: 0x818cf8,
        transparent: true,
        opacity: 0.45,
      });
      const outerOrbit = new THREE.Mesh(outerOrbitGeo, outerOrbitMat);
      outerOrbit.rotation.x = Math.PI * 0.38;
      outerOrbit.rotation.y = -Math.PI * 0.14;
      orbitGroup.add(outerOrbit);

      const innerOrbitGeo = new THREE.TorusGeometry(1.82, 0.02, 14, 80);
      const innerOrbit = new THREE.Mesh(innerOrbitGeo, brushedSilverMat);
      innerOrbit.rotation.x = -Math.PI * 0.32;
      innerOrbit.rotation.y = Math.PI * 0.22;
      orbitGroup.add(innerOrbit);

      // Orbiting code/data satellites
      const nodeGeo = new THREE.OctahedronGeometry(0.085, 0);
      const nodes: THREE.Mesh[] = [];
      for (let i = 0; i < 4; i++) {
        const node = new THREE.Mesh(nodeGeo, opticGlowMat);
        const angle = (i / 4) * Math.PI * 2;
        node.position.set(Math.cos(angle) * 2.15, 0, Math.sin(angle) * 2.15);
        outerOrbit.add(node);
        nodes.push(node);
      }

      if (!isSoftwareGl) {
        renderer.compile(scene, camera);
      }

      const pointer = { x: 0, y: 0 };
      const damped = { x: 0, y: 0 };
      const reduced = prefersReducedMotion();

      const onPointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      };
      window.addEventListener('pointermove', onPointerMove, { passive: true });

      const onResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || 1;
        const h = container.clientHeight || 1;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', onResize);

      const onContextLost = (e: Event) => {
        e.preventDefault();
        setWebglFailed(true);
      };
      canvas.addEventListener('webglcontextlost', onContextLost);

      const clock = new THREE.Clock();

      const afterDraw = (cb: () => void) => {
        if (!renderer || isDisposed) return;
        const gl = renderer.getContext() as WebGL2RenderingContext;
        if (!gl || typeof gl.fenceSync !== 'function') {
          frameId = window.setTimeout(cb, 80);
          return;
        }
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (isDisposed) return;
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      };

      const tick = () => {
        if (isDisposed || !renderer) return;
        const delta = Math.min(clock.getDelta(), 0.1);
        const elapsed = clock.getElapsedTime();

        if (!reduced) {
          damped.x = THREE.MathUtils.damp(damped.x, pointer.x, 4.5, delta);
          damped.y = THREE.MathUtils.damp(damped.y, pointer.y, 4.5, delta);

          // Head smoothly tracks cursor with organic idle hover
          headGroup.rotation.y = damped.x * 0.42 + Math.sin(elapsed * 0.7) * 0.08;
          headGroup.rotation.x = -damped.y * 0.26 + Math.cos(elapsed * 0.5) * 0.04;
          robotRoot.position.y = Math.sin(elapsed * 1.1) * 0.08;
          robotRoot.rotation.y = damped.x * 0.12;

          outerOrbit.rotation.z += delta * 0.35;
          innerOrbit.rotation.z -= delta * 0.25;
          nodes.forEach((n) => {
            n.rotation.y += delta * 1.4;
          });
        }

        renderer.render(scene, camera);

        if (reduced) return;
        if (isSoftwareGl) afterDraw(tick);
        else frameId = requestAnimationFrame(tick);
      };

      tick();

      return () => {
        isDisposed = true;
        cancelAnimationFrame(frameId);
        clearTimeout(frameId);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onResize);
        canvas.removeEventListener('webglcontextlost', onContextLost);

        shoulderGeo.dispose();
        chestPlateGeo.dispose();
        chestCoreGeo.dispose();
        neckGeo.dispose();
        headGeo.dispose();
        visorFrameGeo.dispose();
        visorGlassGeo.dispose();
        eyeBezelGeo.dispose();
        eyeLensGeo.dispose();
        voiceBarGeo.dispose();
        podGeo.dispose();
        podRingGeo.dispose();
        antStalkGeo.dispose();
        antTipGeo.dispose();
        outerOrbitGeo.dispose();
        innerOrbitGeo.dispose();
        nodeGeo.dispose();

        titaniumMat.dispose();
        matteChassisMat.dispose();
        brushedSilverMat.dispose();
        visorGlassMat.dispose();
        opticGlowMat.dispose();
        cyanAccentMat.dispose();
        outerOrbitMat.dispose();

        envRT?.dispose();
        renderer?.dispose();
        if (canvas.parentNode === container) {
          container.removeChild(canvas);
        }
      };
    } catch {
      setWebglFailed(true);
    }
  }, []);

  if (webglFailed) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <div className="h-56 w-56 rounded-3xl border border-white/15 bg-gradient-to-tr from-[#121218] to-[#1F2130]" />
      </div>
    );
  }

  return <div ref={containerRef} className={`h-full w-full ${className}`} aria-hidden="true" />;
}
