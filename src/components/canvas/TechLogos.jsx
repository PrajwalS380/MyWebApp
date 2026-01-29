import React, { useMemo, useRef, useState, Suspense } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Text, Image, Float, Billboard } from '@react-three/drei';
import * as THREE from 'three';

const technologies = [
    { name: "React", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "Next.js", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
    { name: "Node.js", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
    { name: "Three.js", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/threejs/threejs-original.svg" },
    { name: "TypeScript", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
    { name: "Tailwind", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
    { name: "AWS", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" },
    { name: "Docker", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
    { name: "Kubernetes", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg" },
    { name: "Python", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
    { name: "Figma", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
    { name: "Java", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
    { name: "Spring", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" },
    { name: "PostgreSQL", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
    { name: "Redis", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg" },
    { name: "MongoDB", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
    { name: "GraphQL", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg" },
    { name: "Rust", url: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/rust/rust-original.svg" },
    { name: "Go", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg" },
    { name: "Git", url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" }
];

const FallbackLogo = () => (
    <mesh>
        <planeGeometry args={[0.5, 0.5]} />
        <meshBasicMaterial color="#334155" wireframe />
    </mesh>
);

const TechItem = ({ item, position, rotation, isMobile }) => {
    const [hovered, setHovered] = useState(false);

    return (
        <group position={position} rotation={rotation}>
            {/* Always face user with Billboard */}
            <Billboard follow={true} lockX={false} lockY={false} lockZ={false}>
                <mesh
                    onPointerOver={() => { document.body.style.cursor = 'pointer'; setHovered(true); }}
                    onPointerOut={() => { document.body.style.cursor = 'auto'; setHovered(false); }}
                    scale={hovered ? 1.5 : 1}
                >
                    <Suspense fallback={<FallbackLogo />}>
                        <Image
                            url={item.url}
                            transparent
                            scale={isMobile ? [0.4, 0.4] : [1, 1]} // Even smaller logos on mobile
                            position={[0, 0.2, 0]}
                        />
                    </Suspense>
                    <Text
                        position={[0, -0.6, 0]}
                        fontSize={isMobile ? 0.08 : 0.3} // Tiny text on mobile
                        color={hovered ? "#22d3ee" : "#94a3b8"}
                        anchorX="center"
                        anchorY="middle"
                        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
                    >
                        {item.name}
                    </Text>
                </mesh>
            </Billboard>
        </group>
    );
};

const TechLogos = () => {
    const groupRef = useRef();
    const { viewport } = useThree();
    const isMobile = viewport.width < 5; // Mobile threshold

    // Create Torus (Donut) arrangement
    const items = useMemo(() => {
        return technologies.map((tech, i) => {
            const count = technologies.length;

            // Torus Parameters Responsive
            const majorRadius = isMobile ? 2.2 : 6; // Very tight radius on mobile
            const minorRadius = 0;

            // Angle around the ring
            const theta = (i / count) * Math.PI * 2;

            const x = Math.cos(theta) * majorRadius;
            const z = Math.sin(theta) * majorRadius;
            const y = 0; // Flat ring

            return {
                ...tech,
                position: [x, y, z],
                rotation: [0, 0, 0]
            };
        });
    }, [isMobile]);

    useFrame((state) => {
        if (groupRef.current) {
            // Rotate the entire ring like a record/orbit
            groupRef.current.rotation.y += 0.002;

            // Tilt wobble
            groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
            groupRef.current.rotation.z = Math.cos(state.clock.elapsedTime * 0.2) * 0.1;
        }
    });

    return (
        // Scale down significantly on mobile to fit screen
        // Position y: -1 on mobile to move it DOWN so text can be above
        <group ref={groupRef} rotation={[0.4, 0, 0]} scale={isMobile ? 0.5 : 1} position={[0, isMobile ? -0.5 : 0, 0]}>
            {/* Central Energy Core - Reduced size on mobile */}
            <mesh position={[0, 0, 0]}>
                <sphereGeometry args={[isMobile ? 0.4 : 1.5, 32, 32]} />
                <meshBasicMaterial color="#000" />
            </mesh>
            <mesh position={[0, 0, 0]}>
                <sphereGeometry args={[isMobile ? 0.45 : 1.55, 32, 32]} />
                <meshBasicMaterial color="#22d3ee" transparent opacity={0.1} wireframe />
            </mesh>
            <pointLight position={[0, 0, 0]} intensity={2} color="#22d3ee" distance={10} />


            <ambientLight intensity={0.5} />

            {items.map((item, i) => (
                <TechItem key={i} item={item} position={item.position} rotation={item.rotation} isMobile={isMobile} />
            ))}
        </group>
    );
};

export default TechLogos;
