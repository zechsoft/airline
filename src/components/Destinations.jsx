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
                        transition={{ duration: 1, ease: "circOut" }}
                        className="w-24 h-[1px] bg-[var(--premium-gold)] origin-left mb-16"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {indiaDestinations.map((dest, i) => (
                            <DestCard key={i} dest={dest} index={i} />
                        ))}
                        {internationalDestinations.map((dest, i) => (
                            <DestCard key={i + 3} dest={dest} index={i + 3} />
                        ))}
                    </div>
                </div>
        </section>
    );
};

const DestCard = ({ dest, index }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1, duration: 0.8 }}
        className="group relative h-[550px] overflow-hidden cursor-pointer"
    >
        {/* Main Image */}
        <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-[1.5s] scale-105 group-hover:scale-100"
            style={{ backgroundImage: `url(${dest.img})` }}
        />

        {/* Sophisticated Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--ultra-dark)] via-[var(--ultra-dark)]/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-700" />

        {/* Glass Label */}
        <div className="absolute inset-x-8 bottom-8 p-8 backdrop-blur-md bg-white/[0.03] border border-white/10 flex flex-col items-center text-center translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
            <span className="text-[var(--premium-gold)] text-[9px] uppercase tracking-[0.3em] font-bold mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">Discover</span>
            <h4 className="text-2xl font-serif italic text-white mb-4">{dest.name}</h4>
            <div className="w-12 h-[1px] bg-[var(--premium-gold)] group-hover:w-full transition-all duration-700" />
        </div>
    </motion.div>
);

export default Destinations;
