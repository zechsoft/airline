import React from 'react';
import { motion } from 'framer-motion';

const Categories = () => {
    const categories = [
        { name: 'Honeymoon Packages', img: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=800&q=80', span: 'col-span-2' },
        { name: 'Group Tours', img: 'https://images.unsplash.com/photo-1539635278303-d4002c07dee3?auto=format&fit=crop&w=800&q=80', span: 'col-span-1' },
        { name: 'Educational Tours', img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80', span: 'col-span-1' },
        { name: 'International Trips', img: 'https://images.unsplash.com/photo-1436491865332-7a61a109c0f3?auto=format&fit=crop&w=800&q=80', span: 'col-span-2' },
        { name: 'Spiritual Journeys', img: 'https://images.unsplash.com/photo-1545627253-83d3b7654a9c?auto=format&fit=crop&w=800&q=80', span: 'col-span-1' },
        { name: 'Cruise Holidays', img: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=800&q=80', span: 'col-span-1' },
    ];

    return (
        <section className="bg-[var(--midnight)] py-32">
            <div className="container">
                <div className="mb-20">
                    <span className="text-[var(--premium-gold)] text-[10px] uppercase tracking-[0.4em] font-bold mb-4 block">SEGMENTS</span>
                    <h2 className="text-5xl md:text-6xl font-light">
                        Luxury <span className="italic">Experiences</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {categories.map((cat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 1 }}
                            className={`${cat.span} relative h-[400px] overflow-hidden group cursor-pointer`}
                        >
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-[2s] group-hover:scale-105"
                                style={{ backgroundImage: `url(${cat.img})` }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[var(--ultra-dark)] via-[var(--ultra-dark)]/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-1000" />

                            <div className="absolute inset-0 flex flex-col justify-end p-10">
                                <h4 className="text-xl md:text-2xl font-light uppercase tracking-[0.2em] transform translate-y-2 group-hover:translate-y-0 transition-transform duration-700">{cat.name}</h4>
                                <div className="w-0 h-[1px] bg-[var(--premium-gold)] group-hover:w-full transition-all duration-1000 mt-4" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Categories;
