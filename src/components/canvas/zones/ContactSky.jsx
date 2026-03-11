import React from 'react';
import { Text, Float } from '@react-three/drei';

const HawaMahalFacade = () => {
    // Abstract representation using instanced meshes or just a group of boxes
    // Since we need to be procedural, we'll make a grid of "windows"
    return (
        <group>
            <mesh position={[0, 0, 0]}>
                <boxGeometry args={[8, 5, 1]} />
                <meshStandardMaterial color="#ef4444" /> {/* Pink sandstone color */}
            </mesh>
            {/* Windows */}
            {[...Array(15)].map((_, i) => {
                const x = (i % 5) * 1.5 - 3;
                const y = Math.floor(i / 5) * 1.5 - 1.5;
                return (
                    <mesh key={i} position={[x, y, 0.6]}>
                        <boxGeometry args={[0.8, 1, 0.2]} />
                        <meshStandardMaterial color="#fca5a5" />
                    </mesh>
                );
            })}
        </group>
    )
}

const ContactSky = ({ position }) => {
    return (
        <group position={position}>
            {/* Header Text */}
            <Text position={[0, 4, 0]} fontSize={0.8} color="#fbbf24">
                Let's Connect
            </Text>

            {/* Email Button */}
            <group position={[-2, 1.5, 0]} onClick={() => window.open('mailto:vaibhavsonava2005@gmail.com', '_blank')}
                onPointerOver={() => document.body.style.cursor = 'pointer'} onPointerOut={() => document.body.style.cursor = 'auto'}>
                <mesh>
                    <boxGeometry args={[3, 0.8, 0.2]} />
                    <meshStandardMaterial color="#ea4335" />
                </mesh>
                <Text position={[0, 0, 0.11]} fontSize={0.25} color="white">
                    Email Me
                </Text>
            </group>

            {/* LinkedIn Button */}
            <group position={[2, 1.5, 0]} onClick={() => window.open('https://www.linkedin.com/in/vaibhavjaipur', '_blank')}
                onPointerOver={() => document.body.style.cursor = 'pointer'} onPointerOut={() => document.body.style.cursor = 'auto'}>
                <mesh>
                    <boxGeometry args={[3, 0.8, 0.2]} />
                    <meshStandardMaterial color="#0077b5" />
                </mesh>
                <Text position={[0, 0, 0.11]} fontSize={0.25} color="white">
                    LinkedIn
                </Text>
            </group>

            {/* Phone Number Display */}
            <group position={[0, 0, 0]}>
                <mesh position={[0, 0, 0]}>
                    <planeGeometry args={[4.5, 1]} />
                    <meshBasicMaterial color="#000000" transparent opacity={0.6} />
                </mesh>
                <Text position={[0, 0, 0.01]} fontSize={0.4} color="#4ade80">
                    +91 8619287241
                </Text>
                <Text position={[0, -0.6, 0.01]} fontSize={0.15} color="#94a3b8">
                    (Feel free to call or WhatsApp)
                </Text>
            </group>

        </group>
    );
};

export default ContactSky;
