import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Float } from '@react-three/drei';
import * as THREE from 'three';

const technologies = [
    "React", "Next.js", "Node.js", "Three.js", "AWS", "Python", "Docker", "Kubernetes",
    "Spring Boot", "Java", "Microservices", "Kafka", "Hibernate", "Cassandra", "Elasticsearch",
    "Go", "Rust", "C++", "Azure", "GCP", "Terraform", "Linux", "Nginx", "DevOps",
    "GraphQL", "PostgreSQL", "Redis", "MongoDB", "Tailwind", "TypeScript", "Figma", "OpenAI"
];

const TechGalaxy = () => {
    const groupRef = useRef();

    // Distribute tech labels in a spherical cloud
    const words = useMemo(() => {
        return technologies.map((tech, i) => {
            const phi = Math.acos(-1 + (2 * i) / technologies.length);
            const theta = Math.sqrt(technologies.length * Math.PI) * phi;
            const r = 4;

            return {
                text: tech,
                position: [
                    r * Math.cos(theta) * Math.sin(phi),
                    r * Math.sin(theta) * Math.sin(phi),
                    r * Math.cos(phi)
                ],
                color: i % 2 === 0 ? "#22d3ee" : "#8b5cf6"
            };
        });
    }, []);

    const stars = useMemo(() => {
        const positions = new Float32Array(1500);
        for (let i = 0; i < 1500; i++) {
            positions[i] = (Math.random() - 0.5) * 20;
        }
        return positions;
    }, []);

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y += 0.005;
            groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.2;
        }
    });

    return (
        <group ref={groupRef}>
            {/* Central Glow */}
            <pointLight position={[0, 0, 0]} intensity={5} color="#fff" distance={10} />

            {words.map((word, i) => (
                <Float key={i} speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                    <Text
                        position={word.position}
                        color={word.color}
                        fontSize={0.5}
                        anchorX="center"
                        anchorY="middle"
                        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
                    >
                        {word.text}
                    </Text>
                </Float>
            ))}

            {/* Galaxy Stars */}
            <points>
                <bufferGeometry>
                    <bufferAttribute
                        attach="attributes-position"
                        count={500}
                        array={stars}
                        itemSize={3}
                    />
                </bufferGeometry>
                <pointsMaterial size={0.05} color="#ffffff" transparent opacity={0.4} sizeAttenuation={true} depthWrite={false} />
            </points>
        </group>
    );
};

export default TechGalaxy;
