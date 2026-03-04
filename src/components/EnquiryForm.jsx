import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const EnquiryForm = () => {
    return (
        <section id="contact" className="py-40 bg-[var(--ultra-dark)] relative border-t border-white/5 overflow-hidden">
            {/* Background Branding Watermark */}
            <div className="absolute top-0 right-0 text-[15vw] font-serif italic text-white/[0.02] select-none pointer-events-none -translate-y-1/2 translate-x-1/4">
                Inquiry
            </div>

            <div className="container">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
                    {/* Left Side: Branding & Timeline */}
                    <div className="lg:col-span-5 space-y-24">
                        <div className="space-y-8">
                            <span className="text-[10px] uppercase tracking-[0.6em] text-[var(--premium-gold)] font-bold">The Concierge</span>
                            <h2 className="text-7xl md:text-8xl font-serif italic text-white leading-none">
                                The <span className="block italic pl-12 text-[var(--premium-gold)]">Inquiry</span>
                            </h2>
                            <p className="text-sm text-[var(--text-dim)] uppercase tracking-[0.2em] leading-loose max-w-sm">
                                Define your vision. Our curators will craft a journey that transcends expectations.
                            </p>
                        </div>

                        <div className="space-y-16 relative">
                            <div className="absolute left-[3px] top-0 w-[0.5px] h-full bg-white/10" />
                            {[
                                { title: "CONSULTATION", desc: "A private dialogue with our elite specialists." },
                                { title: "CURATION", desc: "The artistic assembly of your bespoke voyage." },
                                { title: "DEPARTURE", desc: "Flawless transition into the extraordinary." }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-10 group relative">
                                    <div className="w-1.5 h-1.5 rounded-full bg-white/20 border border-[var(--premium-gold)] absolute left-0 top-1.5 group-hover:scale-150 group-hover:bg-[var(--premium-gold)] transition-all duration-500" />
                                    <div className="pl-6 space-y-2">
                                        <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/40 group-hover:text-[var(--premium-gold)] transition-colors duration-500">{item.title}</h4>
                                        <p className="text-[11px] text-[var(--text-dim)] uppercase tracking-[0.15em] font-light leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Side: Elite Form */}
                    <div className="lg:col-span-7 pt-12">
                        <form className="space-y-20">
                            <div className="grid md:grid-cols-2 gap-16">
                                <div className="space-y-6 group">
                                    <label className="text-[10px] uppercase tracking-[0.5em] font-bold text-white/30 group-focus-within:text-[var(--premium-gold)] transition-colors">Name</label>
                                    <input type="text" className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-[var(--premium-gold)] transition-all duration-700 text-base placeholder:text-white/5 focus:placeholder:opacity-0 font-light" placeholder="ELITE GUEST" />
                                </div>
                                <div className="space-y-6 group">
                                    <label className="text-[10px] uppercase tracking-[0.5em] font-bold text-white/30 group-focus-within:text-[var(--premium-gold)] transition-colors">Email</label>
                                    <input type="email" className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-[var(--premium-gold)] transition-all duration-700 text-base placeholder:text-white/5 focus:placeholder:opacity-0 font-light" placeholder="CONCIERGE@ADDRESS.COM" />
                                </div>
                            </div>

                            <div className="space-y-6 group">
                                <label className="text-[10px] uppercase tracking-[0.5em] font-bold text-white/30 group-focus-within:text-[var(--premium-gold)] transition-colors">Destination Enclave</label>
                                <div className="relative">
                                    <select className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-[var(--premium-gold)] transition-all duration-700 text-base appearance-none cursor-pointer text-white/40 uppercase tracking-widest font-light">
                                        <option className="bg-[var(--ultra-dark)]">MALDIVES ARCHIPELAGO</option>
                                        <option className="bg-[var(--ultra-dark)]">SWISS ALPS ENCLAVE</option>
                                        <option className="bg-[var(--ultra-dark)]">AMALFI COAST ESTATE</option>
                                        <option className="bg-[var(--ultra-dark)]">KYOTO ZEN GARDENS</option>
                                    </select>
                                    <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none opacity-20">
                                        <ArrowRight size={14} className="rotate-90" />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-6 group">
                                <label className="text-[10px] uppercase tracking-[0.5em] font-bold text-white/30 group-focus-within:text-[var(--premium-gold)] transition-colors">Message of Intent</label>
                                <textarea rows="3" className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-[var(--premium-gold)] transition-all duration-700 text-base resize-none placeholder:text-white/5 focus:placeholder:opacity-0 font-light" placeholder="DESCRIBE YOUR VISION..."></textarea>
                            </div>

                            <div className="pt-8">
                                <motion.button
                                    whileHover={{ x: 20 }}
                                    className="flex items-center gap-8 group"
                                >
                                    <div className="w-16 h-16 rounded-full border border-[var(--premium-gold)] flex items-center justify-center group-hover:bg-[var(--premium-gold)] group-hover:text-[var(--ultra-dark)] transition-all duration-500">
                                        <ArrowRight size={20} />
                                    </div>
                                    <span className="text-[11px] uppercase tracking-[0.6em] font-bold text-white">Initiate Private Dialogue</span>
                                </motion.button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default EnquiryForm;
