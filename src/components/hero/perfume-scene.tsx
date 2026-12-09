"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  MeshTransmissionMaterial,
  RoundedBox,
  Sparkles,
} from "@react-three/drei";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";

const GOLD = "#d8b46a";
const BODY = { width: 1.6, height: 2.1, depth: 0.78 };

function drawLabel(canvas: HTMLCanvasElement, display: string, serif: string) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const { width: w, height: h } = canvas;

  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, "#14110d");
  bg.addColorStop(1, "#070605");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const gold = ctx.createLinearGradient(0, 0, w, h);
  gold.addColorStop(0, "#8e6d34");
  gold.addColorStop(0.3, "#e9cf94");
  gold.addColorStop(0.5, "#fff1cc");
  gold.addColorStop(0.7, "#c9a25a");
  gold.addColorStop(1, "#8e6d34");

  ctx.strokeStyle = gold;
  ctx.lineWidth = 6;
  ctx.strokeRect(28, 28, w - 56, h - 56);
  ctx.lineWidth = 2;
  ctx.strokeRect(48, 48, w - 96, h - 96);

  ctx.fillStyle = gold;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const spaced = ctx as CanvasRenderingContext2D & { letterSpacing?: string };
  ctx.font = `600 250px ${display}`;
  spaced.letterSpacing = "18px";
  ctx.fillText("ZYLO", w / 2 + 9, h * 0.42);

  ctx.font = `500 62px ${display}`;
  spaced.letterSpacing = "28px";
  ctx.fillText("PARFUMS", w / 2 + 14, h * 0.64);

  ctx.fillRect(w * 0.18, h * 0.735, w * 0.2, 2);
  ctx.fillRect(w * 0.62, h * 0.735, w * 0.2, 2);
  ctx.save();
  ctx.translate(w / 2, h * 0.735);
  ctx.rotate(Math.PI / 4);
  ctx.fillRect(-9, -9, 18, 18);
  ctx.restore();

  ctx.font = `italic 500 46px ${serif}`;
  spaced.letterSpacing = "1px";
  ctx.fillText("El lujo huele diferente", w / 2, h * 0.84);
}

function useLabelTexture() {
  const [texture, setTexture] = useState<THREE.CanvasTexture | null>(null);

  useEffect(() => {
    let disposed = false;
    let created: THREE.CanvasTexture | null = null;
    document.fonts.ready.then(() => {
      if (disposed) return;
      const styles = getComputedStyle(document.documentElement);
      const display = styles.getPropertyValue("--font-cinzel").trim() || "serif";
      const serif = styles.getPropertyValue("--font-cormorant").trim() || "serif";
      const canvas = document.createElement("canvas");
      canvas.width = 1024;
      canvas.height = 900;
      drawLabel(canvas, display, serif);
      created = new THREE.CanvasTexture(canvas);
      created.colorSpace = THREE.SRGBColorSpace;
      created.anisotropy = 8;
      setTexture(created);
    });
    return () => {
      disposed = true;
      created?.dispose();
    };
  }, []);

  return texture;
}

function GoldMaterial({ roughness = 0.22 }: { roughness?: number }) {
  return <meshStandardMaterial color={GOLD} metalness={1} roughness={roughness} envMapIntensity={1.4} />;
}

function Bottle({ quality }: { quality: "high" | "low" }) {
  const group = useRef<THREE.Group>(null);
  const label = useLabelTexture();
  const glassBackground = useMemo(() => new THREE.Color("#2b2116"), []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const targetY = Math.sin(t * 0.35) * 0.5 + state.pointer.x * 0.35;
    const targetX = -state.pointer.y * 0.12;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetY, 2.5, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, targetX, 2.5, delta);
  });

  const top = BODY.height / 2;

  return (
    <group ref={group} position={[0, -0.6, 0]}>
      <RoundedBox args={[BODY.width, BODY.height, BODY.depth]} radius={0.2} smoothness={6} castShadow>
        <MeshTransmissionMaterial
          background={glassBackground}
          samples={quality === "high" ? 6 : 3}
          resolution={quality === "high" ? 768 : 256}
          transmission={1}
          thickness={0.7}
          roughness={0.04}
          ior={1.48}
          chromaticAberration={0.05}
          anisotropicBlur={0.12}
          distortion={0.08}
          distortionScale={0.25}
          temporalDistortion={0}
          backside
          backsideThickness={0.35}
          color="#fbf3e4"
        />
      </RoundedBox>

      <RoundedBox args={[1.36, 1.74, 0.56]} radius={0.12} smoothness={4} position={[0, -0.1, 0]}>
        <meshPhysicalMaterial
          color="#c98f35"
          emissive="#5a3410"
          emissiveIntensity={0.55}
          roughness={0.12}
          transmission={0.35}
          thickness={1}
          clearcoat={1}
          ior={1.35}
        />
      </RoundedBox>

      {label && (
        <mesh position={[0, -0.12, BODY.depth / 2 + 0.004]}>
          <planeGeometry args={[1.08, 0.95]} />
          <meshPhysicalMaterial
            map={label}
            emissiveMap={label}
            emissive="#ffffff"
            emissiveIntensity={0.22}
            roughness={0.3}
            metalness={0.25}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>
      )}

      <RoundedBox args={[BODY.width + 0.06, 0.08, BODY.depth + 0.06]} radius={0.03} position={[0, -top - 0.02, 0]}>
        <GoldMaterial roughness={0.3} />
      </RoundedBox>

      <mesh position={[0, top + 0.09, 0]}>
        <cylinderGeometry args={[0.2, 0.27, 0.18, 48]} />
        <GoldMaterial />
      </mesh>
      <mesh position={[0, top + 0.2, 0]}>
        <cylinderGeometry args={[0.36, 0.36, 0.07, 48]} />
        <GoldMaterial roughness={0.15} />
      </mesh>

      <group position={[0, top + 0.68, 0]} rotation={[0, Math.PI / 8, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.44, 0.47, 0.86, 8]} />
          <meshPhysicalMaterial color="#0a0a0a" metalness={0.6} roughness={0.18} clearcoat={1} clearcoatRoughness={0.05} />
        </mesh>
        <mesh position={[0, -0.4, 0]}>
          <cylinderGeometry args={[0.485, 0.485, 0.07, 8]} />
          <GoldMaterial roughness={0.15} />
        </mesh>
        <mesh position={[0, 0.45, 0]}>
          <cylinderGeometry args={[0.46, 0.46, 0.05, 8]} />
          <GoldMaterial roughness={0.15} />
        </mesh>
      </group>
    </group>
  );
}

function Pedestal() {
  return (
    <group position={[0, -1.98, 0]}>
      <mesh receiveShadow>
        <cylinderGeometry args={[1.3, 1.4, 0.22, 96]} />
        <meshPhysicalMaterial color="#0c0b0a" roughness={0.25} metalness={0.4} clearcoat={1} clearcoatRoughness={0.15} />
      </mesh>
      <mesh position={[0, 0.115, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.25, 1.31, 96]} />
        <meshStandardMaterial color={GOLD} metalness={1} roughness={0.2} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, -0.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.4, 0.012, 12, 128]} />
        <GoldMaterial />
      </mesh>
    </group>
  );
}

const STAGE_WIDTH = 3.8;
const STAGE_HEIGHT = 4.6;

function ResponsiveStage({ children }: { children: ReactNode }) {
  const viewport = useThree((state) => state.viewport);
  const scale = Math.min(1, viewport.width / STAGE_WIDTH, viewport.height / STAGE_HEIGHT);
  return <group scale={scale}>{children}</group>;
}

function Studio() {
  return (
    <Environment resolution={256} frames={1}>
      <Lightformer form="rect" intensity={3} color="#fff3dc" position={[0, 5, -2]} scale={[8, 3, 1]} rotation-x={Math.PI / 2} />
      <Lightformer form="rect" intensity={2.4} color="#f1cf8a" position={[-5, 1, 1]} scale={[3, 6, 1]} rotation-y={Math.PI / 2} />
      <Lightformer form="rect" intensity={2.4} color="#f1cf8a" position={[5, 1, 1]} scale={[3, 6, 1]} rotation-y={-Math.PI / 2} />
      <Lightformer form="ring" intensity={1.6} color="#ffffff" position={[0, 1, 5]} scale={2.5} />
      <Lightformer form="rect" intensity={1.2} color="#8e6d34" position={[0, -4, 0]} scale={[8, 8, 1]} rotation-x={-Math.PI / 2} />
    </Environment>
  );
}

export default function PerfumeScene() {
  const container = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [quality] = useState<"high" | "low">(() =>
    window.matchMedia("(max-width: 768px)").matches ? "low" : "high",
  );
  const [reducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const el = container.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={container} className="size-full">
      <Canvas
        dpr={[1, quality === "high" ? 1.75 : 1.25]}
        camera={{ position: [0, -0.1, 9], fov: 30 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        frameloop={visible && !reducedMotion ? "always" : "demand"}
        shadows
      >
        <ambientLight intensity={0.25} />
        <spotLight position={[3, 6, 4]} angle={0.4} penumbra={1} intensity={60} color="#ffe2a8" castShadow />
        <pointLight position={[-3, 1, -3]} intensity={18} color="#c9a25a" />
        <Studio />
        <ResponsiveStage>
          <Float speed={1.6} rotationIntensity={0.15} floatIntensity={0.5} floatingRange={[-0.04, 0.1]}>
            <Bottle quality={quality} />
          </Float>
          <Pedestal />
          <ContactShadows position={[0, -1.86, 0]} opacity={0.65} scale={5} blur={2.4} far={2.5} color="#000000" />
        </ResponsiveStage>
        <Sparkles count={quality === "high" ? 70 : 35} scale={[6, 5, 3]} size={2.6} speed={0.25} opacity={0.7} color="#e8c983" />
      </Canvas>
    </div>
  );
}
