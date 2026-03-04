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

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {reviews.map((rev, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.8 }}
                            className="p-8 border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-500"
                        >
                            <Quote size={18} className="text-[var(--premium-gold)] opacity-50 mb-8" />

                            <p className="text-[var(--text-dim)] text-[11px] italic leading-loose mb-10 tracking-widest uppercase font-light">
                                "{rev.text}"
                            </p>

                            <div className="flex items-center gap-4 mt-auto">
                                <div className="w-10 h-10 overflow-hidden rounded-full border border-white/10">
                                    <img
                                        src={rev.img}
                                        alt={rev.name}
                                        className="w-full h-full object-cover grayscale opacity-80"
                                    />
                                </div>
                                <div className="space-y-0.5">
                                    <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-white">{rev.name}</h4>
                                    <p className="text-[8px] text-[var(--premium-gold)] uppercase tracking-widest">{rev.role}</p>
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
