import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Grid } from '@react-three/drei';

const ProjectHologram = () => {
    const gridRef = useRef();

    useFrame((state) => {
        if (gridRef.current) {
            // Visualize "moving forward" on the grid
            gridRef.current.position.z = (state.clock.elapsedTime * 0.5) % 1;
        }
    });

    return (
        <group position={[0, -2, 0]} rotation={[Math.PI / 4, 0, 0]}>
            {/* Sci-Fi Floor Grid */}
            <group ref={gridRef}>
                <Grid
                    args={[20, 20]}
                    cellSize={1}
                    cellThickness={0.5}
                    cellColor="#22d3ee"
                    sectionSize={5}
                    sectionThickness={1}
                    sectionColor="#8b5cf6"
                    fadeDistance={15}
                    infiniteGrid
                />
            </group>

            {/* Holographic Beam */}
            <mesh position={[0, 5, -5]} rotation={[-Math.PI / 2, 0, 0]}>
                <coneGeometry args={[5, 10, 32, 1, true]} />
                <meshBasicMaterial color="#22d3ee" transparent opacity={0.05} wireframe />
            </mesh>
        </group>
    );
};

export default ProjectHologram;
