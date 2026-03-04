import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const Testimonials = () => {
    const reviews = [
        {
            name: 'Aditi Sharma',
            role: 'Family Vacation',
            text: 'Our trip to Switzerland was a dream come true. Dcruise handled everything with such professionalism. The hotels were top-notch!',
            rating: 5,
            img: 'https://i.pravatar.cc/150?u=aditi'
        },
        {
            name: 'Rahul Malhotra',
            role: 'Honeymoon Package',
            text: 'The Maldives honeymoon package was perfectly curated. From the private villa to the candlelight dinners, it was sheer luxury.',
            rating: 5,
            img: 'https://i.pravatar.cc/150?u=rahul'
        },
        {
            name: 'Sneha Patel',
            role: 'Group Tour',
            text: 'Joining the Europe group tour was the best decision. Met amazing people and saw the best sights without any stress.',
            rating: 4.8,
            img: 'https://i.pravatar.cc/150?u=sneha'
        }
    ];

    return (
        <section className="bg-[var(--ultra-dark)] py-32 border-t border-white/5">
            <div className="container">
                <div className="mb-20">
                    <span className="text-[var(--premium-gold)] text-[10px] uppercase tracking-[0.4em] font-bold mb-4 block">VOICES</span>
                    <h2 className="text-5xl md:text-6xl font-light">
                        The <span className="italic">Society</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {reviews.map((rev, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                            className="relative group p-14 border border-white/5 bg-gradient-to-br from-[var(--midnight)] to-[var(--ultra-dark)] hover:border-[var(--premium-gold)]/30 transition-all duration-1000 overflow-hidden shadow-2xl"
                        >
                            {/* Decorative Elements */}
                            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--premium-gold)]/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-1000" />
                            <div className="absolute -right-10 -top-10 w-32 h-32 bg-[var(--premium-gold)]/5 rounded-full blur-3xl group-hover:bg-[var(--premium-gold)]/20 transition-all duration-1000" />

                            <Quote size={24} className="text-[var(--premium-gold)] opacity-30 mb-12 transform -translate-x-2 group-hover:translate-x-0 transition-transform duration-700" strokeWidth={1} />

                            <p className="text-[var(--text-dim)] text-[13px] italic leading-[1.8] mb-14 tracking-[0.08em] font-light uppercase group-hover:text-white transition-colors duration-700">
                                "{rev.text}"
                            </p>

                            <div className="flex items-center gap-6 mt-auto">
                                <div className="relative w-14 h-14 overflow-hidden rounded-sm border border-white/10 group-hover:border-[var(--premium-gold)]/40 transition-colors duration-1000">
                                    <img
                                        src={rev.img}
                                        alt={rev.name}
                                        className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-[1.5s]"
                                    />
                                </div>
                                <div className="space-y-1.5 pt-1">
                                    <h4 className="text-[11px] uppercase tracking-[0.3em] font-bold text-white group-hover:text-[var(--premium-gold)] transition-colors duration-700">{rev.name}</h4>
                                    <p className="text-[9px] text-[var(--premium-gold)]/50 uppercase tracking-[0.25em] font-medium">{rev.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
