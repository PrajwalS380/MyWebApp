import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useSpring, animated } from '@react-spring/three';

const SceneTransition = ({ active, children }) => {
    const { opacity } = useSpring({
        opacity: active ? 1 : 0,
        config: { mass: 1, tension: 280, friction: 60 }
    });

    return (
        <animated.group visible={opacity.to(o => o > 0.01)}>
            {/* Using a simple opacity hack for materials inside, 
                 or just scaling out/in for "portal" effect */}
            {/* 
                Fix: Scale up (expand) instead of down to avoid "white singularity" flash 
                when additive particles overlap at 0,0,0.
                Range: 0 (invisible) -> 1 (visible)
                Scale: 1.5 (zoomed in/out) -> 1 (normal)
            */}
            <animated.group scale={opacity.to([0, 1], [1.5, 1])}>
                {children}
            </animated.group>
        </animated.group>
    );
};

export default SceneTransition;
