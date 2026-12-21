"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import AmbientBackdrop from "@/components/AmbientBackdrop";

export default function ThreeDBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }

    const width = window.innerWidth;
    const height = window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(0, 0, 14);

    // Studio navy/blue/sky lighting for pronounced 3D depth
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    const keyLight = new THREE.DirectionalLight(0x93c5fd, 2.1);
    keyLight.position.set(7, 9, 12);
    const rimLight = new THREE.PointLight(0x2563eb, 3.0, 36);
    rimLight.position.set(-8, -4, 7);
    const fillLight = new THREE.PointLight(0x38bdf8, 2.0, 28);
    fillLight.position.set(6, -5, 5);
    scene.add(ambientLight, keyLight, rimLight, fillLight);

    // Pre-allocated geometries & materials (no allocations inside animation loop)
    const icoCoreGeo = new THREE.IcosahedronGeometry(2.15, 0);
    const icoWireGeo = new THREE.IcosahedronGeometry(2.65, 1);
    const outerRingGeo = new THREE.TorusGeometry(2.3, 0.08, 16, 64);
    const innerRingGeo = new THREE.TorusGeometry(1.55, 0.06, 14, 52);
    const octGeo = new THREE.OctahedronGeometry(1.45, 0);
    const boxGeo = new THREE.BoxGeometry(1.35, 1.35, 1.35);

    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0x1d4ed8,
      emissive: 0x0f294a,
      emissiveIntensity: 0.35,
      roughness: 0.2,
      metalness: 0.55,
      flatShading: true,
      transparent: true,
      opacity: 0.24,
    });

    const wireBlueMat = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      emissive: 0x1e40af,
      emissiveIntensity: 0.25,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });

    const glassNavyMat = new THREE.MeshStandardMaterial({
      color: 0x1e40af,
      roughness: 0.18,
      metalness: 0.65,
      transparent: true,
      opacity: 0.26,
    });

    const softSkyMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      roughness: 0.25,
      metalness: 0.4,
      wireframe: true,
      transparent: true,
      opacity: 0.25,
    });

    const cubeMat = new THREE.MeshStandardMaterial({
      color: 0x0f294a,
      roughness: 0.25,
      metalness: 0.5,
      transparent: true,
      opacity: 0.18,
    });

    // Right-side layered 3D centerpiece
    const heroCluster = new THREE.Group();
    heroCluster.position.set(4.8, 1.1, -1.5);
    const heroCore = new THREE.Mesh(icoCoreGeo, crystalMat);
    const heroWire = new THREE.Mesh(icoWireGeo, wireBlueMat);
    heroCluster.add(heroCore, heroWire);

    // Left-side dual orbital rings
    const ringCluster = new THREE.Group();
    ringCluster.position.set(-5.1, -1.2, -2.2);
    const outerRing = new THREE.Mesh(outerRingGeo, glassNavyMat);
    outerRing.rotation.set(0.65, 0.4, 0);
    const innerRing = new THREE.Mesh(innerRingGeo, softSkyMat);
    innerRing.rotation.set(-0.5, 0.8, 0.2);
    ringCluster.add(outerRing, innerRing);

    // Mid-depth floating geometric accents
    const accentOct = new THREE.Mesh(octGeo, softSkyMat);
    accentOct.position.set(3.2, -3.2, -3.2);

    const accentCube = new THREE.Mesh(boxGeo, cubeMat);
    accentCube.position.set(-2.6, 3.1, -4.0);

    scene.add(heroCluster, ringCluster, accentOct, accentCube);

    // Subtle multi-depth particle field
    const particleCount = 110;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      positions[i * 3] = ((i * 73) % 28) - 14;
      positions[i * 3 + 1] = ((i * 41) % 18) - 9;
      positions[i * 3 + 2] = -((i * 19) % 12) - 1;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x2563eb,
      size: 0.085,
      transparent: true,
      opacity: 0.34,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    let pointerX = 0;
    let pointerY = 0;
    let scrollProgress = 0;

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      scrollProgress = window.scrollY / maxScroll;
    };

    const onResize = () => {
      const nextW = window.innerWidth;
      const nextH = window.innerHeight;
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setSize(nextW, nextH);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    const disposeScene = () => {
      icoCoreGeo.dispose();
      icoWireGeo.dispose();
      outerRingGeo.dispose();
      innerRingGeo.dispose();
      octGeo.dispose();
      boxGeo.dispose();
      particleGeo.dispose();
      crystalMat.dispose();
      wireBlueMat.dispose();
      glassNavyMat.dispose();
      softSkyMat.dispose();
      cubeMat.dispose();
      particleMat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
      return () => {
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onResize);
        disposeScene();
      };
    }

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      heroCore.rotation.x = elapsed * 0.2 + scrollProgress * 1.1;
      heroCore.rotation.y = elapsed * 0.26 + pointerX * 0.25;
      heroWire.rotation.x = -elapsed * 0.12;
      heroWire.rotation.y = elapsed * 0.16;
      heroCluster.position.y = 1.1 + Math.sin(elapsed * 0.7) * 0.35;

      outerRing.rotation.x = 0.65 + elapsed * 0.16 + pointerY * 0.2;
      outerRing.rotation.y = 0.4 - elapsed * 0.2;
      innerRing.rotation.x = -0.5 - elapsed * 0.22;
      innerRing.rotation.z = 0.2 + elapsed * 0.14;

      accentOct.rotation.y = elapsed * 0.28;
      accentOct.rotation.z = elapsed * 0.16;
      accentOct.position.y = -3.2 + Math.cos(elapsed * 0.6) * 0.3;

      accentCube.rotation.x = elapsed * 0.18;
      accentCube.rotation.y = elapsed * 0.22;

      particles.rotation.y = elapsed * 0.03 + pointerX * 0.06;
      particles.rotation.x = pointerY * 0.03;

      camera.position.x += (pointerX * 0.85 - camera.position.x) * 0.04;
      camera.position.y += (-pointerY * 0.65 - scrollProgress * 1.6 - camera.position.y) * 0.04;
      camera.lookAt(0, -scrollProgress * 0.8, 0);

      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(animate);
    };

    frameId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      disposeScene();
    };
  }, []);

  return (
    <>
      <AmbientBackdrop />
      <div
        ref={containerRef}
        aria-hidden="true"
        className="three-bg-canvas pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      />
    </>
  );
}
