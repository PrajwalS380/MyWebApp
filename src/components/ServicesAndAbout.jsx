import React, { useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import {
    Globe, Smartphone, Cpu, Code2, Cloud, Palette, ShieldCheck,
    ArrowRight, Zap, Clock, Lock, Headphones, CircleDollarSign, CheckCircle2
} from 'lucide-react';

const services = [
    {
        title: "Web Development",
        desc: "We build high-performance, SEO-optimized web applications using Next.js and React. Our sites are not just digital brochures; they are conversion engines designed to load instantly and scale globally.",
        icon: <Globe strokeWidth={1} />,
        color: "#22d3ee", // Cyan
        details: {
            tagline: "Speed. Scale. SEO.",
            challenge: "In a crowded digital landscape, slow load times and poor UX kill conversions instantly.",
            solution: "We engineer Next.js applications that render in milliseconds. By decoupling the frontend from the backend, we ensure your site is impervious to traffic spikes while providing a native-app-like feel.",
            features: ["Server-Side Rendering (SSR)", "Headless CMS Integration", "Vercel Edge Deployment", "Core Web Vitals Optimization"]
        }
    },
    {
        title: "App Development",
        desc: "Native and cross-platform mobile solutions (iOS & Android) that deliver buttery-smooth 60fps performance. We focus on intuitive UX and robust offline capabilities to keep users engaged.",
        icon: <Smartphone strokeWidth={1} />,
        color: "#8b5cf6", // Purple
        details: {
            tagline: "Your Brand, In Their Pocket.",
            challenge: "Users delete apps that are buggy, slow, or confusing within seconds of the first launch.",
            solution: "We build React Native and Flutter apps that feel indistinguishable from native code. With offline-first architecture and buttery smooth 60fps animations, we ensure retention is baked in.",
            features: ["Cross-Platform (iOS/Android)", "Offline-First Architecture", "Real-time Sync", "Biometric Authentication"]
        }
    },
    {
        title: "AI/ML Solutions",
        desc: "Harness the power of Custom Neural Networks, LLMs, and Predictive Analytics. We automate complex workflows, generating actionable business intelligence that gives you a strategic edge.",
        icon: <Cpu strokeWidth={1} />,
        color: "#f43f5e", // Rose
        details: {
            tagline: "Intelligence, Automated.",
            challenge: "Data is useless without interpretation. Manual workflows are slow, error-prone, and unscalable.",
            solution: "We implement custom LLMs and predictive models that automate decision-making. From customer support bots to predictive inventory management, we turn your data into your strongest asset.",
            features: ["Custom LLM Fine-tuning", "Predictive Analytics", "Computer Vision", "Automated Workflows"]
        }
    },
    {
        title: "Software Projects",
        desc: "End-to-end software engineering for enterprise-grade systems. From microservices architecture to database optimization, we build the backbone of your digital operations.",
        icon: <Code2 strokeWidth={1} />,
        color: "#10b981", // Emerald
        details: {
            tagline: "The Backbone of Business.",
            challenge: "Legacy systems and spaghetti code slow down innovation and create security vulnerabilities.",
            solution: "We architect scalable, extensive software systems using modern microservices patterns. We prioritize clean code, test coverage, and documentation to ensure your software is an asset, not a liability.",
            features: ["Microservices Architecture", "API Design", "Legacy Migration", "High-Availability Systems"]
        }
    },
    {
        title: "Cloud Solutions",
        desc: "Secure, scalable serverless infrastructure on AWS and Azure. We design cloud-native architectures that auto-scale with your traffic, ensuring zero downtime and cost efficiency.",
        icon: <Cloud strokeWidth={1} />,
        color: "#3b82f6", // Blue
        details: {
            tagline: "Infinite Scale. Zero Downtime.",
            challenge: "Managing physical servers is expensive and rigid. Traffic spikes can crash traditional hosting.",
            solution: "We migrate your infrastructure to serverless cloud environments. Pay only for what you use, and rest easy knowing your system automatically scales to handle millions of users.",
            features: ["AWS/Azure/GCP", "Docker & Kubernetes", "CI/CD Pipelines", "Cost Optimization"]
        }
    },
    {
        title: "UI/UX Design",
        desc: "Our award-winning design philosophy blends ultra-premium aesthetics with behavioral psychology. We create interfaces that are not only beautiful but also intuitive and accessible.",
        icon: <Palette strokeWidth={1} />,
        color: "#ea580c", // Orange
        details: {
            tagline: "Design That Converts.",
            challenge: "A beautiful product that is hard to use is worthless. Users demand intuitive, frictionless experiences.",
            solution: "We start with user research and wireframing before a single pixel is polished. Our designs are strictly based on behavioral psychology and usability heuristics, ensuring delight at every touchpoint.",
            features: ["User Research", "Wireframing & Prototyping", "Design Systems", "Interaction Design"]
        }
    },
    {
        title: "Maintenance & Support",
        desc: "Your digital assets need to stay healthy. We provide 24/7 dedicated support, security patches, and performance monitoring to ensure your business operations never miss a beat.",
        icon: <ShieldCheck strokeWidth={1} />,
        color: "#64748b", // Slate
        details: {
            tagline: "We've Got Your Back.",
            challenge: "Software decay is real. Without updates, security and performance degrade over time.",
            solution: "We provide proactive monitoring and maintenance. We fix bugs before users find them and keep dependencies up to date to ensure your platform remains secure and performant.",
            features: ["24/7 Monitoring", "Security Audits", "Performance Tuning", "Dependency Updates"]
        }
    }
];

// Service Modal Component
import { X, ExternalLink, ChevronRight } from 'lucide-react';

const ServiceModal = ({ service, onClose }) => {
    React.useEffect(() => {
        // Prevent background scrolling when modal is open
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'auto'; // Restore scrolling on close
        };
    }, []);

    if (!service) return null;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] flex items-center justify-center p-6 md:p-8 bg-black/60 backdrop-blur-xl"
            onClick={onClose}
        >
            <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="bg-slate-900/95 border border-white/10 rounded-3xl w-full max-w-lg md:max-w-5xl h-auto max-h-[85vh] md:max-h-[90vh] relative shadow-2xl shadow-cyan-500/10 flex flex-col overflow-hidden"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Scrollable Content Container */}
                <div
                    className="w-full h-full overflow-y-auto overflow-x-hidden custom-scrollbar touch-pan-y overscroll-contain block md:flex md:flex-row relative z-0"
                    style={{ WebkitOverflowScrolling: 'touch' }}
                >
                    {/* Left Side - Visual & Title */}
                    <div className="w-full md:w-2/5 p-5 pt-12 md:p-12 relative overflow-hidden flex flex-col justify-start md:justify-between h-auto md:min-h-auto text-white shrink-0">
                        {/* Background Gradient */}
                        <div className="absolute inset-0 opacity-20" style={{ background: `linear-gradient(135deg, ${service.color}, transparent)` }} />

                        <div className="relative z-10 pt-4 md:pt-0">
                            <div className="w-12 h-12 md:w-16 md:h-16 mb-4 md:mb-8 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center backdrop-blur-md">
                                {React.cloneElement(service.icon, { size: 28 })}
                            </div>
                            <h2 className="text-2xl md:text-5xl font-black tracking-tighter mb-2 md:mb-4 leading-none">{service.title}</h2>
                            <p className="text-sm md:text-lg font-light opacity-80 border-l-2 pl-4 leading-snug" style={{ borderColor: service.color }}>{service.details?.tagline}</p>
                        </div>

                        <div className="relative z-10 mt-6 md:mt-12">
                            <h4 className="text-[10px] md:text-xs font-bold uppercase tracking-widest opacity-50 mb-3 md:mb-4">Key Features</h4>
                            <ul className="space-y-2 md:space-y-3">
                                {service.details?.features.map((feature, i) => (
                                    <li key={i} className="flex items-center gap-2 md:gap-3 text-xs md:text-sm font-medium">
                                        <CheckCircle2 size={14} className="md:w-4 md:h-4" style={{ color: service.color }} />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Right Side - Detailed Content */}
                    <div className="w-full md:w-3/5 p-5 pt-0 pb-24 md:p-12 bg-black/20 flex flex-col justify-start md:justify-center h-auto">
                        <div className="space-y-5 md:space-y-8">
                            <div>
                                <h3 className="text-base md:text-xl font-bold text-white mb-2 md:mb-3 flex items-center gap-2 md:gap-3">
                                    <span className="p-1 rounded bg-red-500/10 text-red-400"><X size={14} className="md:w-4 md:h-4" /></span>
                                    The Challenge
                                </h3>
                                <p className="text-slate-400 leading-relaxed text-xs md:text-base">
                                    {service.details?.challenge}
                                </p>
                            </div>
                            <div>
                                <h3 className="text-base md:text-xl font-bold text-white mb-2 md:mb-3 flex items-center gap-2 md:gap-3">
                                    <span className="p-1 rounded bg-green-500/10 text-green-400"><CheckCircle2 size={14} className="md:w-4 md:h-4" /></span>
                                    The Solution
                                </h3>
                                <p className="text-slate-300 leading-relaxed text-xs md:text-base">
                                    {service.details?.solution}
                                </p>
                            </div>
                        </div>

                        <div className="mt-6 md:mt-12 pt-6 md:pt-8 border-t border-white/5">
                            <a
                                href="https://calendly.com/sumanixtechnologies/30min"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-white text-black font-bold py-3 md:py-4 px-6 md:px-8 rounded-xl hover:bg-cyan-400 transition-colors w-full flex items-center justify-center gap-2 md:gap-3 uppercase tracking-wider text-xs md:text-sm"
                            >
                                Start Project <ChevronRight size={16} className="md:w-[18px] md:h-[18px]" />
                            </a>
                        </div>
                        {/* Spacer for bottom scrolling */}
                        <div className="h-10 w-full shrink-0 md:hidden" />
                    </div>
                </div>

                {/* Fixed Close Button - Moved to end for DOM priority */}
                <button
                    onClick={onClose}
                    className="absolute top-5 right-5 z-[100] p-2 rounded-full bg-slate-800/80 hover:bg-white text-white hover:text-black transition-colors backdrop-blur-md border border-white/20 shadow-xl"
                >
                    <X size={20} className="md:w-6 md:h-6" />
                </button>
            </motion.div>
        </motion.div>
    );
};

const HorizontalServices = () => {
    const targetRef = useRef(null);
    const [selectedService, setSelectedService] = React.useState(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    // Translate for 7 items. Rough calculation: -(100 - (100/7))% =~ -85.7%
    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-85.7%"]);

    return (
        <section ref={targetRef} id="services" className="relative md:h-[700vh]">
            {/* Desktop Horizontal Scroll */}
            <div className="hidden md:flex sticky top-0 h-screen items-center overflow-hidden">
                <motion.div style={{ x }} className="flex">
                    {services.map((service, index) => (
                        <div key={index} className="relative h-screen w-screen flex-shrink-0 flex items-center justify-center p-8 border-r border-white/5 bg-transparent">
                            {/* Giant Background Number */}
                            <div className="absolute -bottom-20 -right-20 text-[25vw] lg:text-[40vw] font-black text-white/5 select-none leading-none z-0">
                                0{index + 1}
                            </div>

                            <div className="relative z-10 max-w-5xl grid grid-cols-2 gap-16 items-center">
                                {/* Icon / Visual Side */}
                                <div className="aspect-square rounded-[3rem] bg-white/5 border border-white/10 flex items-center justify-center relative overflow-hidden group backdrop-blur-sm">
                                    <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                    <motion.div
                                        className="text-white w-32 h-32 md:w-48 md:h-48 relative z-10"
                                        style={{ color: service.color }}
                                        whileHover={{ scale: 1.1, rotate: 5 }}
                                    >
                                        {React.cloneElement(service.icon, { size: "100%" })}
                                    </motion.div>
                                    {/* Glow - Reduced intensity to show 3D background */}
                                    <div className="absolute inset-0 blur-[100px] opacity-10" style={{ background: service.color }} />
                                </div>

                                {/* Content Side */}
                                <div>
                                    <h3 className="text-5xl lg:text-7xl font-black tracking-tighter mb-8 leading-tight">
                                        {service.title.split(" ").map((word, i) => (
                                            <span key={i} className="block">{word}</span>
                                        ))}
                                    </h3>
                                    <p className="text-xl lg:text-2xl text-slate-400 font-light leading-relaxed mb-12 border-l-2 pl-8" style={{ borderColor: service.color }}>
                                        {service.desc}
                                    </p>
                                    <button
                                        onClick={() => setSelectedService(service)}
                                        className="group flex items-center gap-4 text-sm font-bold uppercase tracking-widest text-white hover:text-cyan-400 transition-colors"
                                    >
                                        Explore Solution
                                        <div className="w-12 h-[1px] bg-white/20 group-hover:bg-cyan-400 transition-colors" />
                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* Mobile Vertical List */}
            <div className="md:hidden flex flex-col">
                {services.map((service, index) => (
                    <div key={index} className="min-h-[80vh] flex flex-col justify-center p-6 border-b border-white/5 relative overflow-hidden">
                        <div className="absolute -right-10 top-20 text-[50vw] font-black text-white/5 select-none leading-none z-0 pointer-events-none">
                            0{index + 1}
                        </div>

                        <div className="relative z-10 pt-20">
                            <div className="w-20 h-20 mb-8 text-white rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center backdrop-blur-md" style={{ color: service.color }}>
                                {React.cloneElement(service.icon, { size: "60%" })}
                            </div>

                            <h3 className="text-5xl font-black tracking-tighter mb-6 leading-[0.9]">
                                {service.title}
                            </h3>

                            <p className="text-lg text-slate-400 font-light leading-relaxed mb-8">
                                {service.desc}
                            </p>

                            <button
                                onClick={() => setSelectedService(service)}
                                className="group flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-white hover:text-cyan-400 transition-colors"
                            >
                                Explore
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal Presence */}
            <AnimatePresence>
                {selectedService && (
                    <ServiceModal
                        service={selectedService}
                        onClose={() => setSelectedService(null)}
                    />
                )}
            </AnimatePresence>
        </section>
    );
};

const TrustBuilder = () => {
    const reasons = [
        { icon: <CheckCircle2 />, title: "Quality Work", desc: "Pixel-perfect execution with zero compromise. We don't ship until it's flawless." },
        { icon: <CircleDollarSign />, title: "Affordable Pricing", desc: "Enterprise quality at startup-friendly rates. We offer transparent, value-driven pricing models." },
        { icon: <Clock />, title: "On-Time Delivery", desc: "We adhere to strict timelines. Your launch date is sacred to us, and we hit it every time." },
        { icon: <Headphones />, title: "24/7 Support", desc: "Dedicated support team available round the clock to resolve issues the moment they arise." },
        { icon: <Zap />, title: "Modern Tech", desc: "Built on the bleeding edge of the Tech ecosystem (React, Next.js, AI) for future-proof solutions." },
        { icon: <Lock />, title: "Secure Systems", desc: "Bank-grade security protocols implemented by default to protect your data and users." },
    ];

    return (
        <section className="py-32 relative z-10">
            <div className="content-container px-6">
                <div className="text-center mb-24 relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/20 blur-[120px] rounded-full -z-10" />
                    <span className="text-cyan-400 font-bold tracking-[0.3em] uppercase text-sm border px-4 py-2 rounded-full border-cyan-500/30 bg-cyan-950/30 backdrop-blur-md">Why Choose Us</span>
                    <h2 className="text-5xl md:text-7xl font-black text-white mt-8 tracking-tighter mix-blend-overlay">THE SUMANIX <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600">STANDARD</span></h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
                    {reasons.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ delay: i * 0.1, duration: 0.5 }}
                            whileHover={{ y: -10, scale: 1.02 }}
                            className="group relative p-8 rounded-3xl overflow-hidden backdrop-blur-md border border-white/5 bg-gradient-to-br from-white/5 to-white/0 hover:border-cyan-500/50 transition-colors duration-500"
                        >
                            {/* Hover Glow Effect */}
                            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            {/* Animated Border Line */}
                            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

                            <div className="relative z-10">
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-white/10 to-transparent border border-white/10 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg shadow-black/20">
                                    <div className="text-cyan-400 group-hover:text-white transition-colors duration-300">
                                        {React.cloneElement(item.icon, { size: 32 })}
                                    </div>
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-4 uppercase tracking-wide group-hover:text-cyan-300 transition-colors">{item.title}</h3>
                                <p className="text-slate-400 leading-relaxed group-hover:text-slate-200 transition-colors">
                                    {item.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const About = () => {
    return (
        <section id="about" className="py-20 md:py-32 relative z-10 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-12 md:gap-20 items-end mb-16 md:mb-24">
                    <div>
                        <span className="text-cyan-400 font-bold tracking-[0.3em] uppercase text-sm mb-4 block">Who We Are</span>
                        <h2 className="text-5xl md:text-9xl font-black text-white tracking-tighter leading-[0.8]">
                            SUMANIX <br />
                            <span className="text-transparent" style={{ WebkitTextStroke: '2px #fff' }}>TECH.</span>
                        </h2>
                    </div>
                    <div className="text-lg md:text-2xl text-slate-400 font-light leading-relaxed">
                        <p className="mb-8">
                            <span className="text-white font-bold">SuManix Technologies</span> is a premier digital arsenal based in Bangalore, India.
                            We don't just write code; we engineer competitive advantages for modern businesses by fusing creativity with technical rigor.
                        </p>
                        <p>
                            From silicon to cloud, we build complete ecosystems that define the future. Whether you are a startup needing an MVP or an enterprise seeking digital transformation, we are your strategic partner.
                        </p>
                    </div>
                </div>

                {/* Mission & Vision */}
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="p-8 md:p-10 border-l border-white/20">
                        <h3 className="text-2xl md:text-3xl font-black text-white mb-4">OUR MISSION</h3>
                        <p className="text-slate-400 text-base md:text-lg">To empower modern businesses with ultra-premium digital solutions that drive growth and innovation.</p>
                    </div>
                    <div className="p-8 md:p-10 border-l border-white/20">
                        <h3 className="text-2xl md:text-3xl font-black text-white mb-4">OUR VISION</h3>
                        <p className="text-slate-400 text-base md:text-lg">To be the global standard for digital innovation, where engineering excellence meets artistic fluidity.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

const ServicesAndAbout = () => {
    return (
        <>
            <About />
            <HorizontalServices />
            <TrustBuilder />
        </>
    );
};

export default ServicesAndAbout;
