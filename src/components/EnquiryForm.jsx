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

                        <div className="relative pl-12 space-y-16 py-4">
                            <div className="absolute left-[7px] top-0 w-[1px] h-full bg-gradient-to-b from-[var(--premium-gold)]/40 via-[var(--premium-gold)]/10 to-transparent" />
                            {[
                                { title: "CONSULTATION", desc: "Speak with a dedicated travel specialist." },
                                { title: "CURATION", desc: "A bespoke itinerary crafted for your desires." },
                                { title: "DEPARTURE", desc: "Seamless execution of your extraordinary voyage." }
                            ].map((item, i) => (
                                <div key={i} className="relative group">
                                    <div className="absolute -left-[12px] top-1 w-[11px] h-[11px] rounded-full bg-[var(--ultra-dark)] border border-[var(--premium-gold)] group-hover:scale-125 transition-transform duration-500" />
                                    <div className="space-y-3">
                                        <h4 className="text-[11px] uppercase tracking-[0.4em] font-bold text-[var(--premium-gold)]/60 group-hover:text-[var(--premium-gold)] transition-colors duration-700">{item.title}</h4>
                                        <p className="text-[12px] text-[var(--text-dim)] uppercase tracking-[0.2em] leading-relaxed max-w-[280px] font-light">{item.desc}</p>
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
                            <div className="grid md:grid-cols-2 gap-12">
                                <div className="group space-y-4">
                                    <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/30 group-focus-within:text-[var(--premium-gold)] transition-colors">Full Name</label>
                                    <input type="text" className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-[var(--premium-gold)] transition-all duration-700 text-sm placeholder:text-white/10 focus:placeholder:opacity-0" placeholder="ESTEEMED GUEST" />
                                </div>
                                <div className="group space-y-4">
                                    <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/30 group-focus-within:text-[var(--premium-gold)] transition-colors">Email</label>
                                    <input type="email" className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-[var(--premium-gold)] transition-all duration-700 text-sm placeholder:text-white/10 focus:placeholder:opacity-0" placeholder="EMAIL ADDRESS" />
                                </div>
                            </div>

                            <div className="group space-y-4">
                                <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/30 group-focus-within:text-[var(--premium-gold)] transition-colors">Destination Preference</label>
                                <div className="relative">
                                    <select className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-[var(--premium-gold)] transition-all duration-700 text-sm appearance-none cursor-pointer uppercase tracking-widest text-white/60 focus:text-white">
                                        <option className="bg-[var(--ultra-dark)]">MALDIVES ARCHIPELAGO</option>
                                        <option className="bg-[var(--ultra-dark)]">SWISS ALPS</option>
                                        <option className="bg-[var(--ultra-dark)]">AMALFI COAST</option>
                                        <option className="bg-[var(--ultra-dark)]">KYOTO GARDENS</option>
                                    </select>
                                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-r border-b border-white/20 rotate-45 pointer-events-none group-focus-within:border-[var(--premium-gold)] transition-colors" />
                                </div>
                            </div>

                            <div className="group space-y-4">
                                <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/30 group-focus-within:text-[var(--premium-gold)] transition-colors">Message</label>
                                <textarea rows="3" className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-[var(--premium-gold)] transition-all duration-700 text-sm resize-none placeholder:text-white/10 focus:placeholder:opacity-0" placeholder="YOUR VISION..."></textarea>
                            </div>

                            <div className="pt-10">
                                <motion.button
                                    whileHover={{ scale: 1.01 }}
                                    whileTap={{ scale: 0.99 }}
                                    className="w-full py-7 bg-[var(--premium-gold)] text-[var(--ultra-dark)] text-[11px] uppercase tracking-[0.5em] font-bold hover:bg-[var(--accent-gold)] transition-all duration-700 flex items-center justify-center gap-4 group relative overflow-hidden shadow-[0_20px_40px_rgba(197,160,89,0.15)]"
                                >
                                    <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-700" />
                                    <span className="relative z-10">Submit Inquiry</span>
                                    <ArrowRight size={14} className="group-hover:translate-x-3 transition-transform duration-700 relative z-10" />
                                </motion.button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default EnquiryForm;
