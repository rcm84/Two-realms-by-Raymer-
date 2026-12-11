"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface DualPortraitCanvasProps {
  /** -1 = Human Realm (giro hacia lado natural), 0 = Centro, +1 = Tech Realm (giro hacia lado digital) */
  scrollState: number;
}

export default function DualPortraitCanvas({ scrollState }: DualPortraitCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const targetRotationY = useRef(0);
  const targetPositionX = useRef(0);
  const targetLightColor = useRef(new THREE.Color("#ffffff"));

  useEffect(() => {
    targetRotationY.current = scrollState * -0.42;
    targetPositionX.current = scrollState * -0.35;

    if (scrollState > 0.2) {
      targetLightColor.current.set("#38bdf8");
    } else if (scrollState < -0.2) {
      targetLightColor.current.set("#fbbf24");
    } else {
      targetLightColor.current.set("#e2e8f0");
    }
  }, [scrollState]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      38,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.z = 4.2;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const geometry = new THREE.PlaneGeometry(2.4, 3.0, 32, 32);
    const pos = geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const zCurve = Math.cos((x / 1.2) * (Math.PI / 2)) * 0.38;
      pos.setZ(i, zCurve);
    }
    geometry.computeVertexNormals();

    const textureLoader = new THREE.TextureLoader();
    const portraitTexture = textureLoader.load("/hero.jpg");
    portraitTexture.colorSpace = THREE.SRGBColorSpace;

    const material = new THREE.MeshStandardMaterial({
      map: portraitTexture,
      roughness: 0.55,
      metalness: 0.15,
    });

    const portraitMesh = new THREE.Mesh(geometry, material);
    scene.add(portraitMesh);

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.35);
    scene.add(ambientLight);

    const rimLight = new THREE.PointLight(0xffffff, 2.5, 10);
    rimLight.position.set(0, 0.5, 2.8);
    scene.add(rimLight);

    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      portraitMesh.rotation.y += (targetRotationY.current - portraitMesh.rotation.y) * 0.07;
      portraitMesh.position.x += (targetPositionX.current - portraitMesh.position.x) * 0.07;

      portraitMesh.position.y = Math.sin(elapsed * 1.4) * 0.03;
      rimLight.color.lerp(targetLightColor.current, 0.06);

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-0 pointer-events-none flex items-center justify-center"
    />
  );
}
