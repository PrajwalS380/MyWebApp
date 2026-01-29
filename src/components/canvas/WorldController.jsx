import React, { useState, useLayoutEffect } from 'react';
import { useThree } from '@react-three/fiber';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SceneTransition from './SceneTransition';
import HeroWorld from './HeroWorld';
import NeuralWorld from './NeuralWorld';
import ServicesWorld from './ServicesWorld';
import TechLogos from './TechLogos';
import ProjectHologram from './ProjectHologram';

// Register plugin
gsap.registerPlugin(ScrollTrigger);

const WorldController = () => {
    const [activeWorld, setActiveWorld] = useState('Hero');
    const { camera } = useThree();

    useLayoutEffect(() => {
        let ctx = gsap.context(() => {
            // 1. Hero is default

            // 2. About Section -> Neural World
            ScrollTrigger.create({
                trigger: "#about",
                start: "top center",
                end: "bottom center",
                onEnter: () => setActiveWorld('Neural'),
                onLeaveBack: () => setActiveWorld('Hero'),
            });

            // 3. Services Section -> Services World
            ScrollTrigger.create({
                trigger: "#services",
                start: "top center",
                end: "bottom center",
                onEnter: () => setActiveWorld('Services'),
                onLeaveBack: () => setActiveWorld('Neural'),
            });

            // 4. Projects Section -> Project Hologram
            ScrollTrigger.create({
                trigger: "#projects",
                start: "top center",
                end: "bottom center",
                onEnter: () => setActiveWorld('Projects'),
                onLeaveBack: () => setActiveWorld('Services'),
            });

            // 5. Tech Stack (Triggering specifically if we can find it, else it might overlap)
            // Let's assume there is a section with id="tech" or similar.
            // If not found, it won't break, just won't trigger.
            ScrollTrigger.create({
                trigger: "#tech-stack",
                start: "top center",
                end: "bottom center",
                onEnter: () => setActiveWorld('Tech'),
                onLeaveBack: () => setActiveWorld('Projects'),
            });
        });

        return () => ctx.revert();
    }, [camera]);

    return (
        <>
            <SceneTransition active={activeWorld === 'Hero'}>
                <HeroWorld />
            </SceneTransition>

            <SceneTransition active={activeWorld === 'Neural'}>
                <NeuralWorld />
            </SceneTransition>

            <SceneTransition active={activeWorld === 'Services'}>
                <ServicesWorld />
            </SceneTransition>

            <SceneTransition active={activeWorld === 'Projects'}>
                <ProjectHologram />
            </SceneTransition>

            <SceneTransition active={activeWorld === 'Tech'}>
                <TechLogos />
            </SceneTransition>
        </>
    );
};

export default WorldController;
