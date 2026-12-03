import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const TRACK_COLORS = [0xb7eb34, 0xff7a1a, 0xff5a4e, 0x6d28d9, 0xfacc15, 0xdb2777];

/**
 * Selective 3D Innovation Core assembly for the Hero section.
 * Falls back cleanly to a crisp static SVG emblem if WebGL is unavailable or reduced motion is preferred.
 */
export function HeroCanvas3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setFallbackMode(true);
      return;
    }

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallbackMode(true);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0.1, 6.2);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // Warm, vibrant lighting (no navy/cyan)
    const ambient = new THREE.AmbientLight(0xfffbf5, 1.3);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xff7a1a, 2.2);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xb7eb34, 1.6);
    rimLight.position.set(-5, -3, 3);
    scene.add(rimLight);

    const violetPoint = new THREE.PointLight(0x8b5cf6, 3.2, 12);
    violetPoint.position.set(0, 2.2, 2.5);
    scene.add(violetPoint);

    const coralPoint = new THREE.PointLight(0xff5a4e, 2.4, 10);
    coralPoint.position.set(2.4, -2, 2.2);
    scene.add(coralPoint);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Central Innovation Prism (Icosahedron core + crisp wireframe shell)
    const coreGeo = new THREE.IcosahedronGeometry(1.18, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x6d28d9,
      roughness: 0.25,
      metalness: 0.35,
      emissive: 0x2e1065,
      emissiveIntensity: 0.45,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    const wireGeo = new THREE.IcosahedronGeometry(1.32, 0);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xb7eb34,
      wireframe: true,
      transparent: true,
      opacity: 0.72,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    rootGroup.add(wireMesh);

    // Inner bright yellow spark octahedron
    const sparkGeo = new THREE.OctahedronGeometry(0.56, 0);
    const sparkMat = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      roughness: 0.2,
      metalness: 0.2,
      emissive: 0xff7a1a,
      emissiveIntensity: 0.35,
    });
    const sparkMesh = new THREE.Mesh(sparkGeo, sparkMat);
    rootGroup.add(sparkMesh);

    // 2. Three Challenge Stage Orbital Rings
    const ringConfigs = [
      { radius: 1.92, tube: 0.032, color: 0xff5a4e, rx: 1.15, ry: 0.35 },
      { radius: 2.24, tube: 0.026, color: 0xff7a1a, rx: -0.95, ry: 0.75 },
      { radius: 2.52, tube: 0.022, color: 0xdb2777, rx: 0.42, ry: -1.05 },
    ];

    const rings: THREE.Mesh[] = ringConfigs.map((cfg) => {
      const geo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 16, 96);
      const mat = new THREE.MeshStandardMaterial({
        color: cfg.color,
        roughness: 0.3,
        metalness: 0.4,
        emissive: cfg.color,
        emissiveIntensity: 0.2,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.set(cfg.rx, cfg.ry, 0);
      rootGroup.add(mesh);
      return mesh;
    });

    // 3. Six Orbiting Nodes representing the 6 Innovation Tracks
    const nodeGroup = new THREE.Group();
    rootGroup.add(nodeGroup);

    const nodeGeo = new THREE.DodecahedronGeometry(0.19, 0);
    const nodes = TRACK_COLORS.map((hex, index) => {
      const mat = new THREE.MeshStandardMaterial({
        color: hex,
        roughness: 0.25,
        metalness: 0.25,
        emissive: hex,
        emissiveIntensity: 0.18,
      });
      const mesh = new THREE.Mesh(nodeGeo, mat);
      const angle = (index / TRACK_COLORS.length) * Math.PI * 2;
      const radius = 2.15;
      mesh.position.set(
        Math.cos(angle) * radius,
        Math.sin(angle * 2) * 0.65,
        Math.sin(angle) * radius
      );
      nodeGroup.add(mesh);
      return { mesh, baseAngle: angle, radius };
    });

    // Pointer parallax
    const targetTilt = { x: 0, y: 0 };
    const onPointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = ((event.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
      targetTilt.y = nx * 0.35;
      targetTilt.x = ny * 0.25;
    };
    const onPointerLeave = () => {
      targetTilt.x = 0;
      targetTilt.y = 0;
    };

    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerleave', onPointerLeave);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const width = entry.contentRect.width;
        const height = Math.max(entry.contentRect.height, 1);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer?.setSize(width, height);
      }
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();

      coreMesh.rotation.y = t * 0.32;
      coreMesh.rotation.x = Math.sin(t * 0.45) * 0.18;

      wireMesh.rotation.y = -t * 0.22;
      wireMesh.rotation.z = t * 0.15;

      sparkMesh.rotation.y = t * 0.65;
      sparkMesh.rotation.x = t * 0.45;

      rings[0].rotation.z = t * 0.28;
      rings[1].rotation.z = -t * 0.22;
      rings[2].rotation.z = t * 0.18;

      nodes.forEach((node, idx) => {
        const a = node.baseAngle + t * 0.26;
        node.mesh.position.x = Math.cos(a) * node.radius;
        node.mesh.position.z = Math.sin(a) * node.radius;
        node.mesh.position.y = Math.sin(t * 1.1 + idx * 1.05) * 0.55;
        node.mesh.rotation.x = t * 0.6;
        node.mesh.rotation.y = t * 0.8;
      });

      rootGroup.rotation.x += (targetTilt.x - rootGroup.rotation.x) * 0.06;
      rootGroup.rotation.y += (targetTilt.y - rootGroup.rotation.y) * 0.06;
      rootGroup.position.y = Math.sin(t * 0.9) * 0.08;

      renderer?.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);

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

      renderer?.dispose();
      if (renderer?.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallbackMode) {
    return (
      <div className="flex h-full w-full items-center justify-center p-6">
        <svg
          viewBox="0 0 300 300"
          className="h-64 w-64 sm:h-72 sm:w-72"
          role="img"
          aria-label="IDEORA 2027 geometric innovation emblem"
        >
          <circle cx="150" cy="150" r="118" fill="none" stroke="#FF5A4E" strokeWidth="2.5" strokeDasharray="8 6" />
          <circle cx="150" cy="150" r="92" fill="none" stroke="#FF7A1A" strokeWidth="2" />
          <polygon points="150,48 238,99 238,201 150,252 62,201 62,99" fill="#6D28D9" stroke="#B7EB34" strokeWidth="3" />
          <polygon points="150,88 204,150 150,212 96,150" fill="#FACC15" stroke="#1B1325" strokeWidth="2.5" />
          <circle cx="150" cy="32" r="10" fill="#B7EB34" />
          <circle cx="252" cy="92" r="10" fill="#FF7A1A" />
          <circle cx="252" cy="208" r="10" fill="#FF5A4E" />
          <circle cx="150" cy="268" r="10" fill="#DB2777" />
          <circle cx="48" cy="208" r="10" fill="#FACC15" />
          <circle cx="48" cy="92" r="10" fill="#6D28D9" />
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="h-full w-full cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D IDEORA innovation prism with six orbiting track nodes"
    />
  );
}
