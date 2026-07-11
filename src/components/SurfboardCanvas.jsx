'use client';

// Modèle 3D "Surfboard" par jeremy sur Poly Pizza — licence CC Attribution
// https://poly.pizza/m/0a53c369-21a0-4444-9318-6a01bea6420d

import { Suspense, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, useGLTF, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

function Surfboard() {
  const { scene }  = useGLTF('/models/surfboard.glb');
  const texture    = useTexture('/boards/board-1.jpg');

  useMemo(() => {
    // ── 1. Centrage ──────────────────────────────────────────────────────────
    const sceneBox = new THREE.Box3().setFromObject(scene);
    scene.position.sub(sceneBox.getCenter(new THREE.Vector3()));

    // ── 2. Arrondi du nez + smooth shading ──────────────────────────────────
    // Le modèle a un nez trop pointu (Z → 0 linéairement vers maxY).
    // On élargit Z dans les 30 % supérieurs de chaque mesh pour créer un arc
    // arrondi, puis on recalcule des normales lissées.
    scene.traverse((child) => {
      if (!child.isMesh) return;

      child.geometry.computeBoundingBox();
      const bb     = child.geometry.boundingBox;
      const range  = bb.max.y - bb.min.y;
      const thresh = bb.min.y + range * 0.90; // zone nez : top 10 % uniquement
      const pos    = child.geometry.attributes.position;

      for (let i = 0; i < pos.count; i++) {
        const y = pos.getY(i);
        if (y <= thresh) continue;
        const t      = (y - thresh) / (bb.max.y - thresh); // [0 → 1] vers l'apex
        const smooth = t * t * (3 - 2 * t);                // smoothstep

        // Recul de l'apex (−12 %) → la pointe ne s'allonge plus autant
        pos.setY(i, thresh + (y - thresh) * (1 - smooth * 0.12));

        // Léger élargissement ADDITIF (non multiplicatif) → même z≈0 s'écarte
        // Ajoute au max ±9 % de la demi-largeur totale, en additif par signe
        const z    = pos.getZ(i);
        const sign = Math.sign(z) || 1; // fallback +1 pour le vertex central
        pos.setZ(i, z + sign * bb.max.z * 0.09 * smooth);
      }
      pos.needsUpdate = true;

      // Normales pré-baked → supprimer, fusionner les vertices, recalculer lissées
      child.geometry.deleteAttribute('normal');
      child.geometry = mergeVertices(child.geometry);
      child.geometry.computeVertexNormals();
    });

    // ── 3. Bounds mondiales après centrage ───────────────────────────────────
    // Nécessaire pour normaliser les UVs de façon cohérente entre tous les meshes.
    scene.updateWorldMatrix(true, true);
    const wb   = new THREE.Box3().setFromObject(scene);
    // Y = longueur de la planche (nez→queue), Z = largeur (rail→rail)
    const minY = wb.min.y, rangeY = wb.max.y - wb.min.y;
    const minZ = wb.min.z, rangeZ = wb.max.z - wb.min.z;

    // ── 4. UVs projetés depuis le dessus (plan YZ) + matériau unique ─────────
    // Projection orthographique top-down : U = Z (largeur), V = Y (longueur).
    // Toutes les faces (deck, hull, rails) partagent le même espace UV →
    // pas de jointure, la texture s'étire continûment jusqu'aux bords.
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.wrapS = THREE.ClampToEdgeWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;

    const mat = new THREE.MeshStandardMaterial({
      map: texture,
      roughness: 0.35,
      metalness: 0,
      flatShading: false,
    });

    const worldVec = new THREE.Vector3();

    scene.traverse((child) => {
      if (!child.isMesh) return;

      const pos    = child.geometry.attributes.position;
      const uvArr  = new Float32Array(pos.count * 2);

      for (let i = 0; i < pos.count; i++) {
        // Convertit chaque vertex en coordonnées mondiales
        worldVec.fromBufferAttribute(pos, i).applyMatrix4(child.matrixWorld);
        uvArr[i * 2]     = (worldVec.z - minZ) / rangeZ; // U ∈ [0,1] rail→rail
        uvArr[i * 2 + 1] = (worldVec.y - minY) / rangeY; // V ∈ [0,1] queue→nez
      }

      child.geometry.setAttribute('uv', new THREE.BufferAttribute(uvArr, 2));
      child.material = mat;
    });
  }, [scene, texture]);

  return <primitive object={scene} />;
}

function AnimatedBoard() {
  const groupRef = useRef();

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.28;
  });

  return (
    <group ref={groupRef} rotation={[0.12, 0.5, 0]}>
      <Float speed={1.4} rotationIntensity={0.08} floatIntensity={0.4}>
        <Surfboard />
      </Float>
    </group>
  );
}

useGLTF.preload('/models/surfboard.glb');

export default function SurfboardCanvas() {
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 70], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <hemisphereLight args={['#FFF5E8', '#1A1008', 0.5]} />
        <directionalLight position={[3, 5, 6]} intensity={1.8} />
        <directionalLight position={[-4, 1, -2]} intensity={0.7} color="#2AB0A6" />
        <Suspense fallback={null}>
          <AnimatedBoard />
        </Suspense>
      </Canvas>
    </div>
  );
}
