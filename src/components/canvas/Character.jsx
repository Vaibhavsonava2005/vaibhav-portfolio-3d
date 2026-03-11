import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const Character = ({ curve, scroll }) => {
    const group = useRef();
    const flameRef = useRef();
    const prevOffset = useRef(0);

    useFrame((state, delta) => {
        if (!group.current) return;

        const offset = scroll.offset;
        const point = curve.getPoint(offset);
        const tangent = curve.getTangent(offset).normalize();

        // Position character on the curve
        group.current.position.copy(point);

        // Face direction of travel
        const target = point.clone().add(tangent);
        group.current.lookAt(target);

        // Calculate Velocity for Thrusters
        const velocity = Math.abs(offset - prevOffset.current) * 100;
        prevOffset.current = offset;

        // Animate Thruster Flame
        if (flameRef.current) {
            // Scale flame based on speed.
            const targetScale = 0.5 + velocity * 15;
            flameRef.current.scale.z = THREE.MathUtils.lerp(flameRef.current.scale.z, targetScale, 0.1);

            // Flicker effect
            flameRef.current.material.opacity = 0.7 + Math.random() * 0.3;

            // Hide flame if stopped
            flameRef.current.visible = velocity > 0.001;
        }

        // Add a gentle hover/float animation independent of scroll
        if (group.current) {
            group.current.position.y += Math.sin(state.clock.elapsedTime * 2) * 0.05;
        }
    });

    return (
        <group ref={group}>
            {/* ====== TOY ROCKET (Based on User Image) ====== */}

            {/* Main Body - Fat White Cylinder/Capsule */}
            <mesh position={[0, 0.5, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                <cylinderGeometry args={[0.4, 0.4, 1.2, 32]} />
                <meshStandardMaterial color="#ffffff" roughness={0.3} metalness={0.1} />
            </mesh>
            {/* Bottom Cap (White) */}
            <mesh position={[0, 0.5, -0.6]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                <sphereGeometry args={[0.4, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
                <meshStandardMaterial color="#ffffff" roughness={0.3} metalness={0.1} />
            </mesh>

            {/* Red Nose Cone */}
            <mesh position={[0, 0.5, 0.6]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                <cylinderGeometry args={[0.02, 0.4, 0.8, 32]} />
                <meshStandardMaterial color="#ef4444" roughness={0.3} metalness={0.1} />
            </mesh>

            {/* Circular Window (Blue Glass + Red Rim) */}
            <group position={[0, 0.8, 0.2]} rotation={[-Math.PI / 4, 0, 0]}>
                {/* Rim */}
                <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
                    <torusGeometry args={[0.18, 0.05, 16, 32]} />
                    <meshStandardMaterial color="#ef4444" />
                </mesh>
                {/* Glass */}
                <mesh position={[0, 0, 0]}>
                    <sphereGeometry args={[0.17, 32, 16]} />
                    <meshPhysicalMaterial
                        color="#0ea5e9"
                        roughness={0.1}
                        metalness={0.5}
                        transmission={0.2}
                    />
                </mesh>
                {/* Tiny Pilot Inside? Maybe just silhouette or reflection */}
            </group>

            {/* Fins (3 Red Fins) */}
            {/* Top Fin */}
            <mesh position={[0, 0.9, -0.4]} rotation={[0, 0, 0]} castShadow>
                <boxGeometry args={[0.1, 0.5, 0.6]} />
                <meshStandardMaterial color="#ef4444" />
            </mesh>
            {/* Left Fin */}
            <mesh position={[-0.45, 0.4, -0.4]} rotation={[0, 0, Math.PI / 3]} castShadow>
                <boxGeometry args={[0.1, 0.5, 0.6]} />
                <meshStandardMaterial color="#ef4444" />
            </mesh>
            {/* Right Fin */}
            <mesh position={[0.45, 0.4, -0.4]} rotation={[0, 0, -Math.PI / 3]} castShadow>
                <boxGeometry args={[0.1, 0.5, 0.6]} />
                <meshStandardMaterial color="#ef4444" />
            </mesh>

            {/* Engine Nozzle */}
            <mesh position={[0, 0.5, -0.7]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.15, 0.3, 0.3, 16]} />
                <meshStandardMaterial color="#333" />
            </mesh>

            {/* ====== THRUSTER FLAME (Cyan/Blue) ====== */}
            <mesh ref={flameRef} position={[0, 0.5, -1.0]} rotation={[Math.PI / 2, 0, 0]}>
                <coneGeometry args={[0.2, 1.2, 16]} />
                <meshBasicMaterial color="#06b6d4" transparent opacity={0.8} />
            </mesh>
            <mesh position={[0, 0.5, -0.9]} rotation={[Math.PI / 2, 0, 0]} scale={[0.6, 0.6, 0.6]}>
                <coneGeometry args={[0.2, 1.2, 16]} />
                <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
            </mesh>

        </group>
    );
};

export default Character;
