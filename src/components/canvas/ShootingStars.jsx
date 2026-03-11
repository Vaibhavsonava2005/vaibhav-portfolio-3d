import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Trail } from '@react-three/drei';
import * as THREE from 'three';

const ShootingStar = () => {
    const ref = useRef();
    const [active, setActive] = useState(false);
    const [delay, setDelay] = useState(Math.random() * 3000 + 2000); // Faster frequency: 2-5s
    const timer = useRef(0);

    useFrame((state, delta) => {
        if (!active) {
            timer.current += delta * 1000;
            if (timer.current > delay) {
                setActive(true);
                timer.current = 0;
                setDelay(Math.random() * 3000 + 2000); // Next delay

                // Start position
                const x = (Math.random() - 0.5) * 120;
                const y = Math.random() * 30 + 40;
                const z = state.camera.position.z - 40 - Math.random() * 60; // Always ahead of camera

                if (ref.current) {
                    ref.current.position.set(x, y, z);
                    // Velocity
                    ref.current.userData.velocity = new THREE.Vector3(
                        (Math.random() - 0.5) * 60,
                        -20 - Math.random() * 10,
                        (Math.random() - 0.5) * 20
                    );
                }
            }
        } else {
            if (ref.current) {
                const vel = ref.current.userData.velocity;
                ref.current.position.addScaledVector(vel, delta);

                if (ref.current.position.y < -20) {
                    setActive(false);
                }
            }
        }
    });

    return (
        <>
            <mesh ref={ref} visible={active}>
                <sphereGeometry args={[0.2, 8, 8]} />
                <meshBasicMaterial color="#ffffff" toneMapped={false} />
            </mesh>
            {active && ref.current && (
                <Trail width={3} length={12} color="#87cefa" attenuation={(t) => t * t} target={ref} />
            )}
        </>
    );
};

const ShootingStarsManager = ({ count = 5 }) => {
    return (
        <group>
            {[...Array(count)].map((_, i) => (
                <ShootingStar key={i} />
            ))}
        </group>
    );
};

export default ShootingStarsManager;
