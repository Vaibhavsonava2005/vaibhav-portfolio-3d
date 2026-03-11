import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Removed useTexture to prevent crashing from external URL failures (CORS/404)
// Switched to Procedural Colors for stability.

const Planet = ({ position, size, color, rotationSpeed = 0.002, name }) => {
    const mesh = useRef();

    useFrame((state, delta) => {
        if (mesh.current) {
            mesh.current.rotation.y += rotationSpeed;
        }
    });

    return (
        <mesh ref={mesh} position={position} receiveShadow castShadow>
            <sphereGeometry args={[size, 64, 64]} />
            <meshStandardMaterial
                color={color}
                roughness={0.8}
                metalness={0.2}
            />
            {/* Atmosphere Glow for realism */}
            <mesh scale={[1.1, 1.1, 1.1]}>
                <sphereGeometry args={[size, 64, 64]} />
                <meshBasicMaterial
                    color={color}
                    transparent
                    opacity={0.15}
                    side={THREE.BackSide}
                    blending={THREE.AdditiveBlending}
                />
            </mesh>
            {/* Inner "Atmosphere" ring for softer edge */}
            <mesh scale={[1.02, 1.02, 1.02]}>
                <sphereGeometry args={[size, 64, 64]} />
                <meshBasicMaterial
                    color="#ffffff"
                    transparent
                    opacity={0.1}
                    side={THREE.BackSide}
                    blending={THREE.AdditiveBlending}
                />
            </mesh>
        </mesh>
    );
};

const Planets = () => {
    return (
        <group>
            {/* MOON: Gray/White */}
            <Planet
                name="Moon"
                position={[-20, 10, -40]}
                size={5}
                color="#e5e7eb" // Cool Gray
                rotationSpeed={0.001}
            />

            {/* MARS: Red/Orange */}
            <Planet
                name="Mars"
                position={[30, 15, -100]}
                size={8}
                color="#c2410c" // Deep Orange-Red
                rotationSpeed={0.003}
            />

            {/* JUPITER: Tan/Orange */}
            <Planet
                name="Jupiter"
                position={[-50, 20, -180]}
                size={15}
                color="#d97706" // Amber
                rotationSpeed={0.005}
            />
        </group>
    );
};

export default Planets;
