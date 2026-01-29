import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Instagram, Send, Sparkles } from 'lucide-react';

const Contact = () => {
    return (
        <div className="pt-32 pb-24 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-5xl font-bold mb-4">Get in <span className="text-gradient">Touch</span></h1>
                    <p className="text-slate-400">Let's discuss how we can bring your vision to life.</p>
                </div>

                <div className="grid lg:grid-cols-2 gap-16">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <div className="space-y-8 mb-12">
                            <div className="flex items-center gap-6 p-6 glass-card rounded-2xl">
                                <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center text-cyan-400">
                                    <Mail />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500 uppercase font-bold tracking-widest">Email Us</p>
                                    <p className="text-lg font-semibold">sumanixtechnologies@gmail.com</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-6 p-6 glass-card rounded-2xl">
                                <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center text-purple-400">
                                    <Phone />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500 uppercase font-bold tracking-widest">Call Us</p>
                                    <p className="text-lg font-semibold">+91 7676859129</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-6 p-6 glass-card rounded-2xl">
                                <div className="w-12 h-12 bg-pink-500/20 rounded-xl flex items-center justify-center text-pink-400">
                                    <Instagram />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500 uppercase font-bold tracking-widest">Instagram</p>
                                    <p className="text-lg font-semibold">sumanix_technologies</p>
                                </div>
                            </div>
                        </div>

                        <div className="p-8 glass-card rounded-3xl bg-gradient-to-br from-cyan-500/10 to-purple-600/10 border-cyan-500/20">
                            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                                <Sparkles className="text-cyan-400" />
                                Book a Consultation
                            </h3>
                            <p className="text-slate-400 mb-6">Schedule a 30-minute discovery call with our experts to discuss your project requirements.</p>
                            <a
                                href="https://calendly.com/sumanixtechnologies/30min"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-primary inline-block"
                            >
                                Schedule via Calendly
                            </a>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="glass p-8 md:p-12 rounded-[32px]"
                    >
                        <form className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-400">Full Name</label>
                                    <input type="text" placeholder="John Doe" className="w-full bg-slate-900 border border-slate-800 rounded-xl p-4 focus:border-cyan-500 outline-none transition-all" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-400">Email Address</label>
                                    <input type="email" placeholder="john@example.com" className="w-full bg-slate-900 border border-slate-800 rounded-xl p-4 focus:border-cyan-500 outline-none transition-all" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-400">Service Needed</label>
                                <select className="w-full bg-slate-900 border border-slate-800 rounded-xl p-4 focus:border-cyan-500 outline-none transition-all">
                                    <option>Web Development</option>
                                    <option>Mobile App</option>
                                    <option>AI Solutions</option>
                                    <option>UI/UX Design</option>
                                    <option>Maintenance</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-400">Message</label>
                                <textarea rows="4" placeholder="Tell us about your project..." className="w-full bg-slate-900 border border-slate-800 rounded-xl p-4 focus:border-cyan-500 outline-none transition-all resize-none"></textarea>
                            </div>
                            <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2 py-4">
                                Send Message <Send className="w-4 h-4" />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
