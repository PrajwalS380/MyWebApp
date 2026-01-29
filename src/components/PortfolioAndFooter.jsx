import React, { useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, TrackballControls, Float } from '@react-three/drei';
import { ArrowUpRight, ArrowRight, ExternalLink, X, ChevronRight } from 'lucide-react';
import * as THREE from 'three';

// Import Project Images
import ecommerceImg from '../assets/projects/ecommerce.png';
import healthImg from '../assets/projects/health.png';
import aiImg from '../assets/projects/ai.png';
import campusImg from '../assets/projects/campus.png';
import fintechImg from '../assets/projects/fintech.png';
import taskImg from '../assets/projects/task.png';

const techStack = [
    "HTML", "CSS", "JavaScript", "React", "Three.js", "Node.js", "Next.js",
    "TypeScript", "AWS", "Python", "GraphQL", "Docker", "Tailwind",
    "Figma", "Blender", "PostgreSQL", "Redis", "Solidity",
    "Rust", "Go", "Kubernetes", "TensorFlow", "OpenAI",
    "Java", "Spring Boot", "Kafka", "Microservices", "Hibernate", "Maven"
];

const projects = [
    {
        category: "Website Project",
        title: "E-Commerce Platform",
        desc: "A headless commerce solution with ultra-fast page loads and AI recommendations.",
        color: "from-cyan-500 to-blue-600",
        image: ecommerceImg,
        challenge: "The client needed a scalable platform capable of handling Black Friday traffic spikes while delivering personalized product suggestions in real-time.",
        solution: "We built a headless architecture using Next.js and Shopify Plus, integrated with a custom Python-based recommendation engine.",
        outcome: "300% increase in page speed and a 45% uplift in conversion rates."
    },
    {
        category: "App Project",
        title: "HealthTrack Pro",
        desc: "Cross-platform wellness app integrating wearable data with real-time analytics.",
        color: "from-purple-500 to-pink-600",
        image: healthImg,
        challenge: "Fragmented data from various wearables made it impossible for users to get a holistic view of their health.",
        solution: "Developed a unified data ingestion pipeline capable of syncing with Apple Health, Fitbit, and Garmin APIs simultaneously.",
        outcome: "Ranked #1 in Health & Fitness category within 3 months of launch."
    },
    {
        category: "AI Project",
        title: "NeuroPredict",
        desc: "Enterprise forecasting engine using custom LLMs to predict market trends.",
        color: "from-emerald-500 to-teal-600",
        image: aiImg,
        challenge: "Traditional forecasting models were too slow and reactive for the volatile crypto markets.",
        solution: "Implemented a transformer-based LLM fine-tuned on real-time financial news and sentiment analysis.",
        outcome: "Improved prediction accuracy by 28% over legacy systems."
    },
    {
        category: "Student Project",
        title: "CampusConnect",
        desc: "A comprehensive university management system for students and faculty.",
        color: "from-orange-500 to-red-600",
        image: campusImg,
        challenge: "The university's existing system was a decade old, causing scheduling conflicts and lost grade data.",
        solution: "Designed a clean, mobile-first student portal with real-time grade tracking and automated conflict resolution for scheduling.",
        outcome: "Adopted by 3 major universities, serving over 50,000 students."
    },
    {
        category: "FinTech",
        title: "VaultSafe API",
        desc: "Secure banking integration layer handling millions of transactions with zero latency.",
        color: "from-slate-500 to-gray-600",
        image: fintechImg,
        challenge: "Banks needed a secure way to expose their legacy core banking systems to modern fintech apps.",
        solution: "Built a bank-grade API gateway with mTLS authentication and real-time fraud detection algorithms.",
        outcome: "Processed $1B+ in transaction volume with zero security breaches."
    },
    {
        category: "SaaS Product",
        title: "TaskFlow Enterprise",
        desc: "Project management suite with real-time collaboration and AI resource allocation.",
        color: "from-indigo-500 to-violet-600",
        image: taskImg,
        challenge: "Teams were drowning in email threads and disconnected tools, leading to missed deadlines.",
        solution: "Created an all-in-one workspace with Kanban boards, Gantt charts, and an AI assistant that auto-assigns tasks based on workload.",
        outcome: "Reduced project turnaround time by 40% for enterprise clients."
    }
];

const CaseStudyModal = ({ project, onClose }) => {
    React.useEffect(() => {
        // Prevent background scrolling when modal is open
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'auto'; // Restore scrolling on close
        };
    }, []);

    if (!project) return null;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            // Mobile: p-4 to show it's a card, Desktop: p-8
            // Mobile: p-4 and safe-area handling.
            className="fixed inset-0 z-[100] h-[100dvh] w-full flex items-center justify-center p-4 md:p-8 bg-black/80 backdrop-blur-md"
            onClick={onClose}
        >
            <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                // Mobile: max-h-[85vh] rounded-2xl. Desktop: max-h-[90vh] rounded-3xl
                // Mobile: max-h-[85dvh] w-[90vw] to ensure it fits. Desktop: max-h-[90vh]
                // Removed flex-col to allow standard flow scrolling. Added block.
                className="bg-slate-900 border border-white/10 rounded-2xl md:rounded-3xl w-[90vw] md:w-full max-w-6xl max-h-[85dvh] md:max-h-[90vh] m-auto overflow-y-scroll overflow-x-hidden relative shadow-2xl shadow-cyan-500/10 custom-scrollbar block md:block touch-pan-y overscroll-contain"
                style={{ WebkitOverflowScrolling: 'touch' }}
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 md:top-6 md:right-6 z-50 p-3 md:p-2 rounded-full bg-black/50 hover:bg-white text-white hover:text-black transition-colors backdrop-blur-sm"
                >
                    <X size={20} />
                </button>

                <div className="grid lg:grid-cols-2 gap-0 pb-12 md:pb-0">
                    {/* Image Side - Further shrink height on mobile */}
                    {/* Image Side - Reduce height on mobile to save space */}
                    <div className="relative h-48 md:h-56 lg:h-auto lg:min-h-[400px] shrink-0">
                        <img
                            src={project.image}
                            alt={project.title}
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div className={`absolute inset-0 bg-gradient-to-br ${project.color} mix-blend-overlay opacity-40`} />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent lg:hidden" />
                    </div>

                    {/* Content Side - Reduce padding on mobile */}
                    <div className="p-4 md:p-12 flex flex-col justify-center bg-slate-900">
                        <span className={`inline-block px-2 py-0.5 text-xs md:text-xs font-bold uppercase tracking-widest rounded-full bg-white/5 text-white w-fit mb-2 md:mb-6 border border-white/10`}>
                            {project.category}
                        </span>

                        {/* Smaller title on mobile */}
                        <h2 className="text-2xl md:text-5xl font-black text-white mb-3 md:mb-6 leading-tight break-words">
                            {project.title}
                        </h2>

                        <div className="space-y-3 md:space-y-8">
                            <div>
                                <h4 className="text-cyan-400 font-bold uppercase tracking-widest text-xs md:text-sm mb-0.5 md:mb-2">The Challenge</h4>
                                <p className="text-slate-300 leading-relaxed text-sm md:text-lg break-words">{project.challenge}</p>
                            </div>
                            <div>
                                <h4 className="text-purple-400 font-bold uppercase tracking-widest text-xs md:text-sm mb-0.5 md:mb-2">The Solution</h4>
                                <p className="text-slate-300 leading-relaxed text-sm md:text-lg break-words">{project.solution}</p>
                            </div>
                            <div>
                                <h4 className="text-emerald-400 font-bold uppercase tracking-widest text-xs md:text-sm mb-0.5 md:mb-2">The Outcome</h4>
                                <p className="text-slate-300 leading-relaxed text-sm md:text-lg break-words">{project.outcome}</p>
                            </div>
                        </div>


                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

const ProjectGallery = () => {
    const [selectedProject, setSelectedProject] = useState(null);

    return (
        <section id="projects" className="py-20 md:py-32 relative z-10 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-20 gap-8">
                    <div>
                        <span className="text-cyan-400 font-bold tracking-[0.3em] uppercase text-sm">Portfolio</span>
                        <h2 className="text-5xl md:text-7xl font-black text-white mt-4 tracking-tighter leading-none">
                            FEATURED<br />WORKS
                        </h2>
                    </div>
                    <p className="text-slate-400 max-w-md text-lg text-left md:text-left">
                        A curated selection of our digital craftsmanship. From concept to launch, we deliver perfection.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -10 }}
                            onClick={() => setSelectedProject(project)}
                            className="group relative aspect-[4/3] rounded-3xl overflow-hidden bg-slate-900/40 backdrop-blur-md border border-white/10 cursor-pointer"
                        >
                            {/* Project Image Background */}
                            <div className="absolute inset-0">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-slate-950/60 group-hover:bg-slate-950/40 transition-colors duration-500" />
                                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} mix-blend-overlay opacity-50 group-hover:opacity-60 transition-opacity duration-500`} />
                            </div>

                            {/* Content */}
                            <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
                                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                    <span className="text-xs font-bold uppercase tracking-widest text-white/80 mb-2 block border border-white/20 w-fit px-2 py-1 rounded-full bg-black/30 backdrop-blur-sm">
                                        {project.category}
                                    </span>
                                    <h3 className="text-3xl md:text-4xl font-black text-white mb-2 leading-tight">{project.title}</h3>
                                    <p className="text-slate-200 text-sm md:text-base mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 hidden md:block line-clamp-2">
                                        {project.desc}
                                    </p>
                                    <div className="inline-flex items-center gap-2 text-white font-bold uppercase text-xs tracking-widest group-hover:translate-x-2 transition-transform duration-300">
                                        View Case Study <ChevronRight className="w-4 h-4 text-cyan-400" />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Case Study Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <CaseStudyModal
                        project={selectedProject}
                        onClose={() => setSelectedProject(null)}
                    />
                )}
            </AnimatePresence>
        </section>
    );
};

// ... keep existing footer ...
const PortfolioAndFooter = () => {
    const currentYear = new Date().getFullYear();

    return (
        <>
            <ProjectGallery />
            {/* TechSphere Section - Dedicated UI */}
            {/* Added justify-start and pt-20 for mobile to push text to top */}
            <section id="tech-stack" className="min-h-[100vh] w-full relative z-0 flex flex-col items-center justify-start pt-32 md:justify-center md:pt-0 pointer-events-none">
                <div className="text-center relative z-10 px-6">
                    <span className="text-cyan-400 font-bold tracking-[0.3em] uppercase text-sm border px-4 py-2 rounded-full border-cyan-500/30 bg-cyan-950/30 backdrop-blur-md mb-8 inline-block">
                        Innovation Core
                    </span>
                    <h2 className="text-3xl md:text-8xl font-black text-white tracking-tighter mb-6 mix-blend-overlay opacity-80">
                        OUR TECH <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">ARSENAL</span>
                    </h2>
                    <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
                        We leverage a cutting-edge stack to build scalable, high-performance, and future-proof digital ecosystems.
                    </p>
                </div>
            </section>

            <footer id="contact" className="relative bg-slate-950/30 backdrop-blur-xl py-12 md:py-24 border-t border-white/5 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-12 md:gap-20">

                        {/* Huge CTA */}
                        <div>
                            <span className="text-cyan-400 font-bold tracking-[0.3em] uppercase text-sm mb-4 block">Ready to start?</span>
                            <h2 className="text-[12vw] md:text-[10vw] leading-none font-black text-white tracking-tighter mb-8">
                                LET'S<br />BUILD.
                            </h2>
                            <a href="https://calendly.com/sumanixtechnologies/30min" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-4 text-xl md:text-3xl font-light text-slate-300 hover:text-cyan-400 transition-colors">
                                <span className="underline decoration-1 underline-offset-8">Request a Quote</span>
                                <ArrowRight className="w-6 h-6 md:w-8 md:h-8 group-hover:translate-x-2 transition-transform" />
                            </a>
                        </div>

                        {/* Grid Links */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 self-end">
                            <div className="md:col-span-2">
                                <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-6">Company Overview</h4>
                                <p className="text-slate-400 text-sm leading-relaxed max-w-sm mb-8">
                                    SuManix Technologies is an innovation-first software agency. We partner with visionaries to build digital products that disrupt markets and define categories.
                                </p>
                            </div>
                            <div>
                                <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-6">Contact Info</h4>
                                <ul className="space-y-4">
                                    <li>
                                        <a href="mailto:sumanixtechnologies@gmail.com" className="text-base md:text-lg text-white hover:text-cyan-400 transition-colors font-medium break-all">sumanixtechnologies@gmail.com</a>
                                    </li>
                                    <li>
                                        <a href="tel:+917676859129" className="text-base md:text-lg text-white hover:text-cyan-400 transition-colors font-medium">+91 7676859129</a>
                                    </li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-6">Socials</h4>
                                <ul className="space-y-4">
                                    <li>
                                        <a href="https://www.instagram.com/sumanix_technologies" target="_blank" rel="noopener noreferrer" className="text-base md:text-lg text-slate-400 hover:text-white transition-colors">Instagram</a>
                                    </li>
                                    <li>
                                        <a href="https://wa.me/917676859129" target="_blank" rel="noopener noreferrer" className="text-base md:text-lg text-slate-400 hover:text-white transition-colors">WhatsApp</a>
                                    </li>
                                </ul>
                            </div>
                        </div>

                    </div>

                    <div className="mt-20 md:mt-32 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 opacity-40 hover:opacity-100 transition-opacity">
                        <p className="text-xs md:text-sm text-center md:text-left">© {currentYear} SuManix Technologies. All rights reserved.</p>
                        <div className="flex gap-6">
                            <a href="/privacy" className="text-[10px] md:text-xs font-bold uppercase tracking-widest hover:text-cyan-400">Privacy</a>
                            <a href="/terms" className="text-[10px] md:text-xs font-bold uppercase tracking-widest hover:text-cyan-400">Terms</a>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
};

export default PortfolioAndFooter;
