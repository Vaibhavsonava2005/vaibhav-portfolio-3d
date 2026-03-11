import React from 'react';
import { Text, Float } from '@react-three/drei';

// CLEAN MINIMAL GATE — Just a glowing ring + label
const MonsterGate = React.memo(({ position, label, color = '#fbbf24' }) => {
    return (
        <group position={position}>
            {/* Simple glowing ring */}
            <mesh>
                <torusGeometry args={[3, 0.12, 16, 64]} />
                <meshStandardMaterial
                    color={color}
                    emissive={color}
                    emissiveIntensity={0.8}
                    transparent
                    opacity={0.9}
                />
            </mesh>

            {/* Subtle outer glow ring */}
            <mesh>
                <torusGeometry args={[3, 0.3, 16, 64]} />
                <meshBasicMaterial
                    color={color}
                    transparent
                    opacity={0.15}
                />
            </mesh>

            {/* Clean floating label */}
            <Float speed={1.5} floatIntensity={0.3} floatingRange={[-0.1, 0.1]}>
                <Text
                    position={[0, 0, 0]}
                    fontSize={0.7}
                    color="#ffffff"
                    anchorX="center"
                    anchorY="middle"
                    outlineWidth={0.03}
                    outlineColor="#000000"
                    letterSpacing={0.1}
                >
                    {label}
                </Text>
            </Float>
        </group>
    );
});

export default MonsterGate;
