import React from 'react';
import { motion } from 'framer-motion';

const Destinations = () => {
    const indiaDestinations = [
        { name: 'Goa', img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80', type: 'India' },
        { name: 'Kerala', img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80', type: 'India' },
        { name: 'Kashmir', img: 'https://images.unsplash.com/photo-1598325143398-333671190bc1?auto=format&fit=crop&w=800&q=80', type: 'India' },
        { name: 'Andaman', img: 'https://images.unsplash.com/photo-1589136142558-1830f27273d7?auto=format&fit=crop&w=800&q=80', type: 'India' },
    ];

    const internationalDestinations = [
        { name: 'Maldives', img: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80', type: 'International' },
        { name: 'Bali', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80', type: 'International' },
        { name: 'Switzerland', img: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80', type: 'International' },
        { name: 'Dubai', img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80', type: 'International' },
    ];

    return (
        <section className="bg-[var(--ultra-dark)] pt-32 pb-40">
            <div className="container">
                <div className="max-w-4xl mb-24">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-[var(--premium-gold)] text-[10px] uppercase tracking-[0.4em] font-bold mb-6 block"
                    >
                        THE COLLECTION
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                        className="text-5xl md:text-7xl leading-tight mb-8"
                    >
                        Iconic <span className="italic font-light">Destinations</span> <br />
                        Curated for the Few.
                    </motion.h2>
                    <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        transition={{ duration: 1.5 }}
                        className="w-40 h-[1px] bg-[var(--premium-gold)] origin-left"
                    />
                </div>

                <div className="space-y-40">
                    {/* India */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {indiaDestinations.map((dest, i) => (
                            <DestCard
                                key={i}
                                dest={dest}
                                index={i}
                                className={i % 4 === 1 || i % 4 === 2 ? "lg:mt-20" : ""}
                            />
                        ))}
                    </div>

                    <div className="mt-40">
                        <div className="flex justify-between items-end mb-16">
                            <h3 className="text-[11px] uppercase tracking-[0.6em] text-white/30 font-bold">Global Enclaves</h3>
                            <button className="text-[var(--premium-gold)] text-[10px] uppercase tracking-[0.4em] font-bold border-b border-[var(--premium-gold)]/30 hover:border-[var(--premium-gold)] pb-2 transition-all duration-500">View Global Map</button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {internationalDestinations.map((dest, i) => (
                                <DestCard
                                    key={i}
                                    dest={dest}
                                    index={i}
                                    className={i % 4 === 1 || i % 4 === 2 ? "lg:-mt-20" : ""}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const DestCard = ({ dest, index, className = "" }) => (
    <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className={`group relative h-[600px] overflow-hidden cursor-pointer bg-[var(--midnight)] ${className}`}
    >
        <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-[2.5s] scale-110 group-hover:scale-105 opacity-70 group-hover:opacity-100"
            style={{ backgroundImage: `url(${dest.img})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--ultra-dark)] via-[var(--ultra-dark)]/20 to-transparent opacity-90 group-hover:opacity-40 transition-opacity duration-1000" />

        <div className="absolute inset-0 p-12 flex flex-col justify-end">
            <div className="overflow-hidden mb-4">
                <span className="text-[var(--premium-gold)] text-[10px] uppercase tracking-[0.5em] font-bold block transform translate-y-full group-hover:translate-y-0 transition-transform duration-700">Explore Enclave</span>
            </div>
            <h4 className="text-4xl font-light mb-8 tracking-tight group-hover:text-[var(--premium-gold)] transition-colors duration-700">{dest.name}</h4>
            <div className="w-12 h-[1px] bg-white/20 group-hover:w-full transition-all duration-1000 origin-left" />

            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
                <div className="w-24 h-24 rounded-full border border-[var(--premium-gold)]/30 flex items-center justify-center scale-50 group-hover:scale-100 transition-transform duration-1000">
                    <span className="text-[8px] uppercase tracking-widest text-[var(--premium-gold)] font-bold">Discover</span>
                </div>
            </div>
        </div>
    </motion.div>
);

export default Destinations;
