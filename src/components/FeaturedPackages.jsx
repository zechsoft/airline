import React from 'react';
import { motion } from 'framer-motion';
import { Star, ArrowRight } from 'lucide-react';

const FeaturedPackages = () => {
    const packages = [
        {
            name: 'Maldives Honeymoon',
            price: '$1,299 - $2,500',
            duration: '5 Days / 4 Nights',
            rating: '4.9',
            img: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80',
            tag: 'Signature'
        },
        {
            name: 'Europe Grand Tour',
            price: '$3,500 - $5,200',
            duration: '12 Days / 11 Nights',
            rating: '5.0',
            img: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=800&q=80',
            tag: 'Luxury'
        },
        {
            name: 'Kashmir Paradise Trip',
            price: '$800 - $1,200',
            duration: '6 Days / 5 Nights',
            rating: '4.8',
            img: 'https://images.unsplash.com/photo-1566833925208-d748285d6e0b?auto=format&fit=crop&w=800&q=80',
            tag: 'Bespoke'
        },
        {
            name: 'Dubai Luxury Holiday',
            price: '$1,500 - $2,200',
            duration: '5 Days / 4 Nights',
            rating: '4.9',
            img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
            tag: 'Trending'
        },
    ];

    return (
        <section className="bg-[var(--ultra-dark)] py-32">
            <div className="container">
                <div className="flex justify-between items-end mb-20">
                    <div>
                        <span className="text-[var(--premium-gold)] text-[10px] uppercase tracking-[0.4em] font-bold mb-4 block">SIGNATURES</span>
                        <h2 className="text-5xl md:text-6xl font-light">
                            Private <span className="italic">Journeys</span>
                        </h2>
                    </div>
                    <button className="hidden md:flex items-center gap-4 text-[10px] uppercase tracking-[0.3em] font-bold text-white/40 hover:text-[var(--premium-gold)] transition-colors">
                        View All Portfolios <ArrowRight size={14} />
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {packages.map((pkg, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 1 }}
                            className="bg-[var(--midnight)] group cursor-pointer overflow-hidden border border-white/5"
                        >
                            <div className="relative h-80 overflow-hidden">
                                <img
                                    src={pkg.img}
                                    alt={pkg.name}
                                    className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110 opacity-90 group-hover:opacity-100"
                                />
                                <div className="absolute top-6 left-6 px-4 py-1 border border-white/20 bg-[var(--ultra-dark)]/60 backdrop-blur-md text-[8px] uppercase tracking-[0.2em] font-bold">
                                    {pkg.tag}
                                </div>
                            </div>

                            <div className="p-10">
                                <div className="flex justify-between items-center mb-6">
                                    <div className="flex items-center gap-1 text-[var(--premium-gold)]">
                                        <Star size={12} fill="currentColor" />
                                        <span className="text-[10px] font-bold">{pkg.rating}</span>
                                    </div>
                                    <span className="text-[9px] uppercase tracking-widest text-white/50">{pkg.duration}</span>
                                </div>

                                <h3 className="text-2xl font-light mb-4 tracking-tight group-hover:text-[var(--premium-gold)] transition-colors">{pkg.name}</h3>
                                <p className="text-[var(--premium-gold)] font-medium text-sm tracking-widest mb-10">{pkg.price}</p>

                                <button className="w-full py-4 border border-white/20 text-[10px] uppercase tracking-[0.2em] font-bold group-hover:bg-[var(--premium-gold)] group-hover:text-[var(--ultra-dark)] group-hover:border-[var(--premium-gold)] transition-all duration-700">
                                    View Portfolio
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedPackages;
