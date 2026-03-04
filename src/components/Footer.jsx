import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Facebook, Youtube, Send, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-[var(--ultra-dark)] pt-32 pb-12 border-t border-white/5 relative overflow-hidden">
            {/* Background Texture/glow */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--premium-gold)]/5 rounded-full blur-[150px] -z-10" />
            <div className="absolute -bottom-20 -left-20 text-[20vw] font-bold text-white/[0.02] select-none pointer-events-none tracking-tighter uppercase leading-none">
                DCRUISE
            </div>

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
                                    whileHover={{ y: -5, opacity: 1, scale: 1.1 }}
                                    className="w-11 h-11 flex items-center justify-center border border-white/5 rounded-full hover:border-[var(--premium-gold)]/30 hover:bg-[var(--premium-gold)]/[0.02] transition-all duration-700 opacity-30 text-white"
                                >
                                    <Icon size={15} strokeWidth={1} />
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
                        <h4 className="text-[9px] uppercase tracking-[0.4em] font-bold mb-12 text-[var(--premium-gold)]">Reach</h4>
                        <ul className="space-y-10 text-[10px] tracking-[0.2em] uppercase text-white/30">
                            <li className="flex gap-5 group cursor-pointer">
                                <div className="w-10 h-10 flex items-center justify-center border border-white/5 rounded-full group-hover:border-[var(--premium-gold)]/30 transition-colors duration-700">
                                    <MapPin size={14} className="text-[var(--premium-gold)] opacity-50 group-hover:opacity-100 transition-opacity" strokeWidth={1} />
                                </div>
                                <span className="leading-relaxed pt-2 group-hover:text-white transition-colors duration-700">123 Luxury Avenue <br />Chennai, IN 600001</span>
                            </li>
                            <li className="flex gap-5 group cursor-pointer items-center">
                                <div className="w-10 h-10 flex items-center justify-center border border-white/5 rounded-full group-hover:border-[var(--premium-gold)]/30 transition-colors duration-700">
                                    <Phone size={14} className="text-[var(--premium-gold)] opacity-50 group-hover:opacity-100 transition-opacity" strokeWidth={1} />
                                </div>
                                <span className="tracking-[0.2em] group-hover:text-white transition-colors duration-700">+91 9600 xxx xxx</span>
                            </li>
                            <li className="flex gap-5 group cursor-pointer items-center">
                                <div className="w-10 h-10 flex items-center justify-center border border-white/5 rounded-full group-hover:border-[var(--premium-gold)]/30 transition-colors duration-700">
                                    <Mail size={14} className="text-[var(--premium-gold)] opacity-50 group-hover:opacity-100 transition-opacity" strokeWidth={1} />
                                </div>
                                <span className="tracking-[0.15em] lowercase group-hover:text-white transition-colors duration-700">concierge@dcruise.luxury</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
                    <p className="text-[8px] uppercase tracking-[0.4em] text-white/20">© 2026 Dcruise Haute Voyage. All Rights Reserved.</p>
                    <div className="flex gap-12 text-[8px] uppercase tracking-[0.4em] text-white/20">
                        <a href="#" className="hover:text-white transition-colors duration-500">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors duration-500">Terms of Use</a>
                        <a href="#" className="hover:text-white transition-colors duration-500">Legal</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
