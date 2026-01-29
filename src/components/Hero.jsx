import { motion, useScroll, useTransform } from 'framer-motion';
import React, { useEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';

const Hero = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <section ref={containerRef} className="relative h-[100dvh] w-full flex flex-col items-center justify-center overflow-hidden">
            <motion.div style={{ y, opacity }} className="relative z-10 text-center flex flex-col items-center">

                {/* Premium Decal */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="mb-8"
                >
                    <span className="decal-premium text-xs md:text-sm tracking-[0.5em] backdrop-blur-md border-white/10 bg-white/5 px-6 py-2 rounded-full">
                        EST. 2026
                    </span>
                </motion.div>

                {/* Massive Typographic Lockup (Background Watermark) */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 opacity-50 pointer-events-none whitespace-nowrap">
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                        className="text-[20vw] sm:text-[18vw] md:text-[15vw] leading-none font-black tracking-tighter text-white/5 text-center select-none"
                        style={{ WebkitTextStroke: '2px rgba(255,255,255,0.4)' }}
                    >
                        SUMANIX
                    </motion.h1>
                </div>

                {/* Foreground Content */}
                <div className="relative z-10 flex flex-col items-center max-w-5xl mx-auto px-6 w-full pt-20 md:pt-0">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter text-center leading-[1.1] md:leading-[0.9] mb-6 md:mb-8"
                    >
                        We build <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Web, App & AI</span> solutions for modern businesses.
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.4 }}
                        className="text-base sm:text-lg md:text-2xl text-slate-300 font-light tracking-wide text-center max-w-xl md:max-w-3xl mb-8 md:mb-12 px-4"
                    >
                        We engineer scalable digital ecosystems that fuse ultra-premium aesthetics with enterprise-grade performance, helping ambitious brands dominate their markets.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.6 }}
                        className="flex flex-col items-center gap-4 w-full sm:w-auto"
                    >
                        <div className="flex flex-col sm:flex-row items-center gap-4 md:gap-6 w-full sm:w-auto">
                            <a
                                href="https://wa.me/917676859129"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full sm:w-auto px-8 py-4 bg-white text-black text-sm font-black uppercase tracking-widest rounded-full hover:bg-cyan-400 transition-colors text-center"
                            >
                                Get Started
                            </a>
                            <a
                                href="#services"
                                className="w-full sm:w-auto px-8 py-4 border border-white/20 text-white text-sm font-black uppercase tracking-widest rounded-full hover:bg-white/10 transition-colors backdrop-blur-sm text-center"
                            >
                                View Services
                            </a>
                        </div>

                        <a
                            href="https://calendly.com/sumanixtechnologies/30min"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white/70 hover:text-cyan-400 text-xs font-bold uppercase tracking-[0.2em] transition-colors border-b border-white/20 hover:border-cyan-400 pb-1"
                        >
                            Book a Consultation
                        </a>
                    </motion.div>
                </div>

            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
            >
                <div className="w-[1px] h-12 bg-gradient-to-b from-cyan-400 to-transparent"></div>
                <ArrowDown className="text-cyan-400 w-4 h-4 animate-bounce" />
            </motion.div>
        </section>
    );
};

export default Hero;
