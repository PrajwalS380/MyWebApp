import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Stars, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

const HeroWorld = () => {
    const pointsRef = useRef();

    // Generate custom premium particles
    const particles = useMemo(() => {
        const count = 800; // Reduced for professional cleanliness
        const positions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);
        const color1 = new THREE.Color("#22d3ee"); // Cyan
        const color2 = new THREE.Color("#8b5cf6"); // Purple

        for (let i = 0; i < count; i++) {
            const r = 20; // Radius
            const theta = THREE.MathUtils.randFloatSpread(360);
            const phi = THREE.MathUtils.randFloatSpread(360);

            // Cluster them a bit for "birth" effect
            const x = r * Math.sin(theta) * Math.cos(phi);
            const y = r * Math.sin(theta) * Math.sin(phi);
            const z = r * Math.cos(theta);

            positions[i * 3] = x;
            positions[i * 3 + 1] = y;
            positions[i * 3 + 2] = z;

            // Mix colors
            const mixedColor = i % 2 === 0 ? color1 : color2;
            colors[i * 3] = mixedColor.r;
            colors[i * 3 + 1] = mixedColor.g;
            colors[i * 3 + 2] = mixedColor.b;
        }
        return { positions, colors };
    }, []);

    useFrame((state) => {
        const { clock } = state;
        if (pointsRef.current) {
            pointsRef.current.rotation.y = clock.getElapsedTime() * 0.05;
            pointsRef.current.rotation.z = clock.getElapsedTime() * 0.02;
        }
    });

    return (
        <group>
            {/* Deep Space Background - Reduced density for professional look */}
            <Stars radius={100} depth={50} count={1000} factor={4} saturation={0} fade speed={1} />

            {/* Floating "Digital Dust" */}
            <Float speed={2} rotationIntensity={1} floatIntensity={1}>
                {/* ... Points logic follows ... */}
                <points ref={pointsRef}>
                    <bufferGeometry>
                        <bufferAttribute
                            attach="attributes-position"
                            count={particles.positions.length / 3}
                            array={particles.positions}
                            itemSize={3}
                        />
                        <bufferAttribute
                            attach="attributes-color"
                            count={particles.colors.length / 3}
                            array={particles.colors}
                            itemSize={3}
                        />
                    </bufferGeometry>
                    <pointsMaterial
                        size={0.15}
                        vertexColors
                        transparent
                        opacity={0.6} // Reduced opacity
                        sizeAttenuation
                        blending={THREE.AdditiveBlending}
                        depthWrite={false}
                    />
                </points>
            </Float>

            {/* Extra Sparkles for Premium Feel - Minimal */}
            <Sparkles count={100} scale={20} size={2} speed={0.4} opacity={0.3} color="#cbd5e1" />
        </group>
    );
};

export default HeroWorld;
