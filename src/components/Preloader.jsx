import { useRef, useState, useEffect, Suspense, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const DURATION = 4.05;
const APPROACH_START = 0.3;
const KICK_START = 1.45;
const BALL_FLY_START = 1.78;
const IMPACT_TIME = 2.86;
const LOGO_REVEAL_START = 3.08;

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const smoothStep = (edge0, edge1, x) => {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};
const CRACK_LINES = [
  { angle: -12, length: 26, top: 51, left: 50 },
  { angle: 18, length: 22, top: 51, left: 50 },
  { angle: 42, length: 30, top: 51, left: 50 },
  { angle: -35, length: 33, top: 51, left: 50 },
  { angle: 78, length: 20, top: 51, left: 50 },
  { angle: -82, length: 18, top: 51, left: 50 },
  { angle: 128, length: 28, top: 51, left: 50 },
  { angle: -138, length: 24, top: 51, left: 50 },
];

function Stadium() {
  const stripeZ = [22, 4, -14, -32, -50, -68];

  return (
    <group position={[0, 0, 0]}>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.01, 0]}
        receiveShadow
      >
        <planeGeometry args={[95, 145]} />
        <meshStandardMaterial
          color="#2f7f3f"
          roughness={0.94}
          metalness={0.02}
        />
      </mesh>

      {stripeZ.map((z, i) => (
        <mesh
          key={`stripe-${z}`}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, -0.006 + i * 0.0004, z]}
          receiveShadow
        >
          <planeGeometry args={[95, 18]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? "#2b7339" : "#368846"}
            roughness={0.96}
            metalness={0.01}
          />
        </mesh>
      ))}

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, -29]} receiveShadow>
        <ringGeometry args={[8.9, 9.25, 72]} />
        <meshStandardMaterial color="#f7f8f4" roughness={0.44} metalness={0.06} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.013, -29]} receiveShadow>
        <circleGeometry args={[0.23, 28]} />
        <meshStandardMaterial color="#f7f8f4" roughness={0.44} metalness={0.06} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, -29]} receiveShadow>
        <planeGeometry args={[0.32, 90]} />
        <meshStandardMaterial color="#f7f8f4" roughness={0.44} metalness={0.06} />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.011, -29]} receiveShadow>
        <ringGeometry args={[44.8, 45.1, 4, 1, Math.PI / 4, Math.PI / 2]} />
        <meshStandardMaterial color="#f6f7f5" roughness={0.45} metalness={0.05} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.011, -29]} receiveShadow>
        <ringGeometry args={[44.8, 45.1, 4, 1, (3 * Math.PI) / 4, Math.PI / 2]} />
        <meshStandardMaterial color="#f6f7f5" roughness={0.45} metalness={0.05} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.011, -29]} receiveShadow>
        <ringGeometry args={[44.8, 45.1, 4, 1, (-3 * Math.PI) / 4, Math.PI / 2]} />
        <meshStandardMaterial color="#f6f7f5" roughness={0.45} metalness={0.05} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.011, -29]} receiveShadow>
        <ringGeometry args={[44.8, 45.1, 4, 1, -Math.PI / 4, Math.PI / 2]} />
        <meshStandardMaterial color="#f6f7f5" roughness={0.45} metalness={0.05} />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -67]} receiveShadow>
        <ringGeometry args={[9.1, 9.45, 64]} />
        <meshStandardMaterial color="#f6f7f5" roughness={0.45} metalness={0.05} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -74]} receiveShadow>
        <planeGeometry args={[40.5, 0.33]} />
        <meshStandardMaterial color="#f6f7f5" roughness={0.45} metalness={0.05} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-20.1, 0.01, -67]} receiveShadow>
        <planeGeometry args={[0.33, 14]} />
        <meshStandardMaterial color="#f6f7f5" roughness={0.45} metalness={0.05} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[20.1, 0.01, -67]} receiveShadow>
        <planeGeometry args={[0.33, 14]} />
        <meshStandardMaterial color="#f6f7f5" roughness={0.45} metalness={0.05} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.011, -58.4]} receiveShadow>
        <ringGeometry args={[9.08, 9.4, 48, 1, 0.31, 2.52]} />
        <meshStandardMaterial color="#f6f7f5" roughness={0.45} metalness={0.05} />
      </mesh>

      <group position={[0, 0, -74]}>
        <mesh position={[-3.7, 1.2, -0.14]} castShadow>
          <boxGeometry args={[0.16, 2.4, 0.16]} />
          <meshStandardMaterial color="#f8f8f8" roughness={0.32} metalness={0.26} />
        </mesh>
        <mesh position={[3.7, 1.2, -0.14]} castShadow>
          <boxGeometry args={[0.16, 2.4, 0.16]} />
          <meshStandardMaterial color="#f8f8f8" roughness={0.32} metalness={0.26} />
        </mesh>
        <mesh position={[0, 2.36, -0.14]} castShadow>
          <boxGeometry args={[7.55, 0.16, 0.16]} />
          <meshStandardMaterial color="#f8f8f8" roughness={0.32} metalness={0.26} />
        </mesh>
      </group>

      <mesh position={[0, 8, -63]} receiveShadow>
        <boxGeometry args={[112, 16, 5]} />
        <meshStandardMaterial
          color="#111216"
          roughness={0.9}
          metalness={0.08}
          emissive="#151515"
          emissiveIntensity={0.2}
        />
      </mesh>

      <mesh position={[-45, 6, 0]} receiveShadow>
        <boxGeometry args={[5, 12, 145]} />
        <meshStandardMaterial
          color="#0e0e0e"
          roughness={0.95}
          metalness={0.05}
        />
      </mesh>

      <mesh position={[45, 6, 0]} receiveShadow>
        <boxGeometry args={[5, 12, 145]} />
        <meshStandardMaterial
          color="#0e0e0e"
          roughness={0.95}
          metalness={0.05}
        />
      </mesh>

      <mesh position={[-30, 25, -50]}>
        <sphereGeometry args={[1.4, 12, 12]} />
        <meshStandardMaterial
          color="#ffeb3b"
          roughness={0.5}
          metalness={0.4}
          emissive="#ffeb3b"
          emissiveIntensity={0.6}
        />
      </mesh>
      <mesh position={[30, 25, -50]}>
        <sphereGeometry args={[1.4, 12, 12]} />
        <meshStandardMaterial
          color="#ffeb3b"
          roughness={0.5}
          metalness={0.4}
          emissive="#ffeb3b"
          emissiveIntensity={0.6}
        />
      </mesh>
      <mesh position={[0, 28, 50]}>
        <sphereGeometry args={[1.7, 12, 12]} />
        <meshStandardMaterial
          color="#fff8dc"
          roughness={0.4}
          metalness={0.3}
          emissive="#fff8dc"
          emissiveIntensity={0.5}
        />
      </mesh>
    </group>
  );
}

function Player({ runProgressRef, kickProgressRef }) {
  const group = useRef();
  const legRef = useRef();
  const leftLegRef = useRef();
  const upperBodyRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();

  useFrame(() => {
    if (!group.current) return;
    const r = runProgressRef.current;
    const k = kickProgressRef.current;
    const runZ = -42 + easeOutCubic(r) * 11.2;
    const bodyBob = Math.sin(r * Math.PI * 5.2) * 0.05 * (1 - k * 0.6);
    group.current.position.set(0, bodyBob, runZ);
    group.current.rotation.y = Math.sin(r * Math.PI * 2.8) * 0.03;

    if (upperBodyRef.current) {
      upperBodyRef.current.rotation.x = -0.08 + Math.sin(r * Math.PI * 3.3) * 0.045;
    }

    if (leftArmRef.current && rightArmRef.current) {
      const armSwing = Math.sin(r * Math.PI * 4.6) * 0.35 * (1 - k * 0.45);
      leftArmRef.current.rotation.x = -0.2 - armSwing;
      rightArmRef.current.rotation.x = -0.2 + armSwing;
    }

    if (leftLegRef.current) {
      const stride = Math.sin(r * Math.PI * 4.6) * (1 - k) * 0.2;
      leftLegRef.current.rotation.x = stride;
    }

    if (legRef.current) {
      const windup = smoothStep(0.04, 0.38, k) * 0.55;
      const swing = smoothStep(0.38, 0.78, k) * 1.5;
      const follow = smoothStep(0.78, 1, k) * 0.6;
      legRef.current.rotation.x = windup - swing + follow;
      legRef.current.rotation.z = -smoothStep(0.28, 0.82, k) * 0.12;
    }
  });

  return (
    <group ref={group}>
      <group ref={upperBodyRef}>
        <mesh position={[0, 1.35, 0]} castShadow>
          <capsuleGeometry args={[0.22, 0.62, 5, 10]} />
          <meshStandardMaterial color="#18253f" roughness={0.72} metalness={0.14} />
        </mesh>
        <mesh position={[0, 1.69, 0.03]} castShadow>
          <cylinderGeometry args={[0.07, 0.08, 0.12, 14]} />
          <meshStandardMaterial color="#b88358" roughness={0.72} metalness={0.02} />
        </mesh>

        <mesh position={[0, 1.3, 0.18]} castShadow>
          <boxGeometry args={[0.24, 0.58, 0.03]} />
          <meshStandardMaterial
            color="#f0f2f6"
            roughness={0.46}
            metalness={0.24}
          />
        </mesh>

        <mesh position={[-0.16, 1.3, 0.18]} castShadow>
          <boxGeometry args={[0.03, 0.54, 0.04]} />
          <meshStandardMaterial color="#ccd5e0" roughness={0.5} metalness={0.15} />
        </mesh>
        <mesh position={[0.16, 1.3, 0.18]} castShadow>
          <boxGeometry args={[0.03, 0.54, 0.04]} />
          <meshStandardMaterial color="#ccd5e0" roughness={0.5} metalness={0.15} />
        </mesh>

        <mesh position={[0, 2.02, 0]} castShadow>
          <sphereGeometry args={[0.19, 22, 22]} />
          <meshStandardMaterial
            color="#b88358"
            roughness={0.72}
            metalness={0.03}
          />
        </mesh>

        <mesh position={[0, 2.2, -0.01]} castShadow>
          <sphereGeometry args={[0.2, 20, 12]} />
          <meshStandardMaterial color="#1a1a1d" roughness={0.88} metalness={0.01} />
        </mesh>

        <mesh position={[0, 2.08, 0.15]} castShadow>
          <boxGeometry args={[0.22, 0.07, 0.04]} />
          <meshStandardMaterial color="#101015" roughness={0.84} metalness={0.04} />
        </mesh>

        <mesh position={[0, 1.92, 0.17]} castShadow>
          <boxGeometry args={[0.13, 0.02, 0.02]} />
          <meshStandardMaterial color="#111111" roughness={0.5} metalness={0.25} />
        </mesh>

        <mesh position={[0, 1.79, 0.17]} castShadow>
          <boxGeometry args={[0.11, 0.02, 0.02]} />
          <meshStandardMaterial color="#5c321f" roughness={0.7} metalness={0.04} />
        </mesh>

        <mesh position={[0, 1.52, 0.13]} castShadow>
          <boxGeometry args={[0.14, 0.18, 0.02]} />
          <meshStandardMaterial
            color="#f3f5f8"
            roughness={0.42}
            metalness={0.22}
          />
        </mesh>
        <mesh position={[0, 1.19, 0.13]} castShadow>
          <boxGeometry args={[0.12, 0.12, 0.02]} />
          <meshStandardMaterial color="#ffffff" roughness={0.4} metalness={0.24} />
        </mesh>

        <group ref={leftArmRef} position={[-0.3, 1.22, 0]}>
            <mesh castShadow>
              <capsuleGeometry args={[0.07, 0.58, 4, 8]} />
              <meshStandardMaterial color="#1f2d4a" roughness={0.7} metalness={0.12} />
            </mesh>
          <mesh position={[0, -0.36, 0]} castShadow>
            <sphereGeometry args={[0.06, 10, 10]} />
            <meshStandardMaterial color="#b88358" roughness={0.76} metalness={0.02} />
          </mesh>
        </group>

        <group ref={rightArmRef} position={[0.3, 1.22, 0]}>
            <mesh castShadow>
              <capsuleGeometry args={[0.07, 0.58, 4, 8]} />
              <meshStandardMaterial color="#1f2d4a" roughness={0.7} metalness={0.12} />
            </mesh>
          <mesh position={[0, -0.36, 0]} castShadow>
            <sphereGeometry args={[0.06, 10, 10]} />
            <meshStandardMaterial color="#b88358" roughness={0.76} metalness={0.02} />
          </mesh>
          <mesh position={[0, -0.11, 0.08]} castShadow>
            <torusGeometry args={[0.07, 0.012, 8, 18]} />
            <meshStandardMaterial
              color="#f2f2f2"
              roughness={0.3}
              metalness={0.35}
            />
          </mesh>
        </group>
      </group>

      <mesh position={[0, 0.67, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.24, 0.48, 14]} />
        <meshStandardMaterial color="#f9fafb" roughness={0.43} metalness={0.25} />
      </mesh>

      <mesh position={[0, 0.83, 0.15]} castShadow>
        <boxGeometry args={[0.22, 0.04, 0.03]} />
        <meshStandardMaterial
          color="#243c7a"
          roughness={0.52}
          metalness={0.08}
        />
      </mesh>

      <group ref={leftLegRef} position={[-0.11, 0.14, 0]}>
        <mesh castShadow>
          <capsuleGeometry args={[0.08, 0.72, 5, 10]} />
          <meshStandardMaterial color="#f7f8fa" roughness={0.48} metalness={0.18} />
        </mesh>

        <mesh position={[0, -0.45, 0]} castShadow>
          <cylinderGeometry args={[0.085, 0.085, 0.16, 12]} />
          <meshStandardMaterial
            color="#ffffff"
            roughness={0.3}
            metalness={0.28}
          />
        </mesh>

        <mesh position={[0, -0.58, 0.08]} castShadow>
          <boxGeometry args={[0.2, 0.13, 0.31]} />
          <meshStandardMaterial color="#16181c" roughness={0.34} metalness={0.28} />
        </mesh>
        <mesh position={[0, -0.58, 0.16]} castShadow>
          <boxGeometry args={[0.17, 0.04, 0.1]} />
          <meshStandardMaterial
            color="#e8ecef"
            roughness={0.36}
            metalness={0.24}
          />
        </mesh>
      </group>

      <group ref={legRef} position={[0.11, 0.14, 0.13]}>
        <mesh castShadow>
          <capsuleGeometry args={[0.08, 0.72, 5, 10]} />
          <meshStandardMaterial color="#f7f8fa" roughness={0.48} metalness={0.18} />
        </mesh>

        <mesh position={[0, -0.45, 0]} castShadow>
          <cylinderGeometry args={[0.085, 0.085, 0.16, 12]} />
          <meshStandardMaterial
            color="#ffffff"
            roughness={0.3}
            metalness={0.28}
          />
        </mesh>

        <mesh position={[0, -0.58, 0.08]} castShadow>
          <boxGeometry args={[0.2, 0.13, 0.31]} />
          <meshStandardMaterial
            color="#16181c"
            roughness={0.34}
            metalness={0.28}
          />
        </mesh>
        <mesh position={[0, -0.58, 0.16]} castShadow>
          <boxGeometry args={[0.17, 0.04, 0.1]} />
          <meshStandardMaterial
            color="#e8ecef"
            roughness={0.36}
            metalness={0.24}
          />
        </mesh>

        <mesh position={[-0.05, -0.66, 0.09]} castShadow>
          <cylinderGeometry args={[0.015, 0.015, 0.055, 6]} />
          <meshStandardMaterial color="#7a7a7a" roughness={0.26} metalness={0.42} />
        </mesh>
        <mesh position={[0.05, -0.66, 0.09]} castShadow>
          <cylinderGeometry args={[0.015, 0.015, 0.055, 6]} />
          <meshStandardMaterial color="#7a7a7a" roughness={0.26} metalness={0.42} />
        </mesh>
      </group>

      <mesh position={[-0.24, 1.36, 0.21]} castShadow>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshStandardMaterial
          color="#ffffff"
          roughness={0.34}
          metalness={0.32}
        />
      </mesh>
      <mesh position={[0.24, 1.36, 0.21]} castShadow>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshStandardMaterial
          color="#ffffff"
          roughness={0.34}
          metalness={0.32}
        />
      </mesh>
    </group>
  );
}

function Ball({ phaseRef, flyProgressRef }) {
  const mesh = useRef();
  const startPos = useMemo(() => new THREE.Vector3(0, 0.23, -30.55), []);
  const impactPos = useMemo(() => new THREE.Vector3(0, 0.62, 4.25), []);

  useFrame(() => {
    if (!mesh.current) return;
    const phase = phaseRef.current;
    const fly = flyProgressRef.current;

    if (phase < 2) {
      mesh.current.position.copy(startPos);
      mesh.current.rotation.set(0, 0, 0);
      mesh.current.visible = true;
      return;
    }

    if (phase === 2) {
      const p = easeInOutCubic(fly);
      mesh.current.position.lerpVectors(startPos, impactPos, p);
      const ballisticLift = Math.sin(fly * Math.PI * 0.96) * 1.85;
      const gravityDrop = fly * fly * 0.35;
      mesh.current.position.y += ballisticLift - gravityDrop + fly * 0.3;
      const spinBoost = 0.28 + fly * 0.25;
      mesh.current.rotation.x += spinBoost;
      mesh.current.rotation.y += spinBoost * 0.56;
      mesh.current.rotation.z += spinBoost * 0.2;
      mesh.current.visible = true;
      return;
    }

    mesh.current.visible = false;
  });

  return (
    <mesh ref={mesh} position={[0, 0.23, -30.55]} castShadow>
      <sphereGeometry args={[0.23, 20, 20]} />
      <meshStandardMaterial
        color="#f8f8f8"
        roughness={0.28}
        metalness={0.08}
      />
    </mesh>
  );
}

function CameraRig({ impactShakeRef, kickProgressRef, ballFlyRef }) {
  useFrame((state) => {
    const kick = kickProgressRef.current;
    const fly = ballFlyRef.current;

    const kickPush = smoothStep(0.15, 1, kick) * 0.28;
    const flyBrace = smoothStep(0.05, 1, fly) * 0.2;

    const targetX = impactShakeRef.current.x;
    const targetY = 0.34 + impactShakeRef.current.y + fly * 0.08;
    const targetZ = 5.25 - kickPush - flyBrace + impactShakeRef.current.z;

    state.camera.position.set(targetX, targetY, targetZ);
    state.camera.rotation.z = impactShakeRef.current.roll;
    state.camera.lookAt(0, 0.72, -29);
  });
  return null;
}

function Scene({ progressRef }) {
  const runProgressRef = useRef(0);
  const kickProgressRef = useRef(0);
  const phaseRef = useRef(1);
  const flyProgressRef = useRef(0);
  const impactShakeRef = useRef({ x: 0, y: 0, z: 0, roll: 0 });

  useFrame(() => {
    const t = progressRef.current * DURATION;

    runProgressRef.current = clamp01(
      (t - APPROACH_START) / (KICK_START - APPROACH_START),
    );
    kickProgressRef.current = t < KICK_START ? 0 : clamp01((t - KICK_START) / 0.46);
    phaseRef.current = t < BALL_FLY_START ? 1 : t < IMPACT_TIME ? 2 : 3;
    flyProgressRef.current =
      t < BALL_FLY_START
        ? 0
        : clamp01((t - BALL_FLY_START) / (IMPACT_TIME - BALL_FLY_START));

    if (t >= IMPACT_TIME && t <= IMPACT_TIME + 0.62) {
      const local = (t - IMPACT_TIME) / 0.62;
      const decay = Math.exp(-local * 5.2);
      const tremor = Math.sin(local * Math.PI * 20) * decay;
      impactShakeRef.current.x = ((Math.random() - 0.5) * 0.22 + tremor * 0.14) * decay;
      impactShakeRef.current.y = (-0.78 + tremor * 0.12) * decay;
      impactShakeRef.current.z = -0.42 * decay;
      impactShakeRef.current.roll = ((Math.random() - 0.5) * 0.08 + tremor * 0.02) * decay;
    } else {
      impactShakeRef.current.x *= 0.9;
      impactShakeRef.current.y *= 0.78;
      impactShakeRef.current.z *= 0.76;
      impactShakeRef.current.roll *= 0.84;
    }
  });

  return (
    <>
      <fog attach="fog" args={["#081018", 22, 118]} />
      <ambientLight intensity={0.34} color="#dbe9ff" />
      <directionalLight
        position={[20, 30, 22]}
        intensity={1.45}
        castShadow
        shadow-mapSize={[1280, 1280]}
        shadow-camera-far={120}
        shadow-camera-left={-44}
        shadow-camera-right={44}
        shadow-camera-top={44}
        shadow-camera-bottom={-44}
      />
      <directionalLight position={[-24, 22, -20]} intensity={0.62} color="#9cd1ff" />
      <pointLight position={[0, 22, 45]} intensity={0.56} color="#ffe59a" />
      <pointLight position={[-26, 16, -44]} intensity={0.42} color="#ffb357" />
      <pointLight position={[26, 16, -44]} intensity={0.42} color="#ffb357" />
      <Stadium />
      <Player runProgressRef={runProgressRef} kickProgressRef={kickProgressRef} />
      <Ball phaseRef={phaseRef} flyProgressRef={flyProgressRef} />
      <CameraRig
        impactShakeRef={impactShakeRef}
        kickProgressRef={kickProgressRef}
        ballFlyRef={flyProgressRef}
      />
    </>
  );
}

function Overlay({ progress, showLogo }) {
  const t = progress * DURATION;
  const impactBlend =
    t >= IMPACT_TIME
      ? clamp01((t - IMPACT_TIME) / 0.22) * (1 - clamp01((t - IMPACT_TIME) / 0.65))
      : 0;
  const lensDarken = t >= IMPACT_TIME ? clamp01((t - IMPACT_TIME) / 0.35) : 0;
  const crackProgress = t >= IMPACT_TIME ? clamp01((t - IMPACT_TIME) / 0.28) : 0;
  const crackFade = t >= LOGO_REVEAL_START ? 1 - clamp01((t - LOGO_REVEAL_START) / 0.55) : 1;
  const crackOpacity = crackProgress * crackFade;
  const logoOpacity =
    t >= LOGO_REVEAL_START ? clamp01((t - LOGO_REVEAL_START) / 0.55) : 0;
  const logoScale =
    t >= LOGO_REVEAL_START
      ? 0.9 + easeOutCubic(clamp01((t - LOGO_REVEAL_START) / 0.65)) * 0.1
      : 0.9;
  const logoSlide =
    t >= LOGO_REVEAL_START
      ? (1 - easeOutCubic(clamp01((t - LOGO_REVEAL_START) / 0.52))) * 18
      : 18;

  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none bg-white"
        style={{ opacity: impactBlend * 0.78 }}
      />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: crackOpacity * 0.85,
          background:
            "radial-gradient(circle at 50% 52%, rgba(255,255,255,0.2) 0 2%, rgba(255,255,255,0.08) 3%, transparent 12%)",
        }}
      />

      {CRACK_LINES.map((line, i) => (
        <div
          key={`crack-${i}`}
          className="absolute pointer-events-none origin-left"
          style={{
            top: `${line.top}%`,
            left: `${line.left}%`,
            width: `${line.length * crackProgress}vw`,
            height: "1px",
            opacity: crackOpacity * 0.95,
            transform: `rotate(${line.angle}deg)`,
            background:
              "linear-gradient(90deg, rgba(255,255,255,0.8), rgba(210,220,255,0.45), rgba(255,255,255,0))",
            boxShadow: "0 0 2px rgba(255,255,255,0.7)",
          }}
        />
      ))}

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: crackOpacity * 0.5,
          background:
            "radial-gradient(circle at 50% 52%, transparent 0 14%, rgba(255,255,255,0.18) 14.5%, transparent 16%)",
        }}
      />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at center, rgba(0,0,0,0) 28%, rgba(0,0,0,${0.4 + lensDarken * 0.48}) 100%)`,
        }}
      />

      {showLogo && (
        <div
          className="relative z-[2] text-center transition-opacity duration-300"
          style={{
            opacity: logoOpacity,
            transform: `translateY(${logoSlide}px) scale(${logoScale})`,
          }}
        >
          <div
            className="absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(circle at center, rgba(56,189,248,0.28) 0%, transparent 72%)",
              filter: "blur(24px)",
            }}
          />

          <span
            className="block text-[clamp(2.2rem,7.8vw,3.8rem)] font-extrabold tracking-[0.18em] text-white"
            style={{
              textShadow:
                "0 0 30px rgba(56,189,248,0.7), 0 8px 20px rgba(0,0,0,0.6)",
            }}
          >
            SPORTS
          </span>
          <div
            className="mx-auto mt-2 h-[2px] w-[clamp(140px,32vw,280px)]"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.9) 50%, transparent 100%)",
              boxShadow: "0 0 14px rgba(255,255,255,0.35)",
            }}
          />
          <span className="mt-2 block text-[clamp(0.72rem,1.8vw,0.95rem)] tracking-[0.2em] text-white/85">
            GAME ON
          </span>
        </div>
      )}
    </div>
  );
}

export default function Preloader({ onComplete }) {
  const progressRef = useRef(0);
  const [progress, setProgress] = useState(0);
  const [showLogo, setShowLogo] = useState(false);

  useEffect(() => {
    const start = performance.now() / 1000;
    let raf;

    const tick = () => {
      const elapsed = performance.now() / 1000 - start;
      const p = clamp01(elapsed / DURATION);
      progressRef.current = p;
      setProgress(p);
      if (elapsed >= LOGO_REVEAL_START) setShowLogo(true);
      if (p >= 1) {
        setTimeout(onComplete, 250);
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-10 pointer-events-none bg-gradient-to-br from-slate-900 via-slate-950 to-black">
      <Canvas
        dpr={[1, 1.35]}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
        }}
        camera={{ position: [0, 0.34, 5.25], fov: 48 }}
        onCreated={({ gl }) => {
          gl.setClearColor("#05070a");
          gl.shadowMap.enabled = true;
          gl.shadowMap.type = THREE.PCFSoftShadowMap;
        }}
      >
        <Suspense fallback={null}>
          <Scene progressRef={progressRef} />
        </Suspense>
      </Canvas>
      <Overlay progress={progress} showLogo={showLogo} />
    </div>
  );
}
