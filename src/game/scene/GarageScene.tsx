import { Grid, OrbitControls } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { resetBreaker } from "../logic";
import { act, go, useGame } from "../store";
import type { Save, Server } from "../types";
import { useFocus } from "./focus";

const U = 0.22;
const RACK: [number, number, number] = [0, 0, 0.15];

const DATA_PATH: [number, number][] = [
  [3.55, -3.55],
  [3.55, -1.45],
  [0.12, -1.45],
  [0.12, -0.2],
];
const POWER_PATH: [number, number][] = [
  [-4.72, -0.35],
  [-4.72, 1.2],
  [-0.12, 1.2],
  [-0.12, 0.05],
];
const LAN_LOOP: [number, number][] = [
  [-0.85, -0.7],
  [0.85, -0.7],
  [0.85, 0.95],
  [-0.85, 0.95],
  [-0.85, -0.7],
];

const noRaycast = () => {
  /* décor : pas de test de souris */
};

const ledMats: { mat: THREE.MeshBasicMaterial; on: boolean }[] = [];

function pixelBudget() {
  const ratio = window.devicePixelRatio || 1;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  return {
    dpr: [1, coarse || ratio >= 2 ? 1.15 : 1.35] as [number, number],
    antialias: !coarse && ratio < 1.75,
  };
}

function FrameDriver({ live }: { live: boolean }) {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    if (!live) {
      invalidate();
      return;
    }
    let raf = 0;
    let last = 0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (now - last < 32) return;
      last = now;
      invalidate();
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [invalidate, live]);
  return null;
}

function LedPulse() {
  useFrame((state) => {
    const pulse = 0.55 + Math.sin(state.clock.elapsedTime * 4) * 0.45;
    for (let i = 0; i < ledMats.length; i++) {
      const led = ledMats[i];
      if (!led) continue;
      led.mat.opacity = led.on ? pulse : 0.2;
    }
  });
  return null;
}

export function GarageScene({ poster = false, active = true }: { poster?: boolean; active?: boolean }) {
  const [ready, setReady] = useState(false);
  const [shown, setShown] = useState(true);
  const budget = useRef<ReturnType<typeof pixelBudget> | null>(null);
  useEffect(() => {
    setReady(true);
    const onVis = () => setShown(document.visibilityState !== "hidden");
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);
  if (!ready) return <div className="h-full w-full bg-bg" />;
  if (!budget.current) budget.current = pixelBudget();
  return (
    <div className="scene-frame">
      <Canvas
        flat
        orthographic
        frameloop="demand"
        dpr={budget.current.dpr}
        gl={{
          antialias: budget.current.antialias,
          alpha: false,
          stencil: false,
          powerPreference: "high-performance",
        }}
        camera={{ position: [7.4, 7.6, 7.4], zoom: 78, near: 0.1, far: 140 }}
        style={{ width: "100%", height: "100%", touchAction: "none" }}
      >
        <color attach="background" args={["#07090f"]} />
        <FrameDriver live={active && shown} />
        <LedPulse />
        <Scene poster={poster} />
      </Canvas>
    </div>
  );
}

function Scene({ poster }: { poster: boolean }) {
  const save = useGame((s) => s.save);
  const pick = useFocus((s) => s.pick);
  const focus = useFocus((s) => s.id);
  const ftth = save.lines.find((l) => l.kind === "ftth");
  const lineUp = Boolean(ftth && ftth.status === "active" && ftth.downUntil <= save.minute && !save.breakerTripped);
  const dataColor = save.breakerTripped || !lineUp ? "#ff5b6a" : save.boxBridged ? "#ffb15a" : "#3ee0c2";
  const packets = save.deliveries.filter((d) => d.active).length;
  const powered = save.servers.some((srv) => srv.powered && srv.uStart && !srv.diskDead);

  return (
    <>
      <Rig poster={poster} />
      {!poster ? (
        <OrbitControls
          makeDefault
          enablePan={false}
          enableDamping
          dampingFactor={0.08}
          minPolarAngle={0.42}
          maxPolarAngle={1.08}
          minAzimuthAngle={Math.PI / 4 - 0.7}
          maxAzimuthAngle={Math.PI / 4 + 0.7}
          minZoom={36}
          maxZoom={170}
          target={[0, 1.05, 0.15]}
        />
      ) : null}

      <Floor />
      <RoomFrame />
      <Ribbon points={DATA_PATH} color={dataColor} width={0.11} />
      <Ribbon points={POWER_PATH} color={save.breakerTripped ? "#ff5b6a" : "#ff9a3c"} width={0.085} />
      <Riser at={DATA_PATH[0]!} color={dataColor} />
      <Riser at={POWER_PATH[0]!} color={save.breakerTripped ? "#ff5b6a" : "#ff9a3c"} />
      <Joints points={DATA_PATH} color={dataColor} />
      <Joints points={POWER_PATH} color={save.breakerTripped ? "#ff5b6a" : "#ff9a3c"} />
      {lineUp && powered ? <LanLoop /> : null}
      {lineUp && packets > 0 ? <Packets points={DATA_PATH} count={Math.min(4, packets)} color="#e8fff8" /> : null}

      <Ont live={lineUp} bridged={save.boxBridged} tripped={save.breakerTripped} quiet={poster} />
      <Breaker tripped={save.breakerTripped} watts={save.env.watts} />
      <Rack save={save} focus={focus} onPick={pick} />
      {save.router.owned && !save.router.racked ? <LooseRouter /> : null}
      {save.ac.owned ? <Ac on={save.ac.on && !save.breakerTripped} /> : null}
      <Bench backup={save.backupWired} probe={save.probeWired} />
      <FloorMark text="GARAGE" position={[1.35, 0.03, 2.55]} />
      <FloorMark text="UPLINK" position={[2.15, 0.03, -2.35]} color="rgba(62,224,194,0.7)" />
    </>
  );
}

function Rig({ poster }: { poster: boolean }) {
  const { camera, size } = useThree();
  const t = useRef(0);
  useLayoutEffect(() => {
    const cam = camera as THREE.OrthographicCamera;
    const span = poster ? 10.2 : 6.3;
    cam.zoom = THREE.MathUtils.clamp(size.height / span, 26, 160);
    cam.position.set(7.4, 7.6, 7.4);
    cam.lookAt(0, 1.05, 0.15);
    cam.updateProjectionMatrix();
  }, [camera, poster, size.height, size.width]);
  useFrame((_, delta) => {
    if (!poster) return;
    const dt = Math.min(delta, 0.1);
    t.current += dt;
    const cam = camera as THREE.OrthographicCamera;
    const ang = Math.PI / 4 + Math.sin(t.current * 0.22) * 0.07;
    cam.position.set(Math.sin(ang) * 10.2, 7.5, Math.cos(ang) * 10.2);
    cam.lookAt(0, 1.05, 0.15);
  });
  return null;
}

function Floor() {
  return (
    <group>
      <mesh
        position={[0, -0.06, 0]}
        onClick={(e) => {
          e.stopPropagation();
          useFocus.getState().pick(null);
        }}
      >
        <boxGeometry args={[48, 0.08, 40]} />
        <meshBasicMaterial color="#070b12" toneMapped={false} />
      </mesh>
      <Grid
        raycast={noRaycast}
        position={[0, 0.015, 0]}
        args={[40, 32]}
        cellSize={0.5}
        cellThickness={0.65}
        cellColor="#16384a"
        sectionSize={2}
        sectionThickness={1.15}
        sectionColor="#2a8eab"
        fadeDistance={22}
        fadeStrength={1.15}
        infiniteGrid
        followCamera={false}
      />
    </group>
  );
}

function RoomFrame() {
  const corners: [number, number][] = [
    [-4.9, -3.75],
    [4.9, -3.75],
    [4.9, 3.45],
    [-4.9, 3.45],
  ];
  return (
    <group>
      {corners.map(([x, z], i) => (
        <NeonBox key={i} position={[x, 1.28, z]} size={[0.07, 2.56, 0.07]} color="#3ec8de" silent />
      ))}
      <NeonBox position={[-2.55, 2.52, -3.75]} size={[4.5, 0.05, 0.05]} color="#2a9eb4" silent />
      <NeonBox position={[2.55, 2.52, -3.75]} size={[4.5, 0.05, 0.05]} color="#2a9eb4" silent />
      <NeonBox position={[4.9, 2.52, -0.15]} size={[0.05, 0.05, 6.9]} color="#2a9eb4" silent />
      <NeonBox position={[-4.9, 2.52, -0.15]} size={[0.05, 0.05, 6.9]} color="#2a9eb4" silent />
      <NeonBox position={[0, 2.52, 3.45]} size={[9.6, 0.05, 0.05]} color="#2a9eb4" silent />
      <mesh raycast={noRaycast} position={[-1.7, 2.42, -0.6]}>
        <boxGeometry args={[2.6, 0.035, 0.08]} />
        <meshBasicMaterial color="#bffff4" toneMapped={false} />
      </mesh>
      <mesh raycast={noRaycast} position={[2.3, 2.42, 0.4]}>
        <boxGeometry args={[1.7, 0.035, 0.08]} />
        <meshBasicMaterial color="#7ee7ff" toneMapped={false} />
      </mesh>
      {Array.from({ length: 8 }, (_, i) => (
        <mesh raycast={noRaycast} key={i} position={[0, 0.55 + i * 0.22, -3.68]}>
          <boxGeometry args={[1.7, 0.045, 0.04]} />
          <meshBasicMaterial color={i % 2 ? "#163040" : "#1c3c4c"} toneMapped={false} />
        </mesh>
      ))}
      <NeonBox position={[0, 2.35, -3.68]} size={[1.85, 0.05, 0.05]} color="#5cefff" silent />
    </group>
  );
}

function NeonBox({
  position,
  size,
  color = "#7af6ff",
  dim = false,
  silent = false,
}: {
  position?: [number, number, number];
  size: [number, number, number];
  color?: string;
  dim?: boolean;
  silent?: boolean;
}) {
  const [w, h, d] = size;
  const pad = dim ? 0.012 : 0.02;
  const shell: [number, number, number] = [
    1 + (pad * 2) / Math.max(w, 0.02),
    1 + (pad * 2) / Math.max(h, 0.02),
    1 + (pad * 2) / Math.max(d, 0.02),
  ];
  const raycast = silent ? noRaycast : undefined;
  return (
    <group position={position}>
      <mesh raycast={raycast}>
        <boxGeometry args={size} />
        <meshBasicMaterial color="#070b12" toneMapped={false} />
      </mesh>
      <mesh raycast={noRaycast} scale={shell}>
        <boxGeometry args={size} />
        <meshBasicMaterial color={color} side={THREE.BackSide} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Bays({ w, h, z, color }: { w: number; h: number; z: number; color: string }) {
  const n = Math.max(2, Math.min(7, Math.round(h / 0.055)));
  const tex = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 32;
    canvas.height = 64;
    const g = canvas.getContext("2d");
    if (!g) return null;
    g.clearRect(0, 0, 32, 64);
    g.fillStyle = color;
    const gap = 64 / (n + 1);
    const bar = Math.max(2, gap * 0.42);
    for (let i = 0; i < n; i++) g.fillRect(2, gap * (i + 1) - bar / 2, 28, bar);
    const map = new THREE.CanvasTexture(canvas);
    map.needsUpdate = true;
    return map;
  }, [color, n]);
  useEffect(() => () => tex?.dispose(), [tex]);
  if (!tex) return null;
  return (
    <mesh raycast={noRaycast} position={[w * -0.06, 0, z]}>
      <planeGeometry args={[w * 0.72, h]} />
      <meshBasicMaterial map={tex} transparent toneMapped={false} depthWrite={false} />
    </mesh>
  );
}

function ribbonFromPoints(points: [number, number][], width: number, y: number) {
  const vert: number[] = [];
  const idx: number[] = [];
  const hw = width / 2;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i] ?? [0, 0];
    const p1 = points[i + 1] ?? p0;
    const dx = p1[0] - p0[0];
    const dz = p1[1] - p0[1];
    const len = Math.hypot(dx, dz) || 1;
    const ux = dx / len;
    const uz = dz / len;
    const extend = hw * 0.9;
    const sx = -uz * hw;
    const sz = ux * hw;
    const ax = p0[0] - ux * (i === 0 ? 0 : extend);
    const az = p0[1] - uz * (i === 0 ? 0 : extend);
    const bx = p1[0] + ux * (i === points.length - 2 ? 0 : extend);
    const bz = p1[1] + uz * (i === points.length - 2 ? 0 : extend);
    const base = vert.length / 3;
    vert.push(ax + sx, y, az + sz, ax - sx, y, az - sz, bx + sx, y, bz + sz, bx - sx, y, bz - sz);
    idx.push(base, base + 1, base + 2, base + 1, base + 3, base + 2);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(vert, 3));
  geo.setIndex(idx);
  return geo;
}

function Ribbon({ points, color, width, y = 0.028 }: { points: [number, number][]; color: string; width: number; y?: number }) {
  const core = useMemo(() => ribbonFromPoints(points, width, y), [points, width, y]);
  const glow = useMemo(() => ribbonFromPoints(points, width * 2.5, y - 0.006), [points, width, y]);
  useEffect(
    () => () => {
      core.dispose();
      glow.dispose();
    },
    [core, glow],
  );
  return (
    <group>
      <mesh geometry={glow} raycast={noRaycast}>
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.28}
          depthWrite={false}
          toneMapped={false}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh geometry={core} raycast={noRaycast}>
        <meshBasicMaterial color={color} toneMapped={false} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function Riser({ at, color }: { at: [number, number]; color: string }) {
  return (
    <mesh raycast={noRaycast} position={[at[0], 0.58, at[1]]}>
      <boxGeometry args={[0.045, 1.16, 0.045]} />
      <meshBasicMaterial color={color} toneMapped={false} />
    </mesh>
  );
}

function Joints({ points, color }: { points: [number, number][]; color: string }) {
  return (
    <group>
      {points.slice(1, -1).map(([x, z], i) => (
        <mesh key={i} raycast={noRaycast} position={[x, 0.04, z]}>
          <boxGeometry args={[0.12, 0.025, 0.12]} />
          <meshBasicMaterial color={color} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

function LanLoop() {
  return <Ribbon points={LAN_LOOP} color="#7dffb0" width={0.03} y={0.022} />;
}

function Ont({ live, bridged, tripped, quiet }: { live: boolean; bridged: boolean; tripped: boolean; quiet?: boolean }) {
  const color = tripped || !live ? "#ff5b6a" : bridged ? "#ffb15a" : "#5cefff";
  return (
    <group
      position={[3.55, 1.15, -3.55]}
      onClick={(e) => {
        e.stopPropagation();
        if (!quiet) go("net");
      }}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "";
      }}
    >
      <NeonBox size={[0.42, 0.62, 0.1]} color={color} />
      <Bays w={0.42} h={0.4} z={0.06} color={color} />
      <Led position={[0.12, 0.18, 0.07]} color={color} on={live && !tripped} />
      <Led position={[0.12, 0.02, 0.07]} color="#7dffb0" on={live && !tripped} />
    </group>
  );
}

function Breaker({ tripped, watts }: { tripped: boolean; watts: number }) {
  const hot = watts > 2800;
  const color = tripped ? "#ff5b6a" : hot ? "#ffb15a" : "#7dffb0";
  return (
    <group
      position={[-4.72, 1.2, -0.35]}
      onClick={(e) => {
        e.stopPropagation();
        if (tripped) act((s) => resetBreaker(s));
      }}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "";
      }}
    >
      <NeonBox size={[0.1, 0.55, 0.38]} color={color} />
      <Led position={[0.06, 0.14, 0]} color={color} on={!tripped} />
    </group>
  );
}

function Rack({ save, focus, onPick }: { save: Save; focus: string | null; onPick: (id: string | null) => void }) {
  const hot = save.env.indoor >= 34 || save.env.throttle < 1;
  const posts = [
    [-0.5, -0.58],
    [0.5, -0.58],
    [-0.5, 0.62],
    [0.5, 0.62],
  ] as const;
  return (
    <group position={RACK}>
      {posts.map(([x, z], i) => (
        <mesh key={i} raycast={noRaycast} position={[x, 1.32, z]}>
          <boxGeometry args={[0.045, 2.64, 0.045]} />
          <meshBasicMaterial color="#9befff" toneMapped={false} />
        </mesh>
      ))}
      <NeonBox position={[0, 2.62, 0.02]} size={[1.08, 0.05, 1.28]} color="#5cefff" silent />
      <NeonBox position={[0, 0.03, 0.02]} size={[1.08, 0.04, 1.28]} color="#2a8eab" silent />
      {save.servers
        .filter((srv) => srv.uStart)
        .map((srv) => (
          <ServerUnit key={srv.id} srv={srv} hot={hot} selected={focus === srv.id} onPick={() => onPick(srv.id)} />
        ))}
      {save.router.racked && save.router.uStart ? (
        <Appliance uStart={save.router.uStart} on={save.router.powered && !save.breakerTripped} label="RTR" />
      ) : null}
    </group>
  );
}

function ServerUnit({
  srv,
  hot,
  selected,
  onPick,
}: {
  srv: Server;
  hot: boolean;
  selected: boolean;
  onPick: () => void;
}) {
  const h = Math.max(0.28, srv.u * U - 0.03);
  const y = 0.08 + ((srv.uStart ?? 1) - 1) * U + h / 2;
  const dead = srv.diskDead;
  const on = srv.powered && !dead;
  const edge = selected ? "#f7fffb" : dead ? "#ff5b6a" : hot && on ? "#ffb15a" : on ? "#d8fff8" : "#5cefff";
  const bay = dead ? "#ff5b6a" : hot && on ? "#ff9a3c" : on ? "#7dffb0" : "#3ee0c2";
  const vms = useGame((s) => s.save.vms.filter((v) => v.hostId === srv.id && v.status === "running").length);
  const plate = useLabel(srv.name, on ? "#d8fff6" : "#6d8494");
  const wave = useWave(on ? (hot ? "#ffb15a" : "#7dffb0") : "#245868", on);
  return (
    <group
      position={[0, y, 0.04]}
      onClick={(e) => {
        e.stopPropagation();
        onPick();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "";
      }}
    >
      <NeonBox size={[0.9, h, 1.05]} color={edge} />
      <Bays w={0.9} h={h * 0.7} z={0.56} color={bay} />
      {plate ? (
        <mesh position={[-0.08, h * 0.28, 0.57]}>
          <planeGeometry args={[0.46, 0.1]} />
          <meshBasicMaterial map={plate} transparent toneMapped={false} />
        </mesh>
      ) : null}
      {wave ? (
        <mesh position={[-0.16, -h * 0.02, 0.57]}>
          <planeGeometry args={[0.28, 0.1]} />
          <meshBasicMaterial map={wave} transparent toneMapped={false} />
        </mesh>
      ) : null}
      <Led position={[0.34, h * 0.28, 0.57]} color={on ? "#7dffb0" : "#245868"} on={on} />
      {srv.hypervisor ? <Led position={[0.32, h * 0.1, 0.53]} color="#7ee7ff" on={on} /> : null}
      {Array.from({ length: Math.min(5, vms) }, (_, i) => (
        <mesh key={i} raycast={noRaycast} position={[-0.28 + i * 0.07, -h * 0.32, 0.53]}>
          <boxGeometry args={[0.04, 0.018, 0.01]} />
          <meshBasicMaterial color="#7dffb0" toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

function Appliance({ uStart, on, label }: { uStart: number; on: boolean; label: string }) {
  const h = U - 0.035;
  const y = 0.08 + (uStart - 1) * U + h / 2;
  const plate = useLabel(label, on ? "#d8fff6" : "#6d8494", 128, 64);
  const color = on ? "#7ee7ff" : "#1d4e60";
  return (
    <group position={[0, y, 0.04]}>
      <NeonBox size={[0.86, h, 1.02]} color={color} dim={!on} silent />
      {plate ? (
        <mesh position={[-0.12, 0, 0.53]}>
          <planeGeometry args={[0.28, 0.08]} />
          <meshBasicMaterial map={plate} transparent toneMapped={false} />
        </mesh>
      ) : null}
      {[0, 1, 2, 3].map((i) => (
        <Led key={i} position={[0.1 + i * 0.08, 0, 0.53]} color="#7dffb0" on={on} />
      ))}
    </group>
  );
}

function LooseRouter() {
  return (
    <group position={[-2.7, 0.62, 2.15]}>
      <NeonBox size={[0.62, 0.12, 0.36]} color="#24566a" dim silent />
      <Led position={[0.2, 0.02, 0.19]} color="#24566a" on={false} />
    </group>
  );
}

function Ac({ on }: { on: boolean }) {
  const fan = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (fan.current && on) fan.current.rotation.z += Math.min(delta, 0.1) * 6;
  });
  const color = on ? "#5ef2d0" : "#245066";
  return (
    <group position={[3.05, 0, 1.7]}>
      <NeonBox position={[0, 0.55, 0]} size={[1.15, 0.85, 0.7]} color={color} dim={!on} silent />
      <mesh raycast={noRaycast} position={[0, 1.0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.22, 0.38, 28]} />
        <meshBasicMaterial color={color} toneMapped={false} side={THREE.DoubleSide} />
      </mesh>
      <group ref={fan} position={[0, 1.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        {[0, 1, 2].map((i) => (
          <mesh key={i} raycast={noRaycast} rotation={[0, 0, i * (Math.PI / 3)]}>
            <boxGeometry args={[0.62, 0.05, 0.02]} />
            <meshBasicMaterial color="#d5fff4" toneMapped={false} />
          </mesh>
        ))}
      </group>
      <group position={[0, 0.55, 0.36]}>
        <Bays w={0.9} h={0.55} z={0} color={on ? "#3ee0c2" : "#143848"} />
      </group>
    </group>
  );
}

function Bench({ backup, probe }: { backup: boolean; probe: boolean }) {
  return (
    <group position={[-3.15, 0, 2.2]}>
      <NeonBox position={[0, 0.4, 0]} size={[1.7, 0.06, 0.62]} color="#3a4e5c" dim silent />
      {[-0.72, 0.72].map((x) => (
        <mesh key={x} raycast={noRaycast} position={[x, 0.18, 0]}>
          <boxGeometry args={[0.05, 0.36, 0.5]} />
          <meshBasicMaterial color="#121820" toneMapped={false} />
        </mesh>
      ))}
      <NeonBox position={[0.42, 0.58, 0]} size={[0.42, 0.26, 0.04]} color={backup ? "#3ee0c2" : "#1d4e60"} dim={!backup} silent />
      {probe ? <NeonBox position={[-0.42, 0.5, 0.08]} size={[0.22, 0.07, 0.16]} color="#7ee7ff" silent /> : null}
    </group>
  );
}

function Packets({ points, count, color }: { points: [number, number][]; count: number; color: string }) {
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const samples = useMemo(() => samplePath(points, 96), [points]);
  useFrame((state) => {
    const time = state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      const mesh = refs.current[i];
      if (!mesh) continue;
      const p = samples[Math.floor(((time * 0.18 + i / count) % 1) * samples.length) % samples.length] ?? samples[0];
      if (!p) continue;
      mesh.position.set(p[0], 0.08, p[1]);
    }
  });
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <mesh
          key={i}
          raycast={noRaycast}
          ref={(node) => {
            refs.current[i] = node;
          }}
        >
          <boxGeometry args={[0.07, 0.035, 0.07]} />
          <meshBasicMaterial color={color} toneMapped={false} />
        </mesh>
      ))}
    </>
  );
}

function samplePath(points: [number, number][], steps: number): [number, number][] {
  const lengths = [0];
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1] ?? [0, 0];
    const cur = points[i] ?? prev;
    lengths.push(lengths[i - 1]! + Math.hypot(cur[0] - prev[0], cur[1] - prev[1]));
  }
  const total = lengths[lengths.length - 1] || 1;
  const out: [number, number][] = [];
  for (let s = 0; s < steps; s++) {
    const dist = (s / steps) * total;
    let seg = 1;
    while (seg < lengths.length - 1 && (lengths[seg] ?? 0) < dist) seg++;
    const a = lengths[seg - 1] ?? 0;
    const span = (lengths[seg] ?? a) - a || 1;
    const t = (dist - a) / span;
    const p0 = points[seg - 1] ?? [0, 0];
    const p1 = points[seg] ?? p0;
    out.push([p0[0] + (p1[0] - p0[0]) * t, p0[1] + (p1[1] - p0[1]) * t]);
  }
  return out;
}

function FloorMark({
  text,
  position,
  color = "rgba(120,255,230,0.8)",
}: {
  text: string;
  position: [number, number, number];
  color?: string;
}) {
  const tex = useLabel(text, color, 512, 128);
  if (!tex) return null;
  return (
    <mesh raycast={noRaycast} position={position} rotation={[-Math.PI / 2, 0, Math.PI / 4]}>
      <planeGeometry args={[2.4, 0.48]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

function Led({ position, color, on }: { position: [number, number, number]; color: string; on: boolean }) {
  const mat = useRef<THREE.MeshBasicMaterial>(null);
  useEffect(() => {
    const material = mat.current;
    if (!material) return;
    const entry = { mat: material, on };
    ledMats.push(entry);
    return () => {
      const index = ledMats.indexOf(entry);
      if (index >= 0) ledMats.splice(index, 1);
    };
  }, [on]);
  return (
    <mesh raycast={noRaycast} position={position}>
      <boxGeometry args={[0.045, 0.045, 0.02]} />
      <meshBasicMaterial ref={mat} color={color} transparent toneMapped={false} />
    </mesh>
  );
}

function useLabel(text: string, color: string, w = 256, h = 64) {
  const tex = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const g = canvas.getContext("2d");
    if (!g) return null;
    g.clearRect(0, 0, w, h);
    g.fillStyle = color;
    g.font = `600 ${Math.floor(h * 0.46)}px monospace`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(text, w / 2, h / 2 + 2);
    const map = new THREE.CanvasTexture(canvas);
    map.needsUpdate = true;
    return map;
  }, [text, color, w, h]);
  useEffect(() => () => tex?.dispose(), [tex]);
  return tex;
}

function useWave(color: string, on: boolean) {
  const tex = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 160;
    canvas.height = 48;
    const g = canvas.getContext("2d");
    if (!g) return null;
    g.clearRect(0, 0, 160, 48);
    g.strokeStyle = color;
    g.lineWidth = 2;
    g.beginPath();
    for (let x = 0; x < 160; x++) {
      const y = 24 + Math.sin(x * 0.28) * (on ? 12 : 2) + Math.sin(x * 0.09) * (on ? 5 : 1);
      if (x === 0) g.moveTo(x, y);
      else g.lineTo(x, y);
    }
    g.stroke();
    const map = new THREE.CanvasTexture(canvas);
    map.needsUpdate = true;
    return map;
  }, [color, on]);
  useEffect(() => () => tex?.dispose(), [tex]);
  return tex;
}
