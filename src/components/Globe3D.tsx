import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { prefersReducedMotion } from '../lib/animations';

export function Globe3D({ className = '' }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let frameId = 0;
    let isDisposed = false;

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
      const width = container.clientWidth || 500;
      const height = container.clientHeight || 420;

      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);

      const canvas = renderer.domElement;
      canvas.style.display = 'block';
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      container.appendChild(canvas);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
      camera.position.set(0, 0.15, 5.4);

      const globeGroup = new THREE.Group();
      scene.add(globeGroup);

      // Dark obsidian inner core sphere
      const coreGeo = new THREE.SphereGeometry(1.62, 48, 48);
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0x070709,
        roughness: 0.75,
        metalness: 0.2,
      });
      const coreSphere = new THREE.Mesh(coreGeo, coreMat);
      globeGroup.add(coreSphere);

      // Subtle wireframe meridian grid
      const wireGeo = new THREE.SphereGeometry(1.635, 28, 20);
      const wireMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        wireframe: true,
        transparent: true,
        opacity: 0.08,
      });
      const wireMesh = new THREE.Mesh(wireGeo, wireMat);
      globeGroup.add(wireMesh);

      // Dotted Fibonacci sphere surface (1,400 precision points)
      const count = 1400;
      const positions = new Float32Array(count * 3);
      const phi = Math.PI * (3 - Math.sqrt(5));
      for (let i = 0; i < count; i++) {
        const y = 1 - (i / (count - 1)) * 2;
        const rAtY = Math.sqrt(1 - y * y);
        const theta = phi * i;
        const x = Math.cos(theta) * rAtY;
        const z = Math.sin(theta) * rAtY;
        // Skip polar regions slightly for cleaner continental-like gaps via deterministic sin wave
        const density = Math.sin(x * 4.5) * Math.cos(z * 4.5) + Math.sin(y * 3.2);
        const radius = density > -0.35 ? 1.65 : 0.01;
        positions[i * 3] = x * radius;
        positions[i * 3 + 1] = y * radius;
        positions[i * 3 + 2] = z * radius;
      }

      const pointsGeo = new THREE.BufferGeometry();
      pointsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const pointsMat = new THREE.PointsMaterial({
        color: 0xd4d4d8,
        size: 0.026,
        transparent: true,
        opacity: 0.78,
      });
      const points = new THREE.Points(pointsGeo, pointsMat);
      globeGroup.add(points);

      // Highlighted studio beacon pin (India / Global hub)
      const beaconGeo = new THREE.SphereGeometry(0.055, 16, 16);
      const beaconMat = new THREE.MeshBasicMaterial({ color: 0x818cf8 });
      const beacon = new THREE.Mesh(beaconGeo, beaconMat);
      beacon.position.set(0.82, 0.42, 1.38);
      globeGroup.add(beacon);

      // Atmospheric rim light
      const rim = new THREE.DirectionalLight(0xffffff, 1.4);
      rim.position.set(-4, 3, 2);
      scene.add(rim);
      const ambient = new THREE.AmbientLight(0x6366f1, 0.35);
      scene.add(ambient);

      const reduced = prefersReducedMotion();
      const clock = new THREE.Clock();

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
        if (!reduced) {
          globeGroup.rotation.y += delta * 0.22;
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
        window.removeEventListener('resize', onResize);
        canvas.removeEventListener('webglcontextlost', onContextLost);
        coreGeo.dispose();
        coreMat.dispose();
        wireGeo.dispose();
        wireMat.dispose();
        pointsGeo.dispose();
        pointsMat.dispose();
        beaconGeo.dispose();
        beaconMat.dispose();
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
        <div className="h-64 w-64 rounded-full border border-white/15 bg-[#0A0A0D]" />
      </div>
    );
  }

  return <div ref={containerRef} className={`h-full w-full ${className}`} aria-hidden="true" />;
}
