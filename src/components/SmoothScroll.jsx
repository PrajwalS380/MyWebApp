import { ReactLenis } from 'lenis/react'
import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

function SmoothScroll({ children }) {
    useEffect(() => {
        // Sync ScrollTrigger with GSAP ticker
        // ReactLenis manages the scroll loop, we just need to tell ScrollTrigger to update
        // The default ScrollTrigger configuration works well with window scroll, which Lenis uses by default in root mode.
        // However, forcing an update on ticker ensures perfect sync.
        const update = (time) => {
            ScrollTrigger.update();
        };

        gsap.ticker.add(update);

        return () => {
            gsap.ticker.remove(update);
        };
    }, []);

    return (
        <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothWheel: true }}>
            {children}
        </ReactLenis>
    );
}

export default SmoothScroll;
