import React, { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment, Stars, useScroll, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import Character from './Character';
import IntroZone from './zones/IntroZone';
import SkillsForest from './zones/SkillsForest';
import ExperienceTunnel from './zones/ExperienceTunnel';
import ProjectLab from './zones/ProjectLab';
import ContactSky from './zones/ContactSky';
import SectionGate from './zones/SectionGate';
import ShootingStarsManager from './ShootingStars';
import SpaceTraffic from './SpaceTraffic';
import WarpTunnel from './WarpTunnel';
import Planets from './Planets';
import MonsterGate from './zones/MonsterGate';
import EarthTraffic from './EarthTraffic';

const Earth = () => {
    const meshRef = useRef();
    const [colorMap, normalMap, specularMap] = useTexture([
        'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_atmos_2048.jpg',
        'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_normal_2048.jpg',
        'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_specular_2048.jpg'
    ]);

    useFrame((state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += delta * 0.02;
        }
    });

    return (
        <group position={[0, -202, -80]}>
            <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
                <sphereGeometry args={[200, 128, 128]} />
                <meshPhongMaterial
                    map={colorMap}
                    normalMap={normalMap}
                    specularMap={specularMap}
                    specular={new THREE.Color(0x333333)}
                    shininess={5}
                />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
                <sphereGeometry args={[203, 64, 64]} />
                <meshBasicMaterial
                    color="#4ca1ff"
                    transparent
                    opacity={0.2}
                    side={THREE.BackSide}
                    blending={THREE.AdditiveBlending}
                />
            </mesh>
            {/* Traffic animation layers */}
            <EarthTraffic earthRadius={200} />
        </group>
    );
};

const Scene = ({ darkUniverse }) => {
    const scroll = useScroll();
    const { camera } = useThree();
    const [isMobile, setIsMobile] = React.useState(false);

    React.useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    // Strict Theme Logic: Dark Mode = Night, Light Mode = Day (No auto-time override)
    const isNight = darkUniverse;

    // Dynamic Props
    const envPreset = isNight ? "city" : "sunset";
    const bgColor = darkUniverse ? "#000000" : (isNight ? "#020617" : "#ffbd9b");
    const starOpacity = isNight ? 1 : 0;

    const curve = useMemo(() => {
        return new THREE.CatmullRomCurve3([
            new THREE.Vector3(0, 0, 0),
            new THREE.Vector3(0, 1, -15),
            new THREE.Vector3(0, 1, -30),
            // Skills zone — STRAIGHT through center, extra points to slow down
            new THREE.Vector3(0, 2, -42),   // Approaching skills
            new THREE.Vector3(0, 2, -50),   // Middle of skills
            new THREE.Vector3(0, 2, -58),   // Leaving skills
            new THREE.Vector3(0, 1, -70),
            new THREE.Vector3(0, 1, -90),   // Experience
            new THREE.Vector3(0, 2, -125),  // Pre-projects (centered)
            new THREE.Vector3(0, 2, -145),  // Project Lab
            new THREE.Vector3(0, 4, -170),  // Contact Sky
            new THREE.Vector3(0, 6, -185),  // End
        ], false, 'catmullrom', 0.5);
    }, []);

    useFrame((state) => {
        const offset = scroll.offset;
        if (offset > 0.995) {
            const el = scroll.el;
            if (el) el.scrollTop = 0;
        }

        const point = curve.getPoint(offset);
        const tangent = curve.getTangent(offset).normalize();

        const cameraTarget = point.clone().add(new THREE.Vector3(0, 3, 7));
        const lookAtTarget = point.clone().add(tangent.clone().multiplyScalar(8));

        state.camera.position.lerp(cameraTarget, 0.06);
        state.camera.lookAt(lookAtTarget);
    });

    return (
        <>
            {/* Dynamic Background */}
            <color attach="background" args={[bgColor]} />

            <ambientLight intensity={isNight ? 0.2 : 0.4} />
            <directionalLight position={[10, 15, 5]} intensity={isNight ? 0.5 : 1.5} castShadow />
            <Environment preset={envPreset} background={!darkUniverse} blur={0.5} />

            {/* Stars align with Night Mode - Key forces re-render when mode changes */}
            <Stars key={darkUniverse ? 'dark' : 'light'} radius={120} depth={60} count={darkUniverse ? 12000 : 8000} factor={4} saturation={0} fade speed={0.5} opacity={starOpacity} />

            <React.Suspense fallback={null}>
                <Earth />
            </React.Suspense>

            <ShootingStarsManager count={6} />
            <SpaceTraffic count={8} />
            <WarpTunnel />
            <React.Suspense fallback={null}>
                <Planets />
            </React.Suspense>

            <Character curve={curve} scroll={scroll} />

            <group>
                <IntroZone position={[0, 0, -15]} />

                {/* All gates centered on x=0 for maximum mobile visibility */}
                <MonsterGate position={[0, 1, -38]} label="SKILLS" color="#22c55e" />
                <SkillsForest position={[0, 0, -50]} isMobile={isMobile} />

                <MonsterGate position={[0, 1, -78]} label="EXPERIENCE" color="#8b5cf6" />
                <ExperienceTunnel position={[0, 0, -90]} isMobile={isMobile} />

                <MonsterGate position={[0, 1, -135]} label="PROJECTS" color="#f59e0b" />
                <ProjectLab position={[0, 0, -145]} isMobile={isMobile} />

                <MonsterGate position={[0, 3, -160]} label="CONTACT" color="#3b82f6" />
                <ContactSky position={[0, 4, -170]} />
            </group>
        </>
    );
};

export default Scene;
