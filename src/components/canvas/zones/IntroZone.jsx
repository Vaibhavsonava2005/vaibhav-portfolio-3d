import React from 'react';
import { Text, Float } from '@react-three/drei';

const IntroZone = ({ position }) => {
    return (
        <group position={position}>
            {/* Main Name - visible size, placed clearly above the path */}
            <Text
                position={[0, 4, 0]}
                fontSize={1.2}
                color="#ffffff"
                anchorX="center"
                anchorY="middle"
                outlineWidth={0.04}
                outlineColor="#333333"
                letterSpacing={0.08}
            >
                VAIBHAV SONAVA
            </Text>

            {/* Title */}
            <Text
                position={[0, 2.8, 0]}
                fontSize={0.5}
                color="#ffd700"
                anchorX="center"
                anchorY="middle"
                outlineWidth={0.02}
                outlineColor="#000000"
            >
                Machine Learning Engineer
            </Text>

            {/* Subtitle */}
            <Text
                position={[0, 2.2, 0]}
                fontSize={0.3}
                color="#e2e8f0"
                anchorX="center"
                anchorY="middle"
                maxWidth={10}
                textAlign="center"
            >
                AI Research Expert | B.Tech CS-AI
            </Text>

            <Text
                position={[0, 1.6, 0]}
                fontSize={0.25}
                color="#cbd5e1"
                anchorX="center"
                anchorY="middle"
                maxWidth={10}
                textAlign="center"
            >
                Arya College of Engineering, Jaipur
            </Text>

            {/* Decorative ring */}
            <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.2}>
                <mesh position={[0, 4, 0]} rotation={[0, 0, Math.PI / 8]}>
                    <torusGeometry args={[3, 0.03, 16, 100]} />
                    <meshStandardMaterial color="#ffd700" emissive="#ffd700" emissiveIntensity={0.6} />
                </mesh>
            </Float>
        </group>
    );
};

export default IntroZone;
