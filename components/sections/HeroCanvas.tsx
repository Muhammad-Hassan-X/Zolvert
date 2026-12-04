"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const NODE_COUNT = 80;
const LINK_DISTANCE = 8;
const PULSE_COUNT = 4;

type Pulse = {
  start: THREE.Vector3;
  end: THREE.Vector3;
  t: number;
  speed: number;
  reverse: boolean;
  mesh: THREE.Mesh;
};

export default function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 200);
    camera.position.set(0, 0, 26);
    camera.lookAt(0, 0, 0);

    const group = new THREE.Group();
    scene.add(group);

    const nodeVectors: THREE.Vector3[] = [];
    const nodeCoords = new Float32Array(NODE_COUNT * 3);
    for (let i = 0; i < NODE_COUNT; i++) {
      const x = THREE.MathUtils.randFloatSpread(22);
      const y = THREE.MathUtils.randFloatSpread(15);
      const z = THREE.MathUtils.randFloatSpread(8);
      nodeVectors.push(new THREE.Vector3(x, y, z));
      nodeCoords[i * 3] = x;
      nodeCoords[i * 3 + 1] = y;
      nodeCoords[i * 3 + 2] = z;
    }

    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute("position", new THREE.BufferAttribute(nodeCoords, 3));
    const nodeMat = new THREE.PointsMaterial({
      color: 0x111111,
      size: 0.12,
      transparent: true,
      opacity: 0.7,
    });
    const nodeParticles = new THREE.Points(nodeGeo, nodeMat);
    group.add(nodeParticles);

    const linkCoords: number[] = [];
    const links: Array<[THREE.Vector3, THREE.Vector3]> = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      for (let j = i + 1; j < NODE_COUNT; j++) {
        if (nodeVectors[i].distanceTo(nodeVectors[j]) < LINK_DISTANCE) {
          links.push([nodeVectors[i], nodeVectors[j]]);
          linkCoords.push(
            nodeVectors[i].x, nodeVectors[i].y, nodeVectors[i].z,
            nodeVectors[j].x, nodeVectors[j].y, nodeVectors[j].z
          );
        }
      }
    }

    const linkGeo = new THREE.BufferGeometry();
    linkGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(linkCoords), 3));
    const linkMat = new THREE.LineBasicMaterial({
      color: 0x6b7280,
      transparent: true,
      opacity: 0.28,
    });
    const linkLines = new THREE.LineSegments(linkGeo, linkMat);
    group.add(linkLines);

    const pulseGeo = new THREE.SphereGeometry(0.12, 10, 10);
    const pulseMat = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.55,
    });
    const pulses: Pulse[] = [];
    for (let k = 0; k < PULSE_COUNT; k++) {
      const link = links[Math.floor(Math.random() * links.length)] ?? [
        new THREE.Vector3(),
        new THREE.Vector3(),
      ];
      const mesh = new THREE.Mesh(pulseGeo, pulseMat);
      group.add(mesh);
      pulses.push({
        start: link[0],
        end: link[1],
        t: k / PULSE_COUNT,
        speed: 0.25 + Math.random() * 0.25,
        reverse: Math.random() < 0.5,
        mesh,
      });
    }

    const rotationBase = 0.04;
    const size = { w: 0, h: 0 };
    const updateSize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      if (w === 0 || h === 0) return;
      size.w = w;
      size.h = h;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    updateSize();

    let running = false;
    let raf = 0;
    const timer = new THREE.Timer();
    const pointerTarget = new THREE.Vector2(0, 0);
    const pointerCurrent = new THREE.Vector2(0, 0);
    const damp = 1.6;

    const step = () => {
      if (!running) return;
      raf = window.requestAnimationFrame(step);
      timer.update();
      const dt = Math.min(timer.getDelta(), 0.05);

      group.rotation.y += dt * 0.05;
      group.rotation.x = -rotationBase + Math.sin(timer.getElapsed() * 0.35) * 0.01;

      pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * damp * dt;
      pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * damp * dt;
      camera.position.x = pointerCurrent.x * 1.4;
      camera.position.y = pointerCurrent.y * 1.0;
      camera.lookAt(0, 0, 0);

      for (const pulse of pulses) {
        pulse.t += dt * pulse.speed * (pulse.reverse ? -1 : 1);
        pulse.mesh.position.lerpVectors(pulse.start, pulse.end, pulse.t);
      }

      renderer.render(scene, camera);
    };

    const start = () => {
      if (running) return;
      running = true;
      timer.reset();
      raf = window.requestAnimationFrame(step);
    };
    const stop = () => {
      running = false;
      window.cancelAnimationFrame(raf);
    };

    const onPointerMove = (event: PointerEvent) => {
      pointerTarget.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerTarget.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const onVisibility = () => {
      if (document.visibilityState === "hidden") stop();
      else if (!prefersReduced) start();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          if (!prefersReduced) start();
        } else {
          stop();
        }
      },
      { rootMargin: "120px 0px" }
    );

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(updateSize)
        : null;

    const cleanup = () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", updateSize);
      observer.disconnect();
      resizeObserver?.disconnect();
      nodeGeo.dispose();
      nodeMat.dispose();
      linkGeo.dispose();
      linkMat.dispose();
      pulseGeo.dispose();
      pulseMat.dispose();
      renderer.dispose();
      timer.dispose();
    };

    if (prefersReduced) {
      observer.observe(canvas.parentElement ?? canvas);
      resizeObserver?.observe(canvas.parentElement ?? canvas);
      observer.takeRecords();
      updateSize();
      renderer.render(scene, camera);
      return cleanup;
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", updateSize);
    document.addEventListener("visibilitychange", onVisibility);
    observer.observe(canvas.parentElement ?? canvas);
    resizeObserver?.observe(canvas.parentElement ?? canvas);
    start();

    return cleanup;
  }, []);

  return (
    <div className="relative h-full w-full">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}