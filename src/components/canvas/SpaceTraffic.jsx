import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

const LowPolyRocket = ({ position, speed, scale = 1, color }) => {
    const ref = useRef();

    // Random rotation speed
    const rotSpeed = Math.random() * 0.5 + 0.5;

    useFrame((state, delta) => {
        if (ref.current) {
            // Move forward (in local Z axis which we'll orient)
            ref.current.translateZ(speed * delta);

            // Gentle rotation
            ref.current.rotation.z += delta * rotSpeed;

            // Reset interaction if too far
            if (ref.current.position.x > 100 || ref.current.position.x < -100 ||
                ref.current.position.z > 50 || ref.current.position.z < -250) {
                // Determine new random start
                ref.current.position.set(
                    (Math.random() - 0.5) * 200, // Wide range X
                    Math.random() * 50 + 20,     // High Y
                    -200 - Math.random() * 50    // Far Z
                );
                ref.current.lookAt(0, Math.random() * 50, 0); // Fly towards center roughly
            }
        }
    });

    return (
        <group ref={ref} position={position} scale={scale}>
            <group rotation={[-Math.PI / 2, 0, 0]}> {/* Orient to fly Z forward */}
                {/* Body */}
                <mesh position={[0, 0, 0]}>
                    <cylinderGeometry args={[0.2, 0.3, 1.5, 8]} />
                    <meshStandardMaterial color={color} />
                </mesh>
                {/* Nose */}
                <mesh position={[0, 1, 0]}>
                    <coneGeometry args={[0.2, 0.5, 8]} />
                    <meshStandardMaterial color="white" />
                </mesh>
                {/* Fins */}
                <mesh position={[0, -0.6, 0]}>
                    <cylinderGeometry args={[0.4, 0.5, 0.2, 4]} />
                    <meshStandardMaterial color="#333" />
                </mesh>
                {/* Engine Glow */}
                <mesh position={[0, -0.8, 0]}>
                    <cylinderGeometry args={[0.1, 0.05, 0.5, 8]} />
                    <meshBasicMaterial color="orange" />
                </mesh>
            </group>
        </group>
    );
};

const SpaceTraffic = ({ count = 5 }) => {
    // Generate initial rockets
    const rockets = useMemo(() => {
        return new Array(count).fill(0).map((_, i) => ({
            position: [
                (Math.random() - 0.5) * 150, // X: Spread out
                Math.random() * 40 + 20,     // Y: High up
                -50 - Math.random() * 100    // Z: Distance
            ],
            speed: Math.random() * 5 + 2, // Speed
            scale: Math.random() * 0.5 + 0.5,
            color: ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'][Math.floor(Math.random() * 5)]
        }));
    }, [count]);

    return (
        <group>
            {rockets.map((data, i) => (
                <LowPolyRocket
                    key={i}
                    position={data.position}
                    speed={data.speed}
                    scale={data.scale}
                    color={data.color}
                />
            ))}
        </group>
    );
};

export default SpaceTraffic;
