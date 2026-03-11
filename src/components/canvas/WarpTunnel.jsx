import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const WarpEffect = ({ count = 1000, color = '#ffffff' }) => {
    const mesh = useRef();
    const dummy = useMemo(() => new THREE.Object3D(), []);

    // Generate random initial positions
    const particles = useMemo(() => {
        const temp = [];
        for (let i = 0; i < count; i++) {
            const t = Math.random();
            const x = (Math.random() - 0.5) * 100; // Wide X
            const y = (Math.random() - 0.5) * 100; // Wide Y
            const z = -Math.random() * 200;        // Deep Z
            const speed = 0.5 + Math.random();     // Varies speed
            temp.push({ t, x, y, z, speed, initialZ: z });
        }
        return temp;
    }, [count]);

    useFrame((state) => {
        if (!mesh.current) return;

        // Calculate "Warp" speed based on mouse movement or just constant ambient flow + scroll push?
        // Let's make it ambient flow that gets FASTER with scroll.
        // We can't easily access scroll velocity here perfectly without passing it, 
        // but let's just make a cool constant warp effect that makes the scene feel fast.

        // Actually, we can get scroll delta if we want, but a constant "Star Trek" warp 
        // usually looks good for a flying rocket.

        const time = state.clock.getElapsedTime();

        particles.forEach((particle, i) => {
            // Move particle towards camera (positive Z)
            // Basic Layout:
            // The camera moves forward in the scene (negative Z).
            // So stars technically should stay still.
            // But for "Warp", we want them to streak.

            // Let's just make them static "Streaks" that face the camera?
            // Or better: Let's stick to the current "ShootingStars" but much more of them?
            // No, the user wants a "Theme Update". 

            // Let's make a "Star Tunnel" effect where stars act as speed lines.

            let { x, y, z, speed, initialZ } = particle;

            // Move 'z' closer to camera 
            // Camera is at dynamic Z, so let's just animate them relative to a fixed center 
            // and maybe parent this to the camera? No, that's tricky with scroll.

            // Alternative: Just simple "Speed Lines" that appear semi-randomly.

            dummy.position.set(x, y, z);

            // Scale by speed (make them look like streaks)
            dummy.scale.set(1, 1, speed * 20);

            dummy.updateMatrix();
            mesh.current.setMatrixAt(i, dummy.matrix);
        });

        mesh.current.instanceMatrix.needsUpdate = true;
    });

    return (
        <instancedMesh ref={mesh} args={[null, null, count]}>
            <boxGeometry args={[0.05, 0.05, 0.05]} />
            <meshBasicMaterial color={color} transparent opacity={0.4} blending={THREE.AdditiveBlending} />
        </instancedMesh>
    );
};

// Better Approach: 
// A tunnel of stars that the camera moves THROUGH.
// Since we are already moving the camera via ScrollControls, standard <Stars /> works well.
// But to make it "New Theme", let's add "Hyperspace Lines" (long streaks).

const WarpTunnel = () => {
    const count = 200;
    const mesh = useRef();

    // Store random data: [x, y, z, length, speed]
    const data = useMemo(() => {
        return new Array(count).fill(0).map(() => ({
            x: (Math.random() - 0.5) * 150,
            y: (Math.random() - 0.5) * 150,
            z: -Math.random() * 200,
            len: Math.random() * 10 + 5,
            speed: Math.random() * 0.5 + 0.1
        }))
    }, []);

    const dummy = useMemo(() => new THREE.Object3D(), []);

    useFrame((state, delta) => {
        if (!mesh.current) return;

        data.forEach((d, i) => {
            // Move passing by
            d.z += d.speed * 20 * delta;
            if (d.z > 20) d.z = -200; // Reset

            dummy.position.set(d.x, d.y, d.z);
            dummy.scale.z = d.len;
            dummy.updateMatrix();
            mesh.current.setMatrixAt(i, dummy.matrix);
        });

        mesh.current.instanceMatrix.needsUpdate = true;
    });

    return (
        <instancedMesh ref={mesh} args={[null, null, count]}>
            <boxGeometry args={[0.05, 0.05, 1]} />
            <meshBasicMaterial color="#4f46e5" transparent opacity={0.3} blending={THREE.AdditiveBlending} />
        </instancedMesh>
    )
}

export default WarpTunnel;
