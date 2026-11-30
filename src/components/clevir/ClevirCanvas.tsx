import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { ThemeMode, ActivePortal } from './types';

interface ClevirCanvasProps {
  theme: ThemeMode;
  scrollProgress: number;
  activePortal: ActivePortal;
  onOpenPortal: (portal: 'work' | 'projects') => void;
}

export const ClevirCanvas: React.FC<ClevirCanvasProps> = ({
  theme,
  scrollProgress,
  activePortal,
  onOpenPortal,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const portalHoverRef = useRef<'work' | 'projects' | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 10);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Lights
    const ambientLight = new THREE.AmbientLight(
      0xffffff,
      theme === 'dark' ? 0.7 : 1.4
    );
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(
      theme === 'dark' ? 0x38bdf8 : 0xffffff,
      theme === 'dark' ? 1.2 : 2.0
    );
    dirLight.position.set(5, 10, 15);
    scene.add(dirLight);

    // ==========================================
    // 1. STARFIELD (Active in Dark Mode)
    // ==========================================
    const starGeo = new THREE.BufferGeometry();
    const starCount = 1200;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i += 3) {
      starPositions[i] = (Math.random() - 0.5) * 80;
      starPositions[i + 1] = (Math.random() - 0.5) * 80;
      starPositions[i + 2] = (Math.random() - 0.5) * 80 - 10;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.12,
      transparent: true,
      opacity: theme === 'dark' ? 0.85 : 0.0,
    });
    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    // ==========================================
    // 2. PROCEDURAL 3D CLOUDS (Stage 1 & 2)
    // ==========================================
    const cloudGroup = new THREE.Group();
    const cloudGeo = new THREE.DodecahedronGeometry(1.2, 1);
    const cloudMat = new THREE.MeshStandardMaterial({
      color: theme === 'dark' ? 0x1e293b : 0xffffff,
      roughness: 0.9,
      metalness: 0.1,
      transparent: true,
      opacity: theme === 'dark' ? 0.45 : 0.75,
      flatShading: true,
    });

    const cloudCount = 28;
    const cloudMeshes: THREE.Mesh[] = [];
    for (let i = 0; i < cloudCount; i++) {
      const mesh = new THREE.Mesh(cloudGeo, cloudMat);
      const angle = (i / cloudCount) * Math.PI * 2;
      const radius = 3.5 + Math.random() * 3.5;
      mesh.position.set(
        Math.cos(angle) * radius + (Math.random() - 0.5) * 2,
        (Math.random() - 0.5) * 3 - 1,
        -Math.random() * 25
      );
      const s = 0.8 + Math.random() * 1.4;
      mesh.scale.set(s, s * 0.7, s);
      cloudGroup.add(mesh);
      cloudMeshes.push(mesh);
    }
    scene.add(cloudGroup);

    // ==========================================
    // 3. ARCHITECTURAL 3D WINDOW (Stage 2)
    // ==========================================
    const windowGroup = new THREE.Group();
    windowGroup.position.set(0, 0, -18);

    // Window Outer Frame
    const frameGeo = new THREE.BoxGeometry(4.2, 5.8, 0.4);
    const frameEdges = new THREE.EdgesGeometry(frameGeo);
    const frameMat = new THREE.LineBasicMaterial({
      color: theme === 'dark' ? 0x94a3b8 : 0xffffff,
      linewidth: 2,
    });
    const frameLine = new THREE.LineSegments(frameEdges, frameMat);
    windowGroup.add(frameLine);

    // Hinged Shutter/Door (Rotates open when approaching)
    const doorGroup = new THREE.Group();
    doorGroup.position.set(2.0, 0, 0); // hinge on right
    const doorGeo = new THREE.BoxGeometry(3.9, 5.5, 0.1);
    const doorEdges = new THREE.EdgesGeometry(doorGeo);
    const doorLine = new THREE.LineSegments(doorEdges, frameMat);
    doorLine.position.set(-1.95, 0, 0);
    doorGroup.add(doorLine);
    windowGroup.add(doorGroup);
    scene.add(windowGroup);

    // ==========================================
    // 4. 4-WALLED 3D PERSPECTIVE TUNNEL (Stage 2)
    // ==========================================
    const tunnelGroup = new THREE.Group();
    tunnelGroup.position.set(0, 0, -32);

    // Wireframe tunnel rings
    const tunnelRings = 10;
    for (let i = 0; i < tunnelRings; i++) {
      const ringGeo = new THREE.BoxGeometry(7, 6, 0.05);
      const ringEdges = new THREE.EdgesGeometry(ringGeo);
      const ringMat = new THREE.LineBasicMaterial({
        color: theme === 'dark' ? 0x334155 : 0xbae6fd,
        transparent: true,
        opacity: 0.4 + (i / tunnelRings) * 0.4,
      });
      const ring = new THREE.LineSegments(ringEdges, ringMat);
      ring.position.set(0, 0, -i * 2.2);
      tunnelGroup.add(ring);
    }
    scene.add(tunnelGroup);

    // ==========================================
    // 5. STAGE 3: PORTALS AMPHITHEATER (Stage 3)
    // ==========================================
    const portalsGroup = new THREE.Group();
    portalsGroup.position.set(0, 0, -60);

    // Helper: Create interactive 3D Portal Mesh Card
    const createPortalCard = (
      x: number,
      type: 'work' | 'projects'
    ) => {
      const card = new THREE.Group();
      card.position.set(x, 0, 0);
      card.name = type;

      // Card outer frame
      const cGeo = new THREE.BoxGeometry(3.6, 4.6, 0.2);
      const cEdges = new THREE.EdgesGeometry(cGeo);
      const cMat = new THREE.LineBasicMaterial({
        color: 0xffffff,
        linewidth: 2,
      });
      const wire = new THREE.LineSegments(cEdges, cMat);
      card.add(wire);

      // Inner subtle surface
      const faceGeo = new THREE.PlaneGeometry(3.5, 4.5);
      const faceMat = new THREE.MeshBasicMaterial({
        color: theme === 'dark' ? 0x0f172a : 0x0284c7,
        transparent: true,
        opacity: 0.5,
        side: THREE.DoubleSide,
      });
      const face = new THREE.Mesh(faceGeo, faceMat);
      card.add(face);

      // Inner glowing border
      const innerGeo = new THREE.PlaneGeometry(3.2, 4.2);
      const innerEdges = new THREE.EdgesGeometry(innerGeo);
      const innerLine = new THREE.LineSegments(
        innerEdges,
        new THREE.LineBasicMaterial({ color: 0x38bdf8 })
      );
      card.add(innerLine);

      return card;
    };

    const workCard = createPortalCard(-2.4, 'work');
    const projectsCard = createPortalCard(2.4, 'projects');
    portalsGroup.add(workCard);
    portalsGroup.add(projectsCard);
    scene.add(portalsGroup);

    // Raycaster for 3D card clicks and hovers
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2(-999, -999);

    const onPointerMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;

      // Camera parallax lerp target
      targetCamRotX = mouse.y * 0.04;
      targetCamRotY = -mouse.x * 0.05;
    };

    const onClick = (e: MouseEvent) => {
      if (activePortal !== null) return;
      if (scrollProgress < 0.65) return;

      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);

      const intersects = raycaster.intersectObjects(
        [workCard, projectsCard],
        true
      );
      if (intersects.length > 0) {
        let parent = intersects[0].object.parent;
        while (parent && !parent.name && parent !== portalsGroup) {
          parent = parent.parent;
        }
        if (parent && (parent.name === 'work' || parent.name === 'projects')) {
          onOpenPortal(parent.name);
        }
      }
    };

    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('click', onClick);

    // Resize Handling
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // Animation & Render Loop
    let animationId: number;
    let targetCamRotX = 0;
    let targetCamRotY = 0;

    const animate = () => {
      animationId = requestAnimationFrame(animate);

      // Rotate clouds subtly
      cloudMeshes.forEach((mesh, idx) => {
        mesh.rotation.y += 0.002 * (idx % 2 === 0 ? 1 : -1);
      });

      // 400% scroll trajectory mapping
      // Stage 1: 0.0 -> 0.25 (z: 10 -> -5)
      // Stage 2: 0.25 -> 0.65 (z: -5 -> -45)
      // Stage 3: 0.65 -> 1.0 (z: -45 -> -53)
      const targetZ = 10 - scrollProgress * 63;
      camera.position.z += (targetZ - camera.position.z) * 0.08;

      // Window Door Opening Angle (rotates open between 0.28 and 0.45)
      const doorOpenProgress = Math.min(
        Math.max((scrollProgress - 0.26) / 0.18, 0),
        1
      );
      doorGroup.rotation.y = -doorOpenProgress * (Math.PI * 0.55);

      // Mouse Parallax Damping
      camera.rotation.x += (targetCamRotX - camera.rotation.x) * 0.05;
      camera.rotation.y += (targetCamRotY - camera.rotation.y) * 0.05;

      // Raycast hover check on portal cards
      if (scrollProgress >= 0.65 && activePortal === null) {
        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects(
          [workCard, projectsCard],
          true
        );
        let hovered: 'work' | 'projects' | null = null;
        if (intersects.length > 0) {
          let parent = intersects[0].object.parent;
          while (parent && !parent.name && parent !== portalsGroup) {
            parent = parent.parent;
          }
          if (parent?.name === 'work' || parent?.name === 'projects') {
            hovered = parent.name as 'work' | 'projects';
          }
        }
        portalHoverRef.current = hovered;

        // Visual hover scale and glow
        workCard.scale.setScalar(hovered === 'work' ? 1.08 : 1.0);
        projectsCard.scale.setScalar(hovered === 'projects' ? 1.08 : 1.0);
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('click', onClick);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, [theme, scrollProgress, activePortal, onOpenPortal]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-auto"
      style={{ display: 'block' }}
    />
  );
};
