import React, { useMemo } from 'react';
import { Float, Text } from '@react-three/drei';

/* Each skill gets a unique 3D shape */
const SkillIcon = ({ position, color, label, shape = 'box' }) => {
    const geometry = useMemo(() => {
        switch (shape) {
            case 'sphere': return <sphereGeometry args={[0.6, 32, 32]} />;
            case 'octahedron': return <octahedronGeometry args={[0.6]} />;
            case 'dodeca': return <dodecahedronGeometry args={[0.6]} />;
            case 'torus': return <torusGeometry args={[0.5, 0.2, 16, 32]} />;
            case 'cylinder': return <cylinderGeometry args={[0.4, 0.4, 0.8, 6]} />;
            case 'cone': return <coneGeometry args={[0.5, 1, 6]} />;
            case 'icosa': return <icosahedronGeometry args={[0.6]} />;
            case 'tetra': return <tetrahedronGeometry args={[0.6]} />;
            default: return <boxGeometry args={[0.8, 0.8, 0.8]} />;
        }
    }, [shape]);

    return (
        <Float speed={2.5} rotationIntensity={1.2} floatIntensity={0.8} position={position}>
            <mesh castShadow receiveShadow>
                {geometry}
                <meshStandardMaterial
                    color={color}
                    emissive={color}
                    emissiveIntensity={0.3}
                    roughness={0.3}
                    metalness={0.6}
                />
            </mesh>
            <Text
                position={[0, 1, 0]}
                fontSize={0.35}
                color="white"
                anchorX="center"
                anchorY="middle"
                outlineWidth={0.02}
                outlineColor="#000000"
            >
                {label}
            </Text>
        </Float>
    );
};

const SkillsForest = ({ position, isMobile }) => {
    // Mobile: 2-column vertical stack with big Z gaps
    // Desktop: wider spread grid
    const x = isMobile ? 1.2 : 2;   // horizontal spread
    const z = isMobile ? 3.5 : 2.5; // depth between rows (bigger = more separated)

    return (
        <group position={position}>
            {/* Row 1 — z=0 */}
            <SkillIcon position={[-x, 3, 0]} color="#3776AB" label="Python" shape="sphere" />
            <SkillIcon position={[0, 3.5, 0]} color="#FF6F00" label="TensorFlow" shape="octahedron" />
            <SkillIcon position={[x, 3, 0]} color="#EE4C2C" label="PyTorch" shape="dodeca" />

            {/* Row 2 */}
            <SkillIcon position={[-x, 2.5, z]} color="#F7931E" label="Scikit-learn" shape="icosa" />
            <SkillIcon position={[x, 2.5, z]} color="#ED8B00" label="Java" shape="cylinder" />

            {/* Row 3 */}
            <SkillIcon position={[-x, 3, z * 2]} color="#00758F" label="SQL" shape="tetra" />
            <SkillIcon position={[x, 2.5, z * 2]} color="#000000" label="Next.js" shape="box" />

            {/* Row 4 */}
            <SkillIcon position={[-x, 3, z * 3]} color="#F0DB4F" label="JavaScript" shape="icosa" />
            <SkillIcon position={[x, 2.5, z * 3]} color="#61DAFB" label="React" shape="torus" />
        </group>
    );
};

export default SkillsForest;
