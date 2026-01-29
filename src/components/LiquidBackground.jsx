import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Color } from 'three';

const FluidShader = {
    vertexShader: `
    varying vec2 vUv;
    varying float vTime;
    uniform float uTime;
    
    void main() {
      vUv = uv;
      vTime = uTime;
      vec3 pos = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
  `,
    fragmentShader: `
    varying vec2 vUv;
    varying float vTime;
    
    // Noise function
    vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }
    
    float snoise(vec2 v) {
      const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
      vec2 i  = floor(v + dot(v, C.yy) );
      vec2 x0 = v - i + dot(i, C.xx);
      vec2 i1;
      i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
      vec4 x12 = x0.xyxy + C.xxzz;
      x12.xy -= i1;
      i = mod289(i);
      vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 )) + i.x + vec3(0.0, i1.x, 1.0 ));
      vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
      m = m*m ;
      m = m*m ;
      vec3 x = 2.0 * fract(p * C.www) - 1.0;
      vec3 h = abs(x) - 0.5;
      vec3 ox = floor(x + 0.5);
      vec3 a0 = x - ox;
      m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
      vec3 g;
      g.x  = a0.x  * x0.x  + h.x  * x0.y;
      g.yz = a0.yz * x12.xz + h.yz * x12.yw;
      return 130.0 * dot(m, g);
    }

    void main() {
      vec2 uv = vUv;
      
      // Fluid movement
      float time = vTime * 0.2;
      
      float n1 = snoise(uv * 3.0 + time);
      float n2 = snoise(uv * 6.0 - time * 0.5);
      float n3 = snoise(uv * 12.0 + time * 0.2);
      
      float finalNoise = n1 * 0.5 + n2 * 0.25 + n3 * 0.125;
      
      // Color Palette: Deep Space with Aurora/Cyan accents
      vec3 color1 = vec3(0.01, 0.02, 0.09); // Deep Blue/Black
      vec3 color2 = vec3(0.04, 0.71, 0.84); // Cyan
      vec3 color3 = vec3(0.55, 0.36, 0.97); // Purple
      
      // Mixing logic
      float mix1 = smoothstep(-0.5, 0.8, finalNoise);
      float mix2 = smoothstep(0.2, 1.0, finalNoise);
      
      vec3 finalColor = mix(color1, color2, mix1);
      finalColor = mix(finalColor, color3, mix2 * 0.4); // Subtle purple accents
      
      // Vignette
      float dist = distance(uv, vec2(0.5));
      finalColor *= 1.0 - dist * 0.6;

      gl_FragColor = vec4(finalColor, 1.0);
    }
  `
};

const BackgroundMesh = () => {
    const mesh = useRef();
    const uniforms = useMemo(
        () => ({
            uTime: { value: 0 },
        }),
        []
    );

    useFrame((state) => {
        const { clock } = state;
        mesh.current.material.uniforms.uTime.value = clock.getElapsedTime();
    });

    return (
        <mesh ref={mesh} scale={[10, 10, 1]}>
            <planeGeometry args={[2, 2]} />
            <shaderMaterial
                uniforms={uniforms}
                vertexShader={FluidShader.vertexShader}
                fragmentShader={FluidShader.fragmentShader}
            />
        </mesh>
    );
};

const LiquidBackground = () => {
    return (
        <div className="fixed inset-0 z-[-1] pointer-events-none">
            <Canvas camera={{ position: [0, 0, 1] }}>
                <BackgroundMesh />
            </Canvas>
            {/* Cinematic Noise Overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        </div>
    );
};

export default LiquidBackground;
