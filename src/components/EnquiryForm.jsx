import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const EnquiryForm = () => {
    return (
        <section className="bg-[var(--midnight)] py-32 relative overflow-hidden">
            {/* Ambient Background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-[var(--premium-gold)]/5 rounded-full blur-[200px] -z-0" />

            <div className="container relative z-10">
                <div className="grid lg:grid-cols-2 gap-24 items-start">
                    <div>
                        <span className="text-[var(--premium-gold)] text-[10px] uppercase tracking-[0.4em] font-bold mb-6 block">CONCIERGE</span>
                        <h2 className="text-6xl md:text-8xl font-light leading-tight mb-10">
                            The <span className="italic">Inquiry</span>
                        </h2>
                        <p className="text-[var(--text-dim)] text-lg font-light leading-relaxed max-w-md mb-12">
                            Share your aspirations with our curators. We will design a journey as unique as your own signature.
                        </p>

                        <div className="space-y-12">
                            {[
                                { title: "CONSULTATION", desc: "Speak with a dedicated travel specialist to discuss your vision." },
                                { title: "CURATION", desc: "A bespoke itinerary crafted exclusively for your desires." },
                                { title: "DEPARTURE", desc: "Seamless execution of your extraordinary voyage." }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-8 group">
                                    <div className="pt-1">
                                        <div className="w-8 h-8 rounded-full border border-[var(--premium-gold)]/30 flex items-center justify-center text-[10px] text-[var(--premium-gold)] font-bold group-hover:bg-[var(--premium-gold)] group-hover:text-[var(--ultra-dark)] transition-all duration-500">
                                            0{i + 1}
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <h4 className="text-[11px] uppercase tracking-[0.3em] font-bold text-white/90">{item.title}</h4>
                                        <p className="text-xs text-[var(--text-dim)] uppercase tracking-widest leading-relaxed max-w-[300px]">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="glass-panel p-12 md:p-16 relative overflow-hidden"
                    >
                        <form className="space-y-10">
                            <div className="grid md:grid-cols-2 gap-8">
                                <div className="space-y-3">
                                    <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/60">Full Name</label>
                                    <input type="text" className="w-full bg-white/5 border border-white/10 p-4 outline-none focus:border-[var(--premium-gold)]/50 transition-colors text-sm placeholder:text-white/20" placeholder="e.g. Alexander Vance" />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/60">Email Address</label>
                                    <input type="email" className="w-full bg-white/5 border border-white/10 p-4 outline-none focus:border-[var(--premium-gold)]/50 transition-colors text-sm placeholder:text-white/20" placeholder="vance@luxury.com" />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/60">Select Enclave</label>
                                <div className="relative">
                                    <select className="w-full bg-white/5 border border-white/10 p-4 outline-none focus:border-[var(--premium-gold)]/50 transition-colors text-sm appearance-none cursor-pointer text-white/40">
                                        <option className="bg-[var(--ultra-dark)]">MALDIVES ARCHIPELAGO</option>
                                        <option className="bg-[var(--ultra-dark)]">SWISS ALPS ENCLAVE</option>
                                        <option className="bg-[var(--ultra-dark)]">AMALFI COAST ESTATE</option>
                                        <option className="bg-[var(--ultra-dark)]">KYOTO ZEN GARDENS</option>
                                    </select>
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-40">
                                        <svg width="10" height="6" viewBox="0 0 10 6" fill="none" stroke="currentColor"><path d="M1 1L5 5L9 1" strokeWidth="1.5" /></svg>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/60">Your Vision</label>
                                <textarea rows="4" className="w-full bg-white/5 border border-white/10 p-4 outline-none focus:border-[var(--premium-gold)]/50 transition-colors text-sm resize-none placeholder:text-white/20" placeholder="Describe your dream journey..."></textarea>
                            </div>

                            <div className="pt-4">
                                <button className="w-full py-5 bg-[var(--premium-gold)] text-[var(--ultra-dark)] text-[11px] uppercase tracking-[0.4em] font-bold hover:bg-[var(--accent-gold)] transition-all duration-300 flex items-center justify-center gap-3 group">
                                    Send Inquiry <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default EnquiryForm;
