'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { SVGLoader } from 'three-stdlib';

const MARK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="170" viewBox="0 0 200 170"><path fill="#fff" fill-rule="evenodd" d="M37.773 11.555C25.103 14.626 15.454 21.773 10.845 31.5l-2.843 6-.001 51.281c-.001 58.645-.362 56.47 7.895 47.597 5.023-5.398 60.824-65.933 92.354-100.19C119.112 24.387 128 14.373 128 13.937c0-.437-.707-1.501-1.571-2.366-1.38-1.379-6.53-1.561-42.25-1.488-31.053.064-42.034.412-46.406 1.472m100.977-.475c-3.47 2.021-2.18 6.611 3.583 12.744 2.933 3.122 14.252 15.801 25.154 28.176s20.461 22.652 21.242 22.838 2.286-.447 3.345-1.405c1.799-1.628 1.925-3.301 1.904-25.338-.019-20.799-.241-24.069-1.868-27.595-2.136-4.628-5.422-7.917-9.425-9.433-3.653-1.384-41.556-1.373-43.935.013m-1.436 81.61c-6.497 5.33-23.289 19.589-37.314 31.688a48014 48014 0 0 1-34.75 29.954c-14.774 12.708-18.154 11.787 42 11.453l51.25-.285 7.82-3.734c10.227-4.883 19.531-13.689 23.959-22.676l3.221-6.536.31-19.926c.332-21.417-.121-24.154-4.58-27.662-2.284-1.796-4.122-1.966-21.3-1.966h-18.801z"/></svg>`;

type Softbox = [x: number, y: number, z: number, width: number, height: number, brightness: number];

/** A tall light standing around the mark, at an angle from the viewer */
const strip = (degrees: number, width: number, brightness: number): Softbox => {
  const angle = THREE.MathUtils.degToRad(degrees);
  return [Math.sin(angle) * 9, 2.4, Math.cos(angle) * 9, width, 8, brightness];
};

const SOFTBOXES: Softbox[] = [
  [0, 7, 1, 12, 4, 5], // overhead
  strip(-40, 2.4, 2.6),
  strip(-13, 1.2, 1.2),
  strip(14, 2.8, 1.9),
  strip(46, 1.8, 3),
  [0, -6, 2, 8, 2, 0.5], // faint light from the floor
];

/**
 * A small photo studio for the metal to reflect: a dark room with bright softboxes.
 * Without something to reflect, polished metal renders black. The strips move across
 * the faces as the mark turns.
 */
function StudioReflections() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const room = new THREE.Scene();
    room.background = new THREE.Color('#141418');
    const disposables: { dispose: () => void }[] = [];
    for (const [x, y, z, w, h, power] of SOFTBOXES) {
      const geometry = new THREE.PlaneGeometry(w, h);
      const material = new THREE.MeshBasicMaterial({
        color: new THREE.Color().setScalar(power),
        side: THREE.DoubleSide,
        toneMapped: false,
      });
      const panel = new THREE.Mesh(geometry, material);
      panel.position.set(x, y, z);
      panel.lookAt(0, 0, 0);
      room.add(panel);
      disposables.push(geometry, material);
    }

    const pmrem = new THREE.PMREMGenerator(gl);
    const target = pmrem.fromScene(room, 0.03);
    scene.environment = target.texture;

    return () => {
      scene.environment = null;
      target.dispose();
      pmrem.dispose();
      disposables.forEach((d) => d.dispose());
    };
  }, [gl, scene]);

  return null;
}

// The still picture (public/images/hero-mark.webp) was rendered at this angle
const START = { x: 0.08, y: 0.3 };
const SWAY = 0.42;
const START_PHASE = Math.asin(START.y / SWAY);

function OrentyMark({ onReady }: { onReady: () => void }) {
  const groupRef = useRef<THREE.Group>(null);
  const frames = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });

  const geometry = useMemo(() => {
    const { paths } = new SVGLoader().parse(MARK_SVG);
    const geom = new THREE.ExtrudeGeometry(SVGLoader.createShapes(paths[0]), {
      depth: 16,
      bevelEnabled: true,
      bevelSegments: 5,
      bevelSize: 2.2,
      bevelThickness: 3,
      bevelOffset: -2.2, // cut the edge inwards so the logo keeps its exact outline
      curveSegments: 20,
    });
    geom.center();
    // SVG runs top to bottom. Turning the shape over (instead of a negative scale)
    // keeps its surfaces facing outwards, so light falls on them correctly.
    geom.rotateX(Math.PI);
    geom.scale(0.0078, 0.0078, 0.0078);
    return geom;
  }, []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useFrame(({ clock }) => {
    const group = groupRef.current;
    if (!group) return;
    const t = clock.elapsedTime;
    const targetX = START.x + Math.sin(t * 0.7) * 0.05 + pointer.current.y * 0.14;
    const targetY = Math.sin(t * 0.45 + START_PHASE) * SWAY + pointer.current.x * 0.22;
    group.position.y = Math.sin(t * 1.1) * 0.05;
    group.rotation.x += (targetX - group.rotation.x) * 0.06;
    group.rotation.y += (targetY - group.rotation.y) * 0.06;
    // The first frames are drawn: the still picture can fade out
    if (++frames.current === 3) onReady();
  });

  return (
    <group ref={groupRef} rotation={[START.x, START.y, 0]}>
      <mesh geometry={geometry}>
        <meshStandardMaterial color="#e4e5ea" metalness={1} roughness={0.24} envMapIntensity={1.15} />
      </mesh>
    </group>
  );
}

export default function HeroScene({ onReady }: { onReady: () => void }) {
  return (
    <>
      <StudioReflections />
      <directionalLight position={[2, 4, 4]} intensity={1.6} />
      <OrentyMark onReady={onReady} />
    </>
  );
}
