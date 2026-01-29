import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshTransmissionMaterial, Float, Text } from '@react-three/drei';
import * as THREE from 'three';

const ServicesWorld = () => {
    const meshRef = useRef();

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        if (meshRef.current) {
            // Complex morphing rotation
            meshRef.current.rotation.x = t * 0.2;
            meshRef.current.rotation.y = t * 0.3;
        }
    });

    return (
        <group>
            {/* Dynamic Light for the "World" feeling */}
            <pointLight position={[10, 10, 10]} intensity={2} color="#22d3ee" />
            <pointLight position={[-10, -10, -10]} intensity={2} color="#8b5cf6" />

            {/* Premium Morphing Shape representing "Digital Clay" - Pushed back and made subtle */}
            <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
                <mesh ref={meshRef} scale={4} position={[0, 0, -3]}>
                    <icosahedronGeometry args={[1, 1]} /> {/* Low poly for "Tech" look */}
                    <MeshTransmissionMaterial
                        backside
                        samples={4}
                        thickness={1} // Increased thickness for glassier look
                        roughness={0.2}
                        transmission={1}
                        ior={1.5}
                        chromaticAberration={0.05} // Reduced aberration
                        anisotropy={0.1}
                        distortion={0.6}
                        distortionScale={0.5}
                        temporalDistortion={0.2}
                        color="#ffffff"
                        emissive="#1e293b" // Dark Slate emissive instead of Cyan
                        emissiveIntensity={0.2} // Subtle inner glow
                    />
                </mesh>
            </Float>

            {/* Background elements to suggest "network" */}
            <mesh position={[0, 0, -5]}>
                <planeGeometry args={[20, 20]} />
                <meshBasicMaterial color="#000" transparent opacity={0.5} /> {/* Darken bg */}
            </mesh>
        </group>
    );
};

export default ServicesWorld;
