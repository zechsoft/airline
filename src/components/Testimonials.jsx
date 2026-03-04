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

                <div className="space-y-40">
                    {reviews.map((rev, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                            className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-20 items-center justify-between`}
                        >
                            {/* Quote Text */}
                            <div className={`lg:w-7/12 ${i % 2 === 0 ? 'text-left' : 'text-right'}`}>
                                <Quote size={32} className={`text-[var(--premium-gold)] opacity-20 mb-12 ${i % 2 === 0 ? '' : 'ml-auto'}`} strokeWidth={1} />
                                <p className="text-4xl md:text-5xl lg:text-6xl font-serif italic text-white leading-tight tracking-tight">
                                    "{rev.text}"
                                </p>
                            </div>

                            {/* Author Branding */}
                            <div className={`lg:w-3/12 flex flex-col items-center ${i % 2 === 0 ? 'lg:items-start' : 'lg:items-end'} space-y-8`}>
                                <div className="relative">
                                    <div className="w-20 h-20 rounded-full border border-[var(--premium-gold)]/20 p-1">
                                        <img
                                            src={rev.img}
                                            alt={rev.name}
                                            className="w-full h-full object-cover rounded-full grayscale opacity-60"
                                        />
                                    </div>
                                    <div className="absolute -right-2 -bottom-2 w-8 h-8 bg-[var(--premium-gold)] rounded-full flex items-center justify-center text-[var(--ultra-dark)]">
                                        <Quote size={12} fill="currentColor" />
                                    </div>
                                </div>
                                <div className={`text-center ${i % 2 === 0 ? 'lg:text-left' : 'lg:text-right'} space-y-2`}>
                                    <h4 className="text-[11px] uppercase tracking-[0.5em] font-bold text-white">{rev.name}</h4>
                                    <p className="text-[9px] text-[var(--premium-gold)] uppercase tracking-[0.4em] font-medium">{rev.role}</p>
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
