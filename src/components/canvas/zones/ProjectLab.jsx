import React from 'react';
import { Html, Float, Text } from '@react-three/drei';

const Phone = () => {
    return (
        <group rotation={[0.1, 0, 0]} onClick={() => window.open('https://earnify.site', '_blank')} onPointerOver={() => document.body.style.cursor = 'pointer'} onPointerOut={() => document.body.style.cursor = 'auto'}>
            {/* Phone Body */}
            <mesh position={[0, 0, 0]}>
                <boxGeometry args={[2, 4, 0.2]} />
                <meshStandardMaterial color="#111" roughness={0.2} metalness={0.8} />
            </mesh>
            {/* Screen Frame */}
            <mesh position={[0, 0, 0.11]}>
                <planeGeometry args={[1.8, 3.8]} />
                <meshBasicMaterial color="black" />
            </mesh>

            {/* Screen Content - Static Styled Representation */}
            <group position={[0, 0, 0.12]}>
                <mesh>
                    <planeGeometry args={[1.8, 3.8]} />
                    <meshBasicMaterial color="#4ade80" /> {/* Green background for money/finance vibe */}
                </mesh>
                <Text position={[0, 1, 0.01]} fontSize={0.3} color="black">
                    Earnify
                </Text>
                <Text position={[0, 0, 0.01]} fontSize={0.15} color="#064e3b" maxWidth={1.5} textAlign="center">
                    Secure Financial Transactions
                </Text>
                <Text position={[0, -0.5, 0.01]} fontSize={0.15} color="#064e3b" maxWidth={1.5} textAlign="center">
                    Java | Python | SQL
                </Text>

                {/* Button representation */}
                <mesh position={[0, -1.2, 0.01]}>
                    <planeGeometry args={[1.2, 0.4]} />
                    <meshBasicMaterial color="black" />
                </mesh>
                <Text position={[0, -1.2, 0.02]} fontSize={0.15} color="white">
                    Visit Site
                </Text>
            </group>
        </group>
    );
};

const ProjectLab = ({ position, isMobile }) => {
    return (
        <group position={position}>
            <Text
                position={[0, 4, 0]}
                fontSize={isMobile ? 0.6 : 1}
                color="#fbbf24"
                onClick={() => window.open('https://earnify.site', '_blank')}
                onPointerOver={() => document.body.style.cursor = 'pointer'}
                onPointerOut={() => document.body.style.cursor = 'auto'}
            >
                Earnify App
            </Text>
            <Float floatIntensity={0.5} rotationIntensity={0.2}>
                <Phone />
            </Float>

            {/* Lab Desk */}
            <mesh position={[0, -2.5, 0]} receiveShadow>
                <cylinderGeometry args={[4, 4, 1, 32]} />
                <meshStandardMaterial color="#94a3b8" />
            </mesh>
        </group>
    );
};

export default ProjectLab;
