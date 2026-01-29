import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Preload } from '@react-three/drei';
import { EffectComposer, Bloom, Noise, Vignette } from '@react-three/postprocessing';
import WorldController from './WorldController';

const CinematicCanvas = () => {
    return (
        <div className="fixed inset-0 z-[-1] bg-slate-950 pointer-events-none">
            <Canvas
                camera={{ position: [0, 0, 5], fov: 45 }}
                gl={{ antialias: false, powerPreference: "high-performance" }}
                dpr={[1, 2]}
                performance={{ min: 0.5 }}
            >
                <Suspense fallback={null}>
                    <WorldController />

                    {/* Cinematic Post Processing - Temporarily Disabled for Debugging */}
                    {/* <EffectComposer disableNormalPass>
                        <Bloom luminanceThreshold={1} mipmapBlur intensity={0.5} />
                        <Noise opacity={0.05} />
                        <Vignette eskil={false} offset={0.1} darkness={1.1} />
                    </EffectComposer> */}

                    <Preload all />
                </Suspense>
            </Canvas>
        </div>
    );
};

export default CinematicCanvas;
