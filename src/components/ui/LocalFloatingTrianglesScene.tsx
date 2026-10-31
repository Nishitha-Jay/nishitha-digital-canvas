import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

interface LocalFloatingTrianglesSceneProps {
  scrollProgress: React.MutableRefObject<number>;
  mousePos: React.MutableRefObject<{ x: number; y: number }>;
  isDarkMode?: boolean;
}

/**
 * Creates a solid, fat 3D rounded triangle with crisp, sleek beveled edges.
 * Uses clean cubic-bezier corner rounding and tight chamfered bevels so the
 * edges look sleek and sharp (like luxury hardware) without looking like bulbous balls.
 */
function createSolidFatTriangleGeometry(
  size = 1.38,
  depth = 0.45,
  cornerRadius = 0.22,
  bevel = 0.05,
  curveSegments = 16,
  bevelSegments = 5
): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  const r = size;
  const pts: THREE.Vector2[] = [];

  for (let i = 0; i < 3; i++) {
    const a = (i * 2 * Math.PI) / 3 - Math.PI / 2;
    pts.push(new THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r));
  }

  const cr = cornerRadius;
  const starts: THREE.Vector2[] = [];
  const ends: THREE.Vector2[] = [];
  const cp1s: THREE.Vector2[] = [];
  const cp2s: THREE.Vector2[] = [];

  for (let i = 0; i < 3; i++) {
    const pPrev = pts[(i + 2) % 3];
    const pCurr = pts[i];
    const pNext = pts[(i + 1) % 3];

    const v1 = new THREE.Vector2().subVectors(pPrev, pCurr).normalize();
    const v2 = new THREE.Vector2().subVectors(pNext, pCurr).normalize();

    const start = new THREE.Vector2().addVectors(pCurr, v1.multiplyScalar(cr));
    const end   = new THREE.Vector2().addVectors(pCurr, v2.multiplyScalar(cr));

    starts.push(start);
    ends.push(end);
    cp1s.push(new THREE.Vector2().lerpVectors(start, pCurr, 0.55));
    cp2s.push(new THREE.Vector2().lerpVectors(end,   pCurr, 0.55));
  }

  // Draw smoothly around the 3 rounded corners
  shape.moveTo(starts[0].x, starts[0].y);
  shape.bezierCurveTo(cp1s[0].x, cp1s[0].y, cp2s[0].x, cp2s[0].y, ends[0].x, ends[0].y);

  shape.lineTo(starts[1].x, starts[1].y);
  shape.bezierCurveTo(cp1s[1].x, cp1s[1].y, cp2s[1].x, cp2s[1].y, ends[1].x, ends[1].y);

  shape.lineTo(starts[2].x, starts[2].y);
  shape.bezierCurveTo(cp1s[2].x, cp1s[2].y, cp2s[2].x, cp2s[2].y, ends[2].x, ends[2].y);

  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSegments,
    steps: 1,
    bevelSize: bevel,
    bevelThickness: bevel,
    curveSegments,
  });

  geo.center();
  geo.computeVertexNormals();

  return geo;
}

/**
 * Generates an Obsidian Chrome Matcap texture.
 * Features a deep graphite/charcoal core with an intense, razor-sharp luminous white rim highlight.
 */
function createObsidianChromeMatcapTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const cx = size * 0.44;
  const cy = size * 0.44;
  const grad = ctx.createRadialGradient(cx, cy, 2, cx, cy, size * 0.52);

  grad.addColorStop(0.0, '#383a42'); // Subtle upper-left sheen
  grad.addColorStop(0.2, '#202228');
  grad.addColorStop(0.5, '#101014'); // Deep obsidian charcoal body
  grad.addColorStop(0.7, '#24262e');
  grad.addColorStop(0.84, '#8a94a6'); // Silvery rim transition
  grad.addColorStop(0.93, '#ffffff'); // Razor-sharp pure white rim reflection
  grad.addColorStop(1.0, '#000000'); // Silhouette edge falloff

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Generates a Vibrant Brand Coral Matcap texture.
 * Features glowing fiery brand coral (#FF5031) with a bright peach-white specular rim glint.
 */
function createCoralMatcapTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const cx = size * 0.44;
  const cy = size * 0.44;
  const grad = ctx.createRadialGradient(cx, cy, 2, cx, cy, size * 0.52);

  grad.addColorStop(0.0, '#ff785a'); // Warm light sheen
  grad.addColorStop(0.25, '#ff5031'); // Exact brand primary coral
  grad.addColorStop(0.6, '#e03816'); // Rich fiery body
  grad.addColorStop(0.78, '#ff6a4d');
  grad.addColorStop(0.9, '#ffe4dc'); // Crisp bright rim highlight
  grad.addColorStop(0.97, '#ffffff'); // Pure white edge glint
  grad.addColorStop(1.0, '#000000'); // Edge falloff

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

interface InstanceData {
  basePos: THREE.Vector3;
  scale: THREE.Vector3;
  baseRot: THREE.Euler;
  rotSpeed: THREE.Vector3;
  floatSpeed: THREE.Vector3;
  floatAmp: THREE.Vector3;
  phase: number;
}

export default function LocalFloatingTrianglesScene({
  scrollProgress,
  mousePos,
}: LocalFloatingTrianglesSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const isMobile = window.innerWidth < 768;

    // ── 1. Scene, Camera, Renderer ──
    const scene = new THREE.Scene();
    scene.background = null;

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0, 18);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.0 : 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // ── 2. Matcaps & Materials (Exact Spline Replica) ──
    const chromeMatcap = createObsidianChromeMatcapTexture();
    const coralMatcap = createCoralMatcapTexture();

    const obsidianMaterial = new THREE.MeshMatcapMaterial({
      matcap: chromeMatcap,
    });

    const coralMaterial = new THREE.MeshMatcapMaterial({
      matcap: coralMatcap,
    });

    // ── 3. Solid Fat 3D Geometry & InstancedMeshes ──
    const geometry = createSolidFatTriangleGeometry();

    const totalCount = isMobile ? 30 : 58;
    const coralIndices = new Set<number>();
    for (let i = 0; i < totalCount; i++) {
      if (i % 3 === 0) coralIndices.add(i);
    }
    const coralCount = coralIndices.size;
    const chromeCount = totalCount - coralCount;

    const chromeMesh = new THREE.InstancedMesh(geometry, obsidianMaterial, chromeCount);
    const coralMesh = new THREE.InstancedMesh(geometry, coralMaterial, coralCount);
    chromeMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    coralMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    scene.add(chromeMesh);
    scene.add(coralMesh);

    // ── 4. Spatial Layout: Framing "BUILDING DIGITAL EXPERIENCES" ──
    const chromeData: InstanceData[] = [];
    const coralData: InstanceData[] = [];

    let seed = 123;
    const random = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };

    for (let i = 0; i < totalCount; i++) {
      const isCoral = coralIndices.has(i);

      const layer = random();
      let z = 0;
      let scaleVal = 1;

      if (layer < 0.20) {
        // Foreground edges: framing elements
        z = THREE.MathUtils.lerp(0.8, 3.0, random());
        scaleVal = THREE.MathUtils.lerp(1.5, 2.2, random());
      } else if (layer < 0.70) {
        // Midground framing
        z = THREE.MathUtils.lerp(-4.0, 0.5, random());
        scaleVal = THREE.MathUtils.lerp(0.95, 1.45, random());
      } else {
        // Background scatter
        z = THREE.MathUtils.lerp(-9.0, -4.5, random());
        scaleVal = THREE.MathUtils.lerp(0.5, 0.85, random());
      }

      let x = (random() - 0.5) * (isMobile ? 24 : 38);
      let y = (random() - 0.5) * (isMobile ? 16 : 20);

      // Keep center typography zone completely clean
      if (z > -4.5 && Math.abs(x) < 10.0 && Math.abs(y) < 4.4) {
        x = x > 0 ? x + 10.0 : x - 10.0;
        y = y > 0 ? y + 4.2 : y - 4.2;
      }

      const basePos = new THREE.Vector3(x, y, z);
      const scale = new THREE.Vector3(scaleVal, scaleVal, scaleVal);
      const baseRot = new THREE.Euler(
        random() * Math.PI * 2,
        random() * Math.PI * 2,
        random() * Math.PI * 2
      );
      const rotSpeed = new THREE.Vector3(
        (random() - 0.5) * 0.008,
        (random() - 0.5) * 0.012,
        (random() - 0.5) * 0.008
      );
      const floatSpeed = new THREE.Vector3(
        0.5 + random() * 0.6,
        0.6 + random() * 0.8,
        0.4 + random() * 0.5
      );
      const floatAmp = new THREE.Vector3(
        0.2 + random() * 0.4,
        0.3 + random() * 0.5,
        0.15 + random() * 0.3
      );
      const phase = random() * Math.PI * 2;

      const item: InstanceData = {
        basePos,
        scale,
        baseRot,
        rotSpeed,
        floatSpeed,
        floatAmp,
        phase,
      };

      if (isCoral) {
        coralData.push(item);
      } else {
        chromeData.push(item);
      }
    }

    // ── 5. Animation Loop ──
    let animationFrameId: number;
    let isVisible = true;
    let time = 0;
    const smoothMouse = { x: 0, y: 0 };
    const dummy = new THREE.Object3D();

    const updateInstances = (
      mesh: THREE.InstancedMesh,
      data: InstanceData[],
      t: number
    ) => {
      for (let i = 0; i < data.length; i++) {
        const item = data[i];

        // Smooth floating oscillation
        dummy.position.set(
          item.basePos.x + Math.sin(t * item.floatSpeed.x + item.phase) * item.floatAmp.x,
          item.basePos.y + Math.cos(t * item.floatSpeed.y + item.phase) * item.floatAmp.y,
          item.basePos.z + Math.sin(t * item.floatSpeed.z + item.phase * 1.3) * item.floatAmp.z
        );

        // Continuous tumbling rotation showing the sleek triangle faces & beveled rims
        dummy.rotation.set(
          item.baseRot.x + t * item.rotSpeed.x * 60,
          item.baseRot.y + t * item.rotSpeed.y * 60,
          item.baseRot.z + t * item.rotSpeed.z * 60
        );

        dummy.scale.copy(item.scale);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    };

    const animate = () => {
      if (!isVisible) return;

      time += 0.016;

      // Mouse Parallax Lerping
      const targetM = mousePos.current;
      smoothMouse.x += (targetM.x - smoothMouse.x) * 0.06;
      smoothMouse.y += (targetM.y - smoothMouse.y) * 0.06;

      // Scroll Entrance (Camera Dolly & Tilt)
      const progress = scrollProgress.current;
      const easedProgress = progress < 1 ? 1 - Math.pow(1 - progress, 3) : 1;
      const scrollZOffset = (1 - easedProgress) * 7.0;
      const scrollYOffset = (1 - easedProgress) * 2.5;
      const scrollTiltX = (1 - easedProgress) * -0.05;

      camera.position.x = smoothMouse.x * 2.2;
      camera.position.y = smoothMouse.y * 1.5 + scrollYOffset;
      camera.position.z = 18 + scrollZOffset;

      camera.rotation.x = scrollTiltX;
      camera.rotation.y = -smoothMouse.x * 0.035;
      camera.rotation.z = smoothMouse.x * 0.02;

      updateInstances(chromeMesh, chromeData, time);
      updateInstances(coralMesh, coralData, time);

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    // ── 6. IntersectionObserver for 0% CPU/GPU Sleep Mode ──
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          if (!isVisible) {
            isVisible = true;
            animationFrameId = requestAnimationFrame(animate);
          }
        } else {
          isVisible = false;
          cancelAnimationFrame(animationFrameId);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    animationFrameId = requestAnimationFrame(animate);

    // ── 7. Resize Handler ──
    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.0 : 1.5));
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      obsidianMaterial.dispose();
      coralMaterial.dispose();
      chromeMatcap.dispose();
      coralMatcap.dispose();
      renderer.dispose();
    };
  }, [scrollProgress, mousePos]);

  return (
    <div
      ref={mountRef}
      className="w-full h-full absolute inset-0 overflow-hidden pointer-events-none"
      style={{ width: '100%', height: '100%' }}
    />
  );
}
