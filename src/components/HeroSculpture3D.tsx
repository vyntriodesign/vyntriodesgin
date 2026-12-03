import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { prefersReducedMotion } from '../lib/animations';

interface HeroSculpture3DProps {
  variant?: 'hero' | 'card';
  className?: string;
}

export function HeroSculpture3D({ variant = 'hero', className = '' }: HeroSculpture3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let frameId = 0;
    let isDisposed = false;
    let pmremGenerator: THREE.PMREMGenerator | null = null;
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
      const width = container.clientWidth || 600;
      const height = container.clientHeight || 600;

      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      renderer.shadowMap.enabled = !isSoftwareGl;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;

      const canvas = renderer.domElement;
      canvas.style.display = 'block';
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      container.appendChild(canvas);

      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x090909, 0.045);

      const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
      camera.position.set(0, 0.25, variant === 'hero' ? 7.2 : 6.2);

      // Studio environment reflections
      pmremGenerator = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      envRT = pmremGenerator.fromScene(roomEnv, 0.04);
      scene.environment = envRT.texture;
      roomEnv.dispose();
      pmremGenerator.dispose();
      pmremGenerator = null;

      // Three-point lighting rig
      const hemi = new THREE.HemisphereLight(0xcbd5e1, 0x151515, 0.7);
      scene.add(hemi);

      const keyLight = new THREE.DirectionalLight(0xfff6e8, 2.2);
      keyLight.position.set(5, 6, 5);
      keyLight.castShadow = !isSoftwareGl;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0xc8ff00, 1.35);
      rimLight.position.set(-5, -2, -4);
      scene.add(rimLight);

      const fillLight = new THREE.DirectionalLight(0x94a3b8, 0.8);
      fillLight.position.set(-4, 3, 4);
      scene.add(fillLight);

      // Materials
      const titaniumMat = new THREE.MeshPhysicalMaterial({
        color: 0x242629,
        metalness: 0.94,
        roughness: 0.22,
        anisotropy: 0.8,
        clearcoat: 0.35,
        clearcoatRoughness: 0.25,
      });

      const darkAnodizedMat = new THREE.MeshPhysicalMaterial({
        color: 0x111214,
        metalness: 0.86,
        roughness: 0.38,
      });

      const obsidianGlassMat = new THREE.MeshPhysicalMaterial({
        color: 0x0b0c0e,
        metalness: 0.15,
        roughness: 0.08,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        transmission: isSoftwareGl ? 0 : 0.75,
        transparent: true,
        opacity: isSoftwareGl ? 0.65 : 1.0,
        ior: 1.65,
        thickness: 1.4,
      });

      const accentMat = new THREE.MeshStandardMaterial({
        color: 0xc8ff00,
        emissive: 0xc8ff00,
        emissiveIntensity: 0.55,
        metalness: 0.4,
        roughness: 0.3,
      });

      // Composite multi-part procedural sculpture group
      const sculpture = new THREE.Group();
      scene.add(sculpture);

      // 1. Extruded beveled obsidian prism core
      const prismShape = new THREE.Shape();
      const sides = 6;
      const radius = 0.92;
      for (let i = 0; i < sides; i++) {
        const angle = (i / sides) * Math.PI * 2;
        const px = Math.cos(angle) * radius;
        const py = Math.sin(angle) * radius;
        if (i === 0) prismShape.moveTo(px, py);
        else prismShape.lineTo(px, py);
      }
      prismShape.closePath();

      const coreGeo = new THREE.ExtrudeGeometry(prismShape, {
        depth: 1.35,
        bevelEnabled: true,
        bevelThickness: 0.14,
        bevelSize: 0.12,
        bevelSegments: 3,
      });
      coreGeo.center();
      const coreMesh = new THREE.Mesh(coreGeo, obsidianGlassMat);
      coreMesh.rotation.x = Math.PI * 0.18;
      sculpture.add(coreMesh);

      // 2. Inner precision titanium hub collar (LatheGeometry)
      const collarPts = [
        new THREE.Vector2(0.55, -0.35),
        new THREE.Vector2(0.78, -0.28),
        new THREE.Vector2(0.84, 0),
        new THREE.Vector2(0.78, 0.28),
        new THREE.Vector2(0.55, 0.35),
      ];
      const collarGeo = new THREE.LatheGeometry(collarPts, 48);
      const collarMesh = new THREE.Mesh(collarGeo, darkAnodizedMat);
      sculpture.add(collarMesh);

      // 3. Outer titanium orbital gimbal ring
      const outerRingGeo = new THREE.TorusGeometry(2.05, 0.065, 24, 96);
      const outerRing = new THREE.Mesh(outerRingGeo, titaniumMat);
      outerRing.rotation.x = Math.PI * 0.34;
      outerRing.rotation.y = Math.PI * 0.12;
      sculpture.add(outerRing);

      // 4. Secondary counter-rotating ring
      const midRingGeo = new THREE.TorusGeometry(1.56, 0.045, 20, 80);
      const midRing = new THREE.Mesh(midRingGeo, darkAnodizedMat);
      midRing.rotation.x = -Math.PI * 0.28;
      midRing.rotation.z = Math.PI * 0.2;
      sculpture.add(midRing);

      // 5. Hairline electric-lime accent filament ring
      const accentRingGeo = new THREE.TorusGeometry(1.78, 0.014, 12, 96);
      const accentRing = new THREE.Mesh(accentRingGeo, accentMat);
      accentRing.rotation.y = Math.PI * 0.42;
      sculpture.add(accentRing);

      // 6. Three precision architectural fin blades around the equator
      const finGeo = new THREE.BoxGeometry(0.12, 1.45, 0.34);
      const finsGroup = new THREE.Group();
      for (let i = 0; i < 3; i++) {
        const angle = (i / 3) * Math.PI * 2;
        const fin = new THREE.Mesh(finGeo, titaniumMat);
        fin.position.set(Math.cos(angle) * 1.28, 0, Math.sin(angle) * 1.28);
        fin.lookAt(0, 0, 0);
        finsGroup.add(fin);
      }
      sculpture.add(finsGroup);

      // 7. Grounding horizon ring on floor plane
      const baseRingGeo = new THREE.RingGeometry(2.2, 2.23, 80);
      const baseRingMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        opacity: 0.12,
        transparent: true,
        side: THREE.DoubleSide,
      });
      const baseRing = new THREE.Mesh(baseRingGeo, baseRingMat);
      baseRing.rotation.x = -Math.PI / 2;
      baseRing.position.y = -2.15;
      scene.add(baseRing);

      if (!isSoftwareGl) {
        renderer.compile(scene, camera);
      }

      // Pointer & scroll damping targets
      const targetPointer = { x: 0, y: 0 };
      const currentPointer = { x: 0, y: 0 };
      const reduced = prefersReducedMotion();

      const onPointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        targetPointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        targetPointer.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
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
          currentPointer.x = THREE.MathUtils.damp(currentPointer.x, targetPointer.x, 4.5, delta);
          currentPointer.y = THREE.MathUtils.damp(currentPointer.y, targetPointer.y, 4.5, delta);

          sculpture.rotation.y = elapsed * 0.18 + currentPointer.x * 0.45;
          sculpture.rotation.x = Math.sin(elapsed * 0.35) * 0.08 + currentPointer.y * 0.25;

          outerRing.rotation.z += delta * 0.22;
          midRing.rotation.y -= delta * 0.32;
          accentRing.rotation.x += delta * 0.42;
          finsGroup.rotation.y -= delta * 0.14;
          coreMesh.rotation.y -= delta * 0.12;
        }

        renderer.render(scene, camera);

        if (reduced) return;
        if (isSoftwareGl) {
          afterDraw(tick);
        } else {
          frameId = requestAnimationFrame(tick);
        }
      };

      tick();

      return () => {
        isDisposed = true;
        cancelAnimationFrame(frameId);
        clearTimeout(frameId);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onResize);
        canvas.removeEventListener('webglcontextlost', onContextLost);

        coreGeo.dispose();
        collarGeo.dispose();
        outerRingGeo.dispose();
        midRingGeo.dispose();
        accentRingGeo.dispose();
        finGeo.dispose();
        baseRingGeo.dispose();
        titaniumMat.dispose();
        darkAnodizedMat.dispose();
        obsidianGlassMat.dispose();
        accentMat.dispose();
        baseRingMat.dispose();
        envRT?.dispose();
        renderer?.dispose();
        if (canvas.parentNode === container) {
          container.removeChild(canvas);
        }
      };
    } catch {
      setWebglFailed(true);
    }
  }, [variant]);

  if (webglFailed) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-[#090909] ${className}`}
      >
        <div className="h-64 w-64 rounded-full border border-white/15 bg-gradient-to-tr from-[#151515] to-[#262626]" />
        <div className="absolute h-44 w-44 rotate-45 border border-[#C8FF00]/40" />
      </div>
    );
  }

  return <div ref={containerRef} className={`h-full w-full ${className}`} aria-hidden="true" />;
}
