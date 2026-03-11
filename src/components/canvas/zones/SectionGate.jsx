import React, { useRef } from 'react';
import { Text, Float, useTexture } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const SectionGate = ({ position, label, color = '#fbbf24' }) => {
    const ringRef = useRef();
    const innerRingRef = useRef();

    useFrame((state, delta) => {
        if (ringRef.current) {
            ringRef.current.rotation.z += delta * 0.2;
        }
        if (innerRingRef.current) {
            innerRingRef.current.rotation.z -= delta * 0.5;
            innerRingRef.current.rotation.x = Math.sin(state.clock.elapsedTime) * 0.2;
        }
    });

    return (
        <group position={position}>
            {/* Main Glowing Portal Ring */}
            <mesh ref={ringRef} rotation={[0, 0, 0]}>
                <torusGeometry args={[3.5, 0.15, 16, 100]} />
                <meshStandardMaterial
                    color={color}
                    emissive={color}
                    emissiveIntensity={2}
                    roughness={0.2}
                    metalness={0.8}
                />
            </mesh>

            {/* Rotating Inner Tech Ring */}
            <mesh ref={innerRingRef} rotation={[0, 0, Math.PI / 4]}>
                <torusGeometry args={[3.0, 0.05, 16, 100]} />
                <meshStandardMaterial
                    color="#ffffff"
                    emissive="#ffffff"
                    emissiveIntensity={1}
                    wireframe
                />
            </mesh>

            {/* Energy Field (Transparent Plane) */}
            <mesh rotation={[0, 0, 0]}>
                <circleGeometry args={[3.3, 32]} />
                <meshBasicMaterial
                    color={color}
                    transparent
                    opacity={0.1}
                    side={THREE.DoubleSide}
                    blending={THREE.AdditiveBlending}
                />
            </mesh>

            {/* Holographic Label */}
            <Float speed={2} floatIntensity={0.5} floatingRange={[-0.2, 0.2]}>
                <Text
                    position={[0, 0, 0]}
                    fontSize={0.7}
                    color="#ffffff"
                    anchorX="center"
                    anchorY="middle"
                    outlineWidth={0.02}
                    outlineColor={color}
                    fillOpacity={0.9}
                    font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
                >
                    {label}
                </Text>
                <Text
                    position={[0, -0.6, 0]}
                    fontSize={0.25}
                    color={color}
                    anchorX="center"
                    anchorY="middle"
                    letterSpacing={0.2}
                >
                    Target Lock: Confirmed
                </Text>
            </Float>

            {/* Base Supports */}
            <mesh position={[-3.5, -2, 0]} rotation={[0, 0, -0.2]}>
                <boxGeometry args={[0.5, 4, 0.5]} />
                <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.2} />
            </mesh>
            <mesh position={[3.5, -2, 0]} rotation={[0, 0, 0.2]}>
                <boxGeometry args={[0.5, 4, 0.5]} />
                <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.2} />
            </mesh>

        </group>
    );
};

export default SectionGate;
