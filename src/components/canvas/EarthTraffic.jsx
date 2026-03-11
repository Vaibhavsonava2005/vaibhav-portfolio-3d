import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/*
 * EARTH TRAFFIC — Animated dots orbiting the globe at different altitudes
 * to simulate cars, planes, ships, trains, and people.
 *
 * Layer 1: Ground traffic (cars, bikes, trains) — close to surface, warm colors
 * Layer 2: Shipping lanes — on ocean, blue-white dots
 * Layer 3: Air traffic (planes) — higher altitude, white/yellow with trails
 * Layer 4: City lights — tiny flickering dots on surface
 */

// Helper: Generate a random point on a sphere
const randomOnSphere = (radius) => {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    return {
        x: radius * Math.sin(phi) * Math.cos(theta),
        y: radius * Math.sin(phi) * Math.sin(theta),
        z: radius * Math.cos(phi),
        theta,
        phi,
    };
};

// ─────────────────────────────────────────────
//  GROUND TRAFFIC — Cars, bikes, trains
//  Small warm-colored dots hugging the surface
// ─────────────────────────────────────────────
const GroundTraffic = ({ earthRadius, count = 60 }) => {
    const meshRef = useRef();
    const dummy = useMemo(() => new THREE.Object3D(), []);

    const particles = useMemo(() => {
        return Array.from({ length: count }, () => {
            const p = randomOnSphere(earthRadius + 0.5);
            return {
                ...p,
                speed: 0.002 + Math.random() * 0.004,
                axis: new THREE.Vector3(
                    Math.random() - 0.5,
                    Math.random() - 0.5,
                    Math.random() - 0.5
                ).normalize(),
                color: ['#ffaa00', '#ff6600', '#ffffff', '#ff4444', '#44ff44'][Math.floor(Math.random() * 5)],
            };
        });
    }, [earthRadius, count]);

    useFrame(() => {
        if (!meshRef.current) return;
        particles.forEach((p, i) => {
            const pos = new THREE.Vector3(p.x, p.y, p.z);
            pos.applyAxisAngle(p.axis, p.speed);
            p.x = pos.x;
            p.y = pos.y;
            p.z = pos.z;
            dummy.position.set(p.x, p.y, p.z);
            dummy.scale.setScalar(0.4);
            dummy.updateMatrix();
            meshRef.current.setMatrixAt(i, dummy.matrix);
        });
        meshRef.current.instanceMatrix.needsUpdate = true;
    });

    return (
        <instancedMesh ref={meshRef} args={[null, null, count]}>
            <sphereGeometry args={[1, 4, 4]} />
            <meshBasicMaterial color="#ffaa00" transparent opacity={0.9} />
        </instancedMesh>
    );
};

// ─────────────────────────────────────────────
//  AIR TRAFFIC — Planes at higher altitude
//  White/yellow dots moving faster
// ─────────────────────────────────────────────
const AirTraffic = ({ earthRadius, count = 30 }) => {
    const meshRef = useRef();
    const dummy = useMemo(() => new THREE.Object3D(), []);

    const particles = useMemo(() => {
        return Array.from({ length: count }, () => {
            const altitude = earthRadius + 3 + Math.random() * 5;
            const p = randomOnSphere(altitude);
            return {
                ...p,
                speed: 0.005 + Math.random() * 0.008,
                axis: new THREE.Vector3(
                    Math.random() - 0.5,
                    Math.random() - 0.5,
                    Math.random() - 0.5
                ).normalize(),
            };
        });
    }, [earthRadius, count]);

    useFrame(() => {
        if (!meshRef.current) return;
        particles.forEach((p, i) => {
            const pos = new THREE.Vector3(p.x, p.y, p.z);
            pos.applyAxisAngle(p.axis, p.speed);
            p.x = pos.x;
            p.y = pos.y;
            p.z = pos.z;
            dummy.position.set(p.x, p.y, p.z);
            dummy.scale.setScalar(0.6);
            dummy.updateMatrix();
            meshRef.current.setMatrixAt(i, dummy.matrix);
        });
        meshRef.current.instanceMatrix.needsUpdate = true;
    });

    return (
        <instancedMesh ref={meshRef} args={[null, null, count]}>
            <sphereGeometry args={[1, 4, 4]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.95} />
        </instancedMesh>
    );
};

// ─────────────────────────────────────────────
//  SHIPPING LANES — Blue-white dots on oceans
// ─────────────────────────────────────────────
const ShippingLanes = ({ earthRadius, count = 25 }) => {
    const meshRef = useRef();
    const dummy = useMemo(() => new THREE.Object3D(), []);

    const particles = useMemo(() => {
        return Array.from({ length: count }, () => {
            const p = randomOnSphere(earthRadius + 0.3);
            return {
                ...p,
                speed: 0.001 + Math.random() * 0.002,
                axis: new THREE.Vector3(
                    Math.random() - 0.5,
                    Math.random() - 0.5,
                    Math.random() - 0.5
                ).normalize(),
            };
        });
    }, [earthRadius, count]);

    useFrame(() => {
        if (!meshRef.current) return;
        particles.forEach((p, i) => {
            const pos = new THREE.Vector3(p.x, p.y, p.z);
            pos.applyAxisAngle(p.axis, p.speed);
            p.x = pos.x;
            p.y = pos.y;
            p.z = pos.z;
            dummy.position.set(p.x, p.y, p.z);
            dummy.scale.setScalar(0.7);
            dummy.updateMatrix();
            meshRef.current.setMatrixAt(i, dummy.matrix);
        });
        meshRef.current.instanceMatrix.needsUpdate = true;
    });

    return (
        <instancedMesh ref={meshRef} args={[null, null, count]}>
            <sphereGeometry args={[1, 4, 4]} />
            <meshBasicMaterial color="#66ccff" transparent opacity={0.8} />
        </instancedMesh>
    );
};

// ─────────────────────────────────────────────
//  CITY LIGHTS — Tiny glowing specks on surface
//  Simulates cities, towns, and settlements
// ─────────────────────────────────────────────
const CityLights = ({ earthRadius, count = 120 }) => {
    const meshRef = useRef();
    const dummy = useMemo(() => new THREE.Object3D(), []);

    const cities = useMemo(() => {
        return Array.from({ length: count }, () => {
            const p = randomOnSphere(earthRadius + 0.2);
            return {
                ...p,
                flickerSpeed: 1 + Math.random() * 3,
                baseScale: 0.2 + Math.random() * 0.3,
            };
        });
    }, [earthRadius, count]);

    useFrame((state) => {
        if (!meshRef.current) return;
        const t = state.clock.elapsedTime;
        cities.forEach((c, i) => {
            dummy.position.set(c.x, c.y, c.z);
            const flicker = c.baseScale * (0.7 + 0.3 * Math.sin(t * c.flickerSpeed));
            dummy.scale.setScalar(flicker);
            dummy.updateMatrix();
            meshRef.current.setMatrixAt(i, dummy.matrix);
        });
        meshRef.current.instanceMatrix.needsUpdate = true;
    });

    return (
        <instancedMesh ref={meshRef} args={[null, null, count]}>
            <sphereGeometry args={[1, 4, 4]} />
            <meshBasicMaterial
                color="#ffd700"
                transparent
                opacity={0.85}
                blending={THREE.AdditiveBlending}
            />
        </instancedMesh>
    );
};

// ─────────────────────────────────────────────
//  FLIGHT ARCS — Curved lines between "cities"
//  Simulates flight paths visible from space
// ─────────────────────────────────────────────
const FlightArc = ({ earthRadius, start, end, color = '#00ffaa' }) => {
    const lineRef = useRef();

    const points = useMemo(() => {
        const s = new THREE.Vector3(start.x, start.y, start.z).normalize().multiplyScalar(earthRadius);
        const e = new THREE.Vector3(end.x, end.y, end.z).normalize().multiplyScalar(earthRadius);
        const mid = s.clone().add(e).multiplyScalar(0.5);
        // Push midpoint outward for arc effect
        mid.normalize().multiplyScalar(earthRadius + 8 + Math.random() * 6);

        const curve = new THREE.QuadraticBezierCurve3(s, mid, e);
        return curve.getPoints(30);
    }, [earthRadius, start, end]);

    const geometry = useMemo(() => {
        return new THREE.BufferGeometry().setFromPoints(points);
    }, [points]);

    return (
        <line ref={lineRef} geometry={geometry}>
            <lineBasicMaterial color={color} transparent opacity={0.4} linewidth={1} />
        </line>
    );
};

const FlightArcs = ({ earthRadius, count = 12 }) => {
    const arcs = useMemo(() => {
        return Array.from({ length: count }, () => ({
            start: randomOnSphere(earthRadius),
            end: randomOnSphere(earthRadius),
            color: ['#00ffaa', '#ffaa00', '#ff6699', '#66ccff', '#ffffff'][Math.floor(Math.random() * 5)],
        }));
    }, [earthRadius, count]);

    return (
        <group>
            {arcs.map((arc, i) => (
                <FlightArc key={i} earthRadius={earthRadius} start={arc.start} end={arc.end} color={arc.color} />
            ))}
        </group>
    );
};

// ─────────────────────────────────────────────
//  MAIN COMPONENT — Combines all traffic layers
// ─────────────────────────────────────────────
const EarthTraffic = ({ earthRadius = 200 }) => {
    const groupRef = useRef();

    // Rotate the whole traffic system slowly to match Earth rotation
    useFrame((state, delta) => {
        if (groupRef.current) {
            groupRef.current.rotation.y += delta * 0.02;
        }
    });

    return (
        <group ref={groupRef} rotation={[-Math.PI / 2, 0, 0]}>
            <CityLights earthRadius={earthRadius} count={120} />
            <GroundTraffic earthRadius={earthRadius} count={60} />
            <ShippingLanes earthRadius={earthRadius} count={25} />
            <AirTraffic earthRadius={earthRadius} count={30} />
            <FlightArcs earthRadius={earthRadius} count={12} />
        </group>
    );
};

export default EarthTraffic;
