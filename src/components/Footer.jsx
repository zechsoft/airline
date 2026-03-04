import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Facebook, Youtube, Send, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-[var(--ultra-dark)] pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
            {/* Background Texture/glow */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--premium-gold)]/5 rounded-full blur-[150px] -z-10" />

            <div className="container">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
                    {/* Logo & About */}
                    <div className="space-y-12">
                        <div className="text-3xl font-light tracking-[0.4em] text-white">
                            D<span className="text-[var(--premium-gold)]">CRUISE</span>
                        </div>
                        <p className="text-[var(--text-dim)] text-[10px] leading-loose tracking-[0.2em] uppercase opacity-60 max-w-xs">
                            Architects of extraordinary journeys. For over two decades, we have curated the world's most exclusive travel experiences.
                        </p>
                        <div className="flex gap-4">
                            {[Instagram, Facebook, Youtube].map((Icon, i) => (
                                <motion.a
                                    key={i}
                                    href="#"
                                    whileHover={{ y: -3, color: 'var(--premium-gold)' }}
                                    className="w-10 h-10 flex items-center justify-center border border-white/10 rounded-full hover:border-[var(--premium-gold)] transition-colors duration-300 opacity-60 hover:opacity-100"
                                >
                                    <Icon size={16} strokeWidth={1} />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-[9px] uppercase tracking-[0.4em] font-bold mb-12 text-[var(--premium-gold)]">Essence</h4>
                        <ul className="space-y-6 text-[10px] tracking-[0.2em] uppercase text-white/40">
                            <li><a href="#" className="hover:text-white transition-colors duration-500">Portfolios</a></li>
                            <li><a href="#" className="hover:text-white transition-colors duration-500">Adventures</a></li>
                            <li><a href="#" className="hover:text-white transition-colors duration-500">Society Trips</a></li>
                            <li><a href="#" className="hover:text-white transition-colors duration-500">The Vault</a></li>
                            <li><a href="#" className="hover:text-white transition-colors duration-500">Philosophy</a></li>
                        </ul>
                    </div>

                    {/* Destinations */}
                    <div>
                        <h4 className="text-[9px] uppercase tracking-[0.4em] font-bold mb-12 text-[var(--premium-gold)]">Enclaves</h4>
                        <ul className="space-y-6 text-[10px] tracking-[0.2em] uppercase text-white/40">
                            <li><a href="#" className="hover:text-white transition-colors duration-500">Maldives</a></li>
                            <li><a href="#" className="hover:text-white transition-colors duration-500">St. Moritz</a></li>
                            <li><a href="#" className="hover:text-white transition-colors duration-500">Kyoto</a></li>
                            <li><a href="#" className="hover:text-white transition-colors duration-500">Amalfi Coast</a></li>
                            <li><a href="#" className="hover:text-white transition-colors duration-500">Bora Bora</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-[9px] uppercase tracking-[0.6em] font-bold mb-12 text-[var(--premium-gold)]">The Reach</h4>
                        <ul className="space-y-8 text-[10px] tracking-[0.2em] uppercase text-white/30 font-light">
                            <li className="flex gap-6 items-start">
                                <MapPin size={14} className="text-[var(--premium-gold)]/40 shrink-0 mt-0.5" strokeWidth={1} />
                                <span className="leading-relaxed">123 Luxury Avenue <br />Suite 900, CH 600001</span>
                            </li>
                            <li className="flex gap-6 items-center">
                                <Phone size={14} className="text-[var(--premium-gold)]/40 shrink-0" strokeWidth={1} />
                                <span>+91 9600 xxx xxx</span>
                            </li>
                            <li className="flex gap-6 items-center">
                                <Mail size={14} className="text-[var(--premium-gold)]/40 shrink-0" strokeWidth={1} />
                                <span className="lowercase tracking-widest">concierge@dcruise.luxury</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Footer Bottom */}
                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
                    <p className="text-[9px] uppercase tracking-[0.4em] text-white/20 font-light">
                        © 2026 DCRUISE HAUTE VOYAGE. ALL RIGHTS RESERVED.
                    </p>
                    <div className="flex gap-12 text-[9px] uppercase tracking-[0.3em] text-white/20 font-light">
                        <a href="#" className="hover:text-[var(--premium-gold)] transition-colors">Privacy</a>
                        <a href="#" className="hover:text-[var(--premium-gold)] transition-colors">Terms</a>
                        <a href="#" className="hover:text-[var(--premium-gold)] transition-colors">Sitemap</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
