"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import { ArrowLeft, ArrowRight, MoveHorizontal } from "lucide-react";
import { formatPrice } from "@/lib/catalog";

const SUIT_LOOKS = [
  {
    slug: "nocturne-peak-tuxedo",
    name: "Nocturne Peak Tuxedo",
    tag: "01 / EVENING",
    subtitle: "320g Black Barathea Wool · Silk Grosgrain Peak Lapels",
    price_cents: 245000,
    jacketColor: 0x0b0b0c,
    lapelColor: 0x1e1e22,
    shirtColor: 0xfafafa,
    trouserColor: 0x09090a,
    style: "tuxedo",
  },
  {
    slug: "atelier-double-breasted-suit",
    name: "Atelier Double-Breasted Suit",
    tag: "02 / BESPOKE CUT",
    subtitle: "Super 150s Biella Worsted · Six-on-Two Horn Closure",
    price_cents: 218000,
    jacketColor: 0x161618,
    lapelColor: 0x1b1b1e,
    shirtColor: 0xffffff,
    trouserColor: 0x141416,
    style: "double-breasted",
  },
  {
    slug: "monolith-business-suit",
    name: "Monolith Business Suit",
    tag: "03 / BOARDROOM",
    subtitle: "High-Twist 280g Travel Wool · Crisp Notch Lapel",
    price_cents: 179000,
    jacketColor: 0x242427,
    lapelColor: 0x242427,
    shirtColor: 0xffffff,
    trouserColor: 0x1c1c1f,
    style: "business",
  },
  {
    slug: "ivoire-dinner-jacket-suit",
    name: "Ivoire & Obsidian Dinner Suit",
    tag: "04 / WHITE & BLACK",
    subtitle: "Ivory Wool-Silk Shawl Jacket · Obsidian Braid Trousers",
    price_cents: 265000,
    jacketColor: 0xf4f3ef,
    lapelColor: 0xffffff,
    shirtColor: 0xffffff,
    trouserColor: 0x0a0a0b,
    style: "ivory-tuxedo",
  },
];

function buildSuitMesh(look) {
  const group = new THREE.Group();

  const jacketMat = new THREE.MeshStandardMaterial({
    color: look.jacketColor,
    roughness: look.style === "ivory-tuxedo" ? 0.52 : 0.68,
    metalness: 0.06,
  });

  const lapelMat = new THREE.MeshStandardMaterial({
    color: look.lapelColor,
    roughness: look.style === "tuxedo" ? 0.24 : 0.5,
    metalness: 0.14,
  });

  const shirtMat = new THREE.MeshStandardMaterial({
    color: look.shirtColor,
    roughness: 0.45,
    metalness: 0.02,
  });

  const trouserMat = new THREE.MeshStandardMaterial({
    color: look.trouserColor,
    roughness: 0.68,
    metalness: 0.05,
  });

  const buttonMat = new THREE.MeshStandardMaterial({
    color: look.style === "ivory-tuxedo" ? 0x111111 : 0x050505,
    roughness: 0.2,
    metalness: 0.25,
  });

  // Tailored torso (chest + suppressed waist)
  const chestGeo = new THREE.CylinderGeometry(0.46, 0.36, 0.92, 32);
  chestGeo.scale(1.18, 1, 0.68);
  const chest = new THREE.Mesh(chestGeo, jacketMat);
  chest.position.y = 0.72;
  chest.castShadow = true;
  group.add(chest);

  // Jacket skirt
  const skirtGeo = new THREE.CylinderGeometry(0.36, 0.41, 0.56, 32);
  skirtGeo.scale(1.16, 1, 0.68);
  const skirt = new THREE.Mesh(skirtGeo, jacketMat);
  skirt.position.y = 0.02;
  skirt.castShadow = true;
  group.add(skirt);

  // Shirt V-front
  const shirtGeo = new THREE.ConeGeometry(0.16, 0.62, 4);
  shirtGeo.rotateZ(Math.PI);
  shirtGeo.scale(1.1, 1, 0.5);
  const shirt = new THREE.Mesh(shirtGeo, shirtMat);
  shirt.position.set(0, 0.86, 0.21);
  group.add(shirt);

  // Collar / Neckline
  const collarGeo = new THREE.CylinderGeometry(0.14, 0.16, 0.14, 24);
  const collar = new THREE.Mesh(collarGeo, shirtMat);
  collar.position.set(0, 1.23, 0.01);
  group.add(collar);

  // Lapels (Left & Right sculpted planes)
  const lapelGeo = new THREE.BoxGeometry(0.11, 0.62, 0.06);
  const leftLapel = new THREE.Mesh(lapelGeo, lapelMat);
  leftLapel.position.set(-0.13, 0.86, 0.27);
  leftLapel.rotation.z = -0.22;
  leftLapel.rotation.y = 0.14;
  group.add(leftLapel);

  const rightLapel = new THREE.Mesh(lapelGeo, lapelMat);
  rightLapel.position.set(0.13, 0.86, 0.27);
  rightLapel.rotation.z = 0.22;
  rightLapel.rotation.y = -0.14;
  group.add(rightLapel);

  // Bow tie for tuxedos, slim tie for suits
  if (look.style === "tuxedo" || look.style === "ivory-tuxedo") {
    const bowLeft = new THREE.Mesh(
      new THREE.ConeGeometry(0.055, 0.09, 12),
      buttonMat
    );
    bowLeft.rotation.z = -Math.PI / 2;
    bowLeft.position.set(-0.045, 1.15, 0.22);
    const bowRight = new THREE.Mesh(
      new THREE.ConeGeometry(0.055, 0.09, 12),
      buttonMat
    );
    bowRight.rotation.z = Math.PI / 2;
    bowRight.position.set(0.045, 1.15, 0.22);
    group.add(bowLeft, bowRight);
  } else {
    const tie = new THREE.Mesh(
      new THREE.BoxGeometry(0.065, 0.46, 0.03),
      buttonMat
    );
    tie.position.set(0, 0.91, 0.23);
    group.add(tie);
  }

  // Buttons (6-on-2 for double-breasted, 1 or 2 for single-breasted)
  const btnGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.015, 16);
  btnGeo.rotateX(Math.PI / 2);
  if (look.style === "double-breasted") {
    [-0.09, 0.09].forEach((x) => {
      [0.45, 0.27, 0.09].forEach((y) => {
        const b = new THREE.Mesh(btnGeo, buttonMat);
        b.position.set(x, y, 0.28);
        group.add(b);
      });
    });
  } else {
    const ys = look.style === "tuxedo" ? [0.36] : [0.42, 0.24];
    ys.forEach((y) => {
      const b = new THREE.Mesh(btnGeo, buttonMat);
      b.position.set(0, y, 0.28);
      group.add(b);
    });
  }

  // Shoulders & Sleeves
  const shoulderGeo = new THREE.SphereGeometry(0.17, 20, 16);
  const leftShoulder = new THREE.Mesh(shoulderGeo, jacketMat);
  leftShoulder.position.set(-0.54, 1.04, 0);
  const rightShoulder = new THREE.Mesh(shoulderGeo, jacketMat);
  rightShoulder.position.set(0.54, 1.04, 0);
  group.add(leftShoulder, rightShoulder);

  const sleeveGeo = new THREE.CylinderGeometry(0.135, 0.1, 1.02, 20);
  const leftSleeve = new THREE.Mesh(sleeveGeo, jacketMat);
  leftSleeve.position.set(-0.59, 0.54, 0.02);
  leftSleeve.rotation.z = 0.08;
  leftSleeve.castShadow = true;

  const rightSleeve = new THREE.Mesh(sleeveGeo, jacketMat);
  rightSleeve.position.set(0.59, 0.54, 0.02);
  rightSleeve.rotation.z = -0.08;
  rightSleeve.castShadow = true;
  group.add(leftSleeve, rightSleeve);

  // Tailored Trousers
  const legGeo = new THREE.CylinderGeometry(0.18, 0.125, 1.48, 24);
  const leftLeg = new THREE.Mesh(legGeo, trouserMat);
  leftLeg.position.set(-0.2, -0.92, 0);
  leftLeg.castShadow = true;

  const rightLeg = new THREE.Mesh(legGeo, trouserMat);
  rightLeg.position.set(0.2, -0.92, 0);
  rightLeg.castShadow = true;
  group.add(leftLeg, rightLeg);

  // Pedestal disc
  const discGeo = new THREE.CylinderGeometry(0.95, 1.0, 0.04, 48);
  const discMat = new THREE.MeshStandardMaterial({
    color: 0xf3f3f3,
    roughness: 0.35,
    metalness: 0.05,
  });
  const disc = new THREE.Mesh(discGeo, discMat);
  disc.position.y = -1.68;
  disc.receiveShadow = true;
  group.add(disc);

  return group;
}

export default function SuitShowcase3D() {
  const mountRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const rotationRef = useRef({ current: 0, velocity: 0.0055, dragging: false });
  const dragStartRef = useRef({ x: 0, lastX: 0, moved: 0 });
  const meshGroupRef = useRef(null);
  const sceneRef = useRef(null);

  const activeLook = SUIT_LOOKS[activeIndex];

  const stepLook = (dir) => {
    setActiveIndex(
      (prev) => (prev + dir + SUIT_LOOKS.length) % SUIT_LOOKS.length
    );
    rotationRef.current.velocity = dir * 0.09;
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xffffff);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 5.4);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 1.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(3.5, 5.5, 4.5);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.4);
    rimLight.position.set(-4, 2.5, -3.5);
    scene.add(rimLight);

    const initialMesh = buildSuitMesh(SUIT_LOOKS[0]);
    meshGroupRef.current = initialMesh;
    scene.add(initialMesh);

    let rafId;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (meshGroupRef.current) {
        if (!rotationRef.current.dragging) {
          rotationRef.current.current += rotationRef.current.velocity;
          rotationRef.current.velocity +=
            (0.0055 - rotationRef.current.velocity) * 0.04;
        }
        meshGroupRef.current.rotation.y = rotationRef.current.current;
      }
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    if (meshGroupRef.current) {
      scene.remove(meshGroupRef.current);
    }
    const nextMesh = buildSuitMesh(SUIT_LOOKS[activeIndex]);
    nextMesh.rotation.y = rotationRef.current.current;
    meshGroupRef.current = nextMesh;
    scene.add(nextMesh);
  }, [activeIndex]);

  const onPointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    rotationRef.current.dragging = true;
    dragStartRef.current = { x: e.clientX, lastX: e.clientX, moved: 0 };
  };

  const onPointerMove = (e) => {
    if (!rotationRef.current.dragging) return;
    const dx = e.clientX - dragStartRef.current.lastX;
    dragStartRef.current.lastX = e.clientX;
    dragStartRef.current.moved += dx;
    rotationRef.current.current += dx * 0.012;
  };

  const onPointerUp = (e) => {
    if (!rotationRef.current.dragging) return;
    rotationRef.current.dragging = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if already released
    }
    const totalDx = dragStartRef.current.moved;
    if (Math.abs(totalDx) > 72) {
      stepLook(totalDx < 0 ? 1 : -1);
    }
  };

  return (
    <section className="relative min-h-[100svh] w-full bg-white pt-24 pb-12 px-4 sm:px-8 flex flex-col justify-between overflow-hidden">
      <div className="mx-auto w-full max-w-6xl flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Editorial Framing */}
        <div className="lg:col-span-5 z-10 order-2 lg:order-1">
          <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.22em] text-black/65 shadow-sm">
            <span>{activeLook.tag}</span>
          </div>

          <h1 className="font-editorial mt-5 text-5xl sm:text-6xl lg:text-7xl font-normal tracking-[-0.025em] leading-[0.98] text-black">
            {activeLook.name}
          </h1>

          {/* Hand-drawn underline accent */}
          <svg
            viewBox="0 0 260 14"
            className="w-44 h-3.5 text-black/40 mt-3"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2 9 Q 75 2, 155 8 T 256 6"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>

          <p className="mt-5 text-sm sm:text-base leading-relaxed text-black/65 max-w-md">
            {activeLook.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href={`/product/${activeLook.slug}`}
              className="pressable hover-lift inline-flex items-center justify-center rounded-full bg-black px-7 py-3.5 text-xs uppercase tracking-[0.2em] font-medium text-white shadow-editorial"
            >
              Inspect Garment · {formatPrice(activeLook.price_cents)}
            </Link>

            <Link
              href="/collections"
              className="pressable inline-flex items-center justify-center rounded-full border border-black/15 bg-white px-6 py-3.5 text-xs uppercase tracking-[0.2em] text-black"
            >
              All Pieces
            </Link>
          </div>

          {/* Left / Right Controls */}
          <div className="mt-10 flex items-center gap-3">
            <button
              type="button"
              onClick={() => stepLook(-1)}
              aria-label="Previous suit"
              className="pressable flex h-11 w-11 items-center justify-center rounded-full border border-black/12 bg-white text-black shadow-[0_14px_30px_-12px_rgba(0,0,0,0.2)]"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              onClick={() => stepLook(1)}
              aria-label="Next suit"
              className="pressable flex h-11 w-11 items-center justify-center rounded-full border border-black/12 bg-white text-black shadow-[0_14px_30px_-12px_rgba(0,0,0,0.2)]"
            >
              <ArrowRight size={16} />
            </button>
            <span className="ml-2 flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-black/45">
              <MoveHorizontal size={14} />
              Drag or swipe to rotate &amp; switch
            </span>
          </div>
        </div>

        {/* Right 3D Interactive Canvas */}
        <div className="lg:col-span-7 order-1 lg:order-2 relative">
          <div
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            style={{ touchAction: "pan-y" }}
            className="relative h-[420px] sm:h-[520px] lg:h-[600px] w-full rounded-[36px] bg-white border border-black/8 shadow-float cursor-grab active:cursor-grabbing overflow-hidden"
          >
            <div ref={mountRef} className="h-full w-full" />

            {/* Glassmorphic floating index pill */}
            <div className="pointer-events-none absolute bottom-5 left-5 right-5 flex items-center justify-between">
              <div className="glass-surface rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-black/75">
                360° Atelier Silhouette
              </div>
              <div className="glass-surface rounded-full px-3.5 py-2 flex items-center gap-2">
                {SUIT_LOOKS.map((look, i) => (
                  <span
                    key={look.slug}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === activeIndex ? "w-6 bg-black" : "w-1.5 bg-black/25"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
