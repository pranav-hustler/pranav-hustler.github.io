import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Milestone } from './types';

interface WorkSplineSceneProps {
  theme: 'sky' | 'dark';
  onClose: () => void;
}

const MILESTONES: Milestone[] = [
  {
    year: '2021 – 2022',
    title: 'Vasishta School',
    subtitle: 'Indian Certificate of Secondary Education (ICSE)',
    details: [
      'Graduated with 96.8% distinction in secondary board examinations.',
      'Strong analytical foundation across Mathematics and Physical Sciences.',
    ],
    metrics: [{ label: 'ICSE Score', value: '96.8%' }],
  },
  {
    year: '2022 – 2024',
    title: 'Maharishi International Residential School',
    subtitle: 'Central Board of Secondary Education (CBSE)',
    details: [
      'Senior Secondary examination with 85.2% score.',
      'Core focus on Computer Science, Mathematics, and Physics.',
    ],
    metrics: [{ label: 'CBSE Score', value: '85.2%' }],
  },
  {
    year: 'Aug 2024 – Present',
    title: 'SRM Institute of Science and Technology',
    subtitle: 'B.Tech in Computer Science and Engineering',
    details: [
      'Current Academic Record: 9.47 / 10.0 Cumulative GPA.',
      'Rigorous foundation in data structures, operating systems, and computer vision.',
      'Deep exploration into autonomous agents and scalable web systems.',
    ],
    metrics: [
      { label: 'Cumulative GPA', value: '9.47 / 10.0' },
      { label: 'Active Period', value: '2024 – Present' },
    ],
  },
  {
    year: '2024 – 2025',
    title: 'Autonomous Systems & Agent Architecture',
    subtitle: 'Production AI Deployments & Research Benchmarks',
    details: [
      'Engineered SandboxAgent: 5-node LangGraph coding agent with 100% pass on 32 verification tasks.',
      'Shipped InsightAI: Hybrid pgvector RAG research assistant deployed on Railway with 18 automated tests.',
      'Trained Mars Rover DeepLabV3+ segmentation model achieving 0.816 mIoU on NASA AI4Mars dataset.',
    ],
    metrics: [
      { label: 'Pass@Final', value: '100%' },
      { label: 'Mars mIoU', value: '0.816' },
      { label: 'Automated Tests', value: '53+' },
    ],
  },
];

export const WorkSplineScene: React.FC<WorkSplineSceneProps> = ({ theme, onClose }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeMilestone, setActiveMilestone] = useState<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Three.js Scene Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      50,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 2, 7);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Ambient and Directional Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, theme === 'dark' ? 0.6 : 1.2);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(theme === 'dark' ? 0x38bdf8 : 0xffffff, 2, 20);
    pointLight.position.set(0, 5, 5);
    scene.add(pointLight);

    // 3D Spline Curve connecting waypoints
    const curvePoints = [
      new THREE.Vector3(-2.2, 1.8, 2),
      new THREE.Vector3(1.8, 0.4, -2),
      new THREE.Vector3(-1.6, -1.2, -6),
      new THREE.Vector3(1.5, -2.8, -10),
    ];
    const curve = new THREE.CatmullRomCurve3(curvePoints);
    const fullPoints = curve.getPoints(300);

    // Base background path (faint dashed wire)
    const baseGeo = new THREE.BufferGeometry().setFromPoints(fullPoints);
    const baseMat = new THREE.LineDashedMaterial({
      color: theme === 'dark' ? 0x334155 : 0xbae6fd,
      dashSize: 0.15,
      gapSize: 0.1,
      linewidth: 1,
    });
    const baseLine = new THREE.Line(baseGeo, baseMat);
    baseLine.computeLineDistances();
    scene.add(baseLine);

    // Dynamic Active Glowing Curve
    const activeGeo = new THREE.BufferGeometry();
    const activeMat = new THREE.LineBasicMaterial({
      color: theme === 'dark' ? 0x38bdf8 : 0xffffff,
      linewidth: 3,
    });
    const activeLine = new THREE.Line(activeGeo, activeMat);
    scene.add(activeLine);

    // 3D Waypoint Nodes (Rotating wireframe cubes [⊠])
    const nodeMeshes: THREE.Group[] = [];
    curvePoints.forEach((pt, i) => {
      const nodeGroup = new THREE.Group();
      nodeGroup.position.copy(pt);

      // Outer wireframe box
      const boxGeo = new THREE.BoxGeometry(0.35, 0.35, 0.35);
      const wireGeo = new THREE.WireframeGeometry(boxGeo);
      const boxMat = new THREE.LineBasicMaterial({
        color: i === 2 ? 0x38bdf8 : 0xffffff,
      });
      const wireframe = new THREE.LineSegments(wireGeo, boxMat);
      nodeGroup.add(wireframe);

      // Inner glowing core
      const coreGeo = new THREE.SphereGeometry(0.08, 12, 12);
      const coreMat = new THREE.MeshBasicMaterial({
        color: i === 2 ? 0x38bdf8 : 0xffffff,
      });
      const core = new THREE.Mesh(coreGeo, coreMat);
      nodeGroup.add(core);

      scene.add(nodeGroup);
      nodeMeshes.push(nodeGroup);
    });

    // Handle Resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationId: number;
    let currentProgress = 0;

    const animate = () => {
      animationId = requestAnimationFrame(animate);

      // Damped scroll progress
      const targetProgress = scrollProgress;
      currentProgress += (targetProgress - currentProgress) * 0.08;

      // Update active curve geometry based on progress
      const pointCount = Math.max(2, Math.floor(currentProgress * (fullPoints.length - 1)) + 1);
      const visiblePoints = fullPoints.slice(0, pointCount);
      activeGeo.setFromPoints(visiblePoints);

      // Update camera along the curve
      const camTargetPos = curve.getPointAt(Math.min(Math.max(currentProgress, 0), 1));
      camera.position.x += (camTargetPos.x - camera.position.x) * 0.05;
      camera.position.y += (camTargetPos.y + 0.6 - camera.position.y) * 0.05;
      camera.position.z += (camTargetPos.z + 3.8 - camera.position.z) * 0.05;
      camera.lookAt(camTargetPos.x, camTargetPos.y, camTargetPos.z - 1.5);

      // Rotate nodes subtly
      nodeMeshes.forEach((n, idx) => {
        n.rotation.x += 0.01;
        n.rotation.y += 0.015;
        const scale = idx === activeMilestone ? 1.25 : 1.0;
        n.scale.set(scale, scale, scale);
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, [theme, scrollProgress, activeMilestone]);

  // Handle scroll events inside the 200% scroll container
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const progress = Math.min(
      Math.max(el.scrollTop / (el.scrollHeight - el.clientHeight), 0),
      1
    );
    setScrollProgress(progress);

    // Active milestone determination
    const index = Math.min(
      Math.floor(progress * MILESTONES.length),
      MILESTONES.length - 1
    );
    setActiveMilestone(index);
  };

  const currentItem = MILESTONES[activeMilestone];

  return (
    <div className="fixed inset-0 z-20 select-none overflow-hidden">
      {/* 3D WebGL Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      {/* Floating Milestone Card Overlay */}
      <div className="absolute top-20 sm:top-24 left-6 sm:left-12 max-w-md pointer-events-auto bg-black/60 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-white shadow-2xl transition-all duration-300">
        <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3">
          <span className="font-vercetti text-xs tracking-widest text-cyan-300 uppercase">
            {currentItem.year}
          </span>
          <div className="flex items-center gap-3">
            <span className="font-vercetti text-[11px] text-neutral-400">
              {activeMilestone + 1} / {MILESTONES.length}
            </span>
            <button
              onClick={onClose}
              className="p-1 rounded-full text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer text-xs"
              title="Close portal"
            >
              ✕
            </button>
          </div>
        </div>

        <h3 className="font-soria text-2xl sm:text-3xl mt-3 text-white leading-tight">
          {currentItem.title}
        </h3>
        <p className="font-vercetti text-xs sm:text-sm text-neutral-300 mt-1">
          {currentItem.subtitle}
        </p>

        <ul className="mt-4 space-y-2 text-xs text-neutral-300 list-disc list-inside leading-relaxed">
          {currentItem.details.map((d, i) => (
            <li key={i}>{d}</li>
          ))}
        </ul>

        {currentItem.metrics && (
          <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap gap-4">
            {currentItem.metrics.map((m, i) => (
              <div key={i}>
                <div className="font-soria text-xl text-cyan-300">{m.value}</div>
                <div className="font-vercetti text-[10px] text-neutral-400 uppercase tracking-wider">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Vertical 200% Scroll Controller */}
      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="absolute inset-0 overflow-y-auto cursor-ns-resize"
        style={{ scrollbarWidth: 'none' }}
      >
        <div className="h-[250vh] w-full pointer-events-none" />
      </div>
    </div>
  );
};
