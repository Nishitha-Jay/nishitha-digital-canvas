import React, { useRef, useEffect } from 'react';
import Spline from '@splinetool/react-spline';
import * as THREE from 'three';

interface FloatingTrianglesSceneProps {
  scrollProgress: React.MutableRefObject<number>;
  mousePos: React.MutableRefObject<{ x: number; y: number }>;
  isDarkMode: boolean;
}

export default function FloatingTrianglesScene({
  scrollProgress,
  mousePos,
  isDarkMode,
}: FloatingTrianglesSceneProps) {
  const splineAppRef = useRef<any>(null);
  const isRecoloredRef = useRef(false);

  // Function called when Spline scene loads
  const handleLoad = (splineApp: any) => {
    splineAppRef.current = splineApp;
    (window as any).__splineApp = splineApp;

    if (splineApp) {
      // 1. Optimize WebGL Renderer Pixel Ratio to prevent GPU lag
      const isMobile = window.innerWidth < 768;
      const targetPixelRatio = isMobile ? 1.0 : Math.min(window.devicePixelRatio, 1.25);
      if (splineApp.renderer) {
        splineApp.renderer.setPixelRatio(targetPixelRatio);

        // Disable shadows on mobile to drastically reduce shadow map rendering passes
        if (splineApp.renderer.shadowMap) {
          if (isMobile) {
            splineApp.renderer.shadowMap.enabled = false;
          } else {
            splineApp.renderer.shadowMap.enabled = true;
          }
        }
      }

      // 2. Locate bundled THREE inside splineApp recursively
      let bundledTHREE: any = null;
      try {
        const findThree = (obj: any, visited = new Set()): any => {
          if (!obj || typeof obj !== 'object' || visited.has(obj)) return null;
          visited.add(obj);
          if (obj.MeshPhysicalMaterial && obj.Color) {
            return obj;
          }
          const keys = Object.keys(obj);
          for (let i = 0; i < keys.length; i++) {
            const key = keys[i];
            try {
              const val = obj[key];
              if (val && typeof val === 'object') {
                const found = findThree(val, visited);
                if (found) return found;
              }
            } catch (e) {}
          }
          return null;
        };
        bundledTHREE = findThree(splineApp);
        console.log("Found bundledTHREE via search:", !!bundledTHREE);
      } catch (err) {
        console.warn("Error searching for bundledTHREE:", err);
      }

      if (!bundledTHREE) {
        try {
          if ((window as any).THREE) {
            bundledTHREE = (window as any).THREE;
            console.log("Found bundledTHREE on window.THREE");
          }
        } catch (e) {}
      }

      const threeScene = splineApp._scene;
      console.log("handleLoad: threeScene is", !!threeScene);
      if (threeScene) {
        const dump: any = { meshes: [], materials: [] };
        threeScene.traverse((obj: any) => {
          if (obj.isMesh) {
            const mat = Array.isArray(obj.material) ? obj.material[0] : obj.material;
            dump.meshes.push({
              name: obj.name,
              geometryType: obj.geometry?.type,
              attributes: Object.keys(obj.geometry?.attributes || {}),
              vertCount: obj.geometry?.attributes?.position?.count,
              indexCount: obj.geometry?.index?.count,
              scale: { x: obj.scale.x, y: obj.scale.y, z: obj.scale.z },
              matName: mat?.name,
              matType: mat?.type,
              matcap: mat?.matcap?.image?.src || mat?.matcap?.name || !!mat?.matcap,
              matProps: {
                roughness: mat?.roughness,
                metalness: mat?.metalness,
                color: mat?.color?.getHexString?.(),
                map: !!mat?.map,
              }
            });
          }
        });
        (window as any).__splineDump = dump;
        console.log("=== SPLINE FULL DUMP ===", JSON.stringify(dump));
        
        try {
          const debugDiv = document.createElement('div');
          debugDiv.id = 'spline-debug-geo';
          debugDiv.style.display = 'none';
          threeScene.traverse((obj: any) => {
            if (obj.isMesh && obj.geometry && !debugDiv.textContent) {
              const geo = obj.geometry;
              const mat = Array.isArray(obj.material) ? obj.material[0] : obj.material;
              if (geo.boundingBox === null) geo.computeBoundingBox();
              
              // Also check if matcap canvas can be extracted as data URL
              let matcapDataUrl = null;
              if (mat?.matcap?.image) {
                try {
                  const canvas = document.createElement('canvas');
                  canvas.width = mat.matcap.image.width || 256;
                  canvas.height = mat.matcap.image.height || 256;
                  const ctx = canvas.getContext('2d');
                  if (ctx) {
                    ctx.drawImage(mat.matcap.image, 0, 0);
                    matcapDataUrl = canvas.toDataURL('image/png').substring(0, 100) + '...';
                  }
                } catch (e) {}
              }

              debugDiv.textContent = JSON.stringify({
                name: obj.name,
                geoType: geo.type,
                vertCount: geo.attributes?.position?.count,
                indexCount: geo.index?.count,
                scale: { x: obj.scale.x, y: obj.scale.y, z: obj.scale.z },
                bbox: geo.boundingBox,
                posSample: Array.from(geo.attributes?.position?.array?.slice(0, 36) || []),
                indexSample: Array.from(geo.index?.array?.slice(0, 36) || []),
                matName: mat?.name,
                matType: mat?.type,
                hasMatcap: !!mat?.matcap,
                matcapImageSrc: mat?.matcap?.image?.src?.substring(0, 100),
                matcapDataUrlPreview: matcapDataUrl,
                matProps: {
                  color: mat?.color?.getHexString?.(),
                  roughness: mat?.roughness,
                  metalness: mat?.metalness,
                }
              });
            }
          });
          document.body.appendChild(debugDiv);
          console.log("Appended spline-debug-geo to body");
        } catch (e) {
          console.error("Failed to append debug div:", e);
        }
        const coralColor = '#FF5031'; // Brand primary coral color
        let matcapMeshCount = 0;
        let totalMeshCount = 0;

        // Reduce mesh density to speed up rendering
        // Mobile: Hide 60% of shapes, Desktop: Hide 35% of shapes
        const hideRatio = isMobile ? 0.6 : 0.35;

        threeScene.traverse((obj: any) => {
          if (obj.isMesh) {
            totalMeshCount++;

            // Skip template meshes to avoid disrupting Spline's cloner setup
            if (obj.name === 'Pyramid' || obj.name.includes('Pyramid')) {
              return;
            }

            const mat = Array.isArray(obj.material) ? obj.material[0] : obj.material;
            if (mat && (mat.name === 'Change Matcap' || mat.name.includes('Matcap') || mat.name.includes('Change'))) {
              matcapMeshCount++;

              // A. Density reduction optimization: deterministically hide a portion of cloned meshes
              const shouldHide = (matcapMeshCount % 100) < (hideRatio * 100);
              if (shouldHide) {
                obj.visible = false;
                obj.castShadow = false;
                obj.receiveShadow = false;
                return;
              }

              // Ensure visible meshes are configured
              obj.visible = true;

              // Extra performance optimization: disable shadows for visible meshes on mobile
              if (isMobile) {
                obj.castShadow = false;
                obj.receiveShadow = false;
              }

              // B. Color Assignment: Recolor every 3rd remaining visible pyramid to brand coral
              if (matcapMeshCount % 3 === 0) {
                try {
                  // Clone the material using Object.create on its prototype to bypass the constructor
                  // which crashes due to Spline's internal dependency checks.
                  const coralMat = Object.create(Object.getPrototypeOf(mat));

                  // Copy all properties by descriptor to avoid triggering getter/setter accessors during clone
                  Reflect.ownKeys(mat).forEach(k => {
                    if (k === 'uuid' || k === 'id') return;
                    try {
                      const desc = Object.getOwnPropertyDescriptor(mat, k);
                      if (desc) {
                        Object.defineProperty(coralMat, k, desc);
                      }
                    } catch (e) {}
                  });

                  // Assign unique ID and UUID
                  coralMat.id = mat.id + 10000 + matcapMeshCount;
                  coralMat.uuid = THREE.MathUtils.generateUUID();

                  // Define a custom clone method on the material to prevent Spline's cloner from crashing
                  coralMat.clone = function() {
                    return this;
                  };

                  // Assign the material using defineProperty to bypass Spline's read-only getter
                  Object.defineProperty(obj, 'material', {
                    value: coralMat,
                    writable: true,
                    enumerable: true,
                    configurable: true,
                  });
                } catch (err) {
                  console.warn(`Failed to create/assign material for Mesh #${totalMeshCount}:`, err);
                }
              }
            }
          }
        });
        console.log(`Traversal complete. Total meshes: ${totalMeshCount}, Matcap meshes: ${matcapMeshCount}`);
      }
    }
  };

  useEffect(() => {
    let animationFrameId: number;
    let time = 0;

    // Camera base coordinates from Spline scene
    const baseCameraPos = { x: 591.5, y: -163.5, z: 85.5 };
    const baseCameraRot = { x: 0, y: Math.PI / 2, z: 0 };

    const animate = () => {
      time += 0.016;
      const progress = scrollProgress.current;
      const mouse = mousePos.current;

      // Smooth cubic easing for scroll transition
      const easedProgress = progress < 1 ? 1 - Math.pow(1 - progress, 3) : 1;

      if (splineAppRef.current) {
        const camera = splineAppRef.current.findObjectByName('Camera');
        if (camera) {
          // ── 1. Mouse Parallax (shifting camera Z/Y perpendicular to viewing direction) ──
          const parallaxZ = -mouse.x * 40; // horizontal movement shifts along Z
          const parallaxY = mouse.y * 30;  // vertical movement shifts along Y

          // ── 2. Scroll Entrance (Dolly and Slide) ──
          // When scroll starts (progress 0), camera is pushed back and tilted
          const scrollOffsetX = (1 - easedProgress) * 150; // dolly camera along X
          const scrollOffsetY = (1 - easedProgress) * 40;  // camera height offset

          // Apply position updates
          camera.position.x = baseCameraPos.x + scrollOffsetX;
          camera.position.y = baseCameraPos.y + scrollOffsetY + parallaxY;
          camera.position.z = baseCameraPos.z + parallaxZ;

          // ── 3. Scroll Tilt and Mouse Sway ──
          const scrollTiltX = (1 - easedProgress) * -0.08;
          const scrollTiltZ = (1 - easedProgress) * 0.12;
          const mouseSwayY = mouse.x * 0.02;

          camera.rotation.x = baseCameraRot.x + scrollTiltX;
          camera.rotation.y = baseCameraRot.y;
          camera.rotation.z = baseCameraRot.z + scrollTiltZ + mouseSwayY;
        }
      }

      // ── 4. Lazy Recoloring (runs once after shader uniforms compile) ──
      if (splineAppRef.current && !isRecoloredRef.current) {
        const threeScene = splineAppRef.current._scene;
        if (threeScene) {
          let foundNodeUColor = false;
          threeScene.traverse((obj: any) => {
            if (obj.isMesh && obj.visible) {
              const mat = Array.isArray(obj.material) ? obj.material[0] : obj.material;
              if (mat && mat.id > 10000 && mat.fragmentShader) {
                if (!mat.fragmentShader.includes('vec3(1.0, 0.314, 0.192)')) {
                  const origShader = mat.fragmentShader;
                  const index = origShader.lastIndexOf('}');
                  if (index !== -1) {
                    const patch = `\n  gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.0, 0.314, 0.192), 0.7);\n`;
                    mat.fragmentShader = origShader.substring(0, index) + patch + origShader.substring(index);
                    mat.needsUpdate = true;
                    foundNodeUColor = true;
                  }
                }
              }
            }
          });
          
          if (foundNodeUColor) {
            isRecoloredRef.current = true;
            console.log("Patched fragment shaders of cloned materials successfully.");
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [scrollProgress, mousePos]);

  return (
    <div className="w-full h-full absolute inset-0">
      <Spline
        scene="https://prod.spline.design/BVJovSX2CDPfm1EA/scene.splinecode"
        onLoad={handleLoad}
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
          inset: 0,
        }}
      />
    </div>
  );
}
