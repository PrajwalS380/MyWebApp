import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const NeuralWorld = () => {
    const groupRef = useRef();

    // Create random nodes
    const { nodes, lines } = useMemo(() => {
        const count = 50;
        const nodePositions = [];
        const linePositions = [];

        for (let i = 0; i < count; i++) {
            const x = (Math.random() - 0.5) * 20;
            const y = (Math.random() - 0.5) * 10;
            const z = (Math.random() - 0.5) * 10;
            nodePositions.push(x, y, z);

            // Connect to nearest neighbor (simplified for visual effect)
            if (i > 0) {
                linePositions.push(x, y, z);
                linePositions.push(nodePositions[(i - 1) * 3], nodePositions[(i - 1) * 3 + 1], nodePositions[(i - 1) * 3 + 2]);
            }
        }

        return {
            nodes: new Float32Array(nodePositions),
            lines: new Float32Array(linePositions)
        };
    }, []);

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y += 0.002;
        }
    });

    return (
        <group ref={groupRef}>
            {/* Glowing Nodes */}
            <points>
                <bufferGeometry>
                    <bufferAttribute
                        attach="attributes-position"
                        count={nodes.length / 3}
                        array={nodes}
                        itemSize={3}
                    />
                </bufferGeometry>
                <pointsMaterial
                    size={0.1}
                    color="#22d3ee"
                    transparent
                    opacity={0.8}
                    sizeAttenuation
                />
            </points>

            {/* Connecting Lines */}
            <lineSegments>
                <bufferGeometry>
                    <bufferAttribute
                        attach="attributes-position"
                        count={lines.length / 3}
                        array={lines}
                        itemSize={3}
                    />
                </bufferGeometry>
                <lineBasicMaterial color="#8b5cf6" transparent opacity={0.2} linewidth={1} />
            </lineSegments>
        </group>
    );
};

export default NeuralWorld;
