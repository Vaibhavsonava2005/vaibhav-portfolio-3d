import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { ScrollControls } from '@react-three/drei';
import Scene from './Scene';
import { EffectComposer, Bloom, Noise, Vignette } from '@react-three/postprocessing';

const CanvasWrapper = ({ darkUniverse }) => {
    return (
        <Canvas
            shadows
            camera={{ position: [0, 3, 10], fov: 55 }}
            dpr={[1, 1.5]}
            gl={{ antialias: true, powerPreference: 'high-performance' }}
            style={{ touchAction: 'pan-y' }}
        >


            <EffectComposer disableNormalPass>
                <Bloom luminanceThreshold={1} mipmapBlur intensity={1.2} radius={0.5} />
                <Noise opacity={0.03} />
                <Vignette eskil={false} offset={0.1} darkness={0.4} />
            </EffectComposer>

            <Suspense fallback={null}>
                <ScrollControls pages={6} damping={0.12} distance={1.5}>
                    <Scene darkUniverse={darkUniverse} />
                </ScrollControls>
            </Suspense>
        </Canvas>
    );
};

export default CanvasWrapper;
