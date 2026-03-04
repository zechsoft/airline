import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

const Hero = () => {
    const heroImage = "/assets/hero_bg.png";

    return (
        <section className="relative h-screen min-h-[800px] flex items-center overflow-hidden p-0">
            {/* Cinematic Background */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center"
                style={{
                    backgroundImage: `linear-gradient(to right, rgba(5, 11, 20, 0.9) 0%, rgba(5, 11, 20, 0.4) 50%, rgba(5, 11, 20, 0.9) 100%), url(${heroImage})`,
                    backgroundAttachment: 'fixed'
                }}
            />

            {/* Animated Overlay Gradients */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--ultra-dark)] z-1" />

            {/* Ambient Glows */}
            <div className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-[var(--premium-gold)]/10 rounded-full blur-[180px] -z-1" />

            <div className="container relative z-10">
                <div className="max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <motion.span
                            initial={{ opacity: 0, letterSpacing: '0.2em' }}
                            animate={{ opacity: 1, letterSpacing: '0.4em' }}
                            transition={{ delay: 0.2, duration: 1 }}
                            className="inline-block text-[var(--premium-gold)] text-[10px] uppercase font-bold mb-8"
                        >
                            ESTABLISHED MMII • HAUTE VOYAGE
                        </motion.span>

                        <h1 className="text-6xl md:text-8xl lg:text-[110px] leading-[0.9] mb-10 font-normal">
                            Explore the <br />
                            <span className="gold-gradient italic font-light">Unseen World</span>
                        </h1>

                        <p className="text-lg md:text-xl text-[var(--text-dim)] mb-12 max-w-xl font-light leading-relaxed tracking-wide">
                            Curating extraordinary experiences across all seven continents. 21 years of undisputed luxury travel expertise.
                        </p>

                        <div className="flex flex-wrap items-center gap-8">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.98 }}
                                className="px-10 py-5 bg-[var(--premium-gold)] text-[var(--ultra-dark)] font-bold uppercase text-xs tracking-[0.2em] transform transition-all duration-500 shadow-[0_20px_50px_rgba(197,160,89,0.2)]"
                            >
                                Begin Your Journey
                            </motion.button>

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                className="flex items-center gap-4 text-white group"
                            >
                                <div className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center group-hover:border-[var(--premium-gold)] transition-colors duration-500">
                                    <Play size={16} fill="white" className="ml-1" />
                                </div>
                                <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Watch Film</span>
                            </motion.button>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Bottom Info Bar - Floating */}
            <div className="absolute bottom-12 left-0 w-full z-20 hidden lg:block">
                <div className="container flex justify-between items-end">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1 }}
                        className="flex gap-16"
                    >
                        <div className="space-y-2">
                            <p className="text-[9px] uppercase tracking-[0.3em] text-white/40">Next Departure</p>
                            <p className="text-sm tracking-widest uppercase">Maldives Luxury • May 12</p>
                        </div>
                        <div className="space-y-2">
                            <p className="text-[9px] uppercase tracking-[0.3em] text-white/40">Current Status</p>
                            <p className="text-sm tracking-widest uppercase text-[var(--premium-gold)]">Booking Open</p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.2, duration: 1 }}
                        className="flex flex-col items-center gap-4"
                    >
                        <span className="text-[9px] uppercase tracking-[0.4em] font-bold text-white/30 [writing-mode:vertical-lr]">Scroll</span>
                        <div className="w-[1px] h-16 bg-gradient-to-b from-[var(--premium-gold)] to-transparent" />
                    </motion.div>
                </div>
            </div>

            {/* Cinematic Frame Edges */}
            <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-[var(--ultra-dark)] to-transparent opacity-60" />
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[var(--ultra-dark)] to-transparent opacity-80" />
        </section>
    );
};

export default Hero;

