import React from 'react';
import { motion } from 'framer-motion';
import { Users, PhoneCall, Globe, Plane, Award } from 'lucide-react';

const Stats = () => {
    const stats = [
        { icon: <Users size={32} />, value: '25K+', label: 'Happy Travelers' },
        { icon: <PhoneCall size={32} />, value: '24x7', label: 'Trip Support' },
        { icon: <Globe size={32} />, value: '7', label: 'Continents Covered' },
        { icon: <Plane size={32} />, value: '100%', label: 'Guaranteed Departures' },
        { icon: <Award size={32} />, value: '21+', label: 'Years Experience' },
    ];

    return (
        <section className="py-32 bg-[var(--midnight)] border-y border-white/5 relative overflow-hidden">
            <div className="container">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-16 lg:gap-8">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.8 }}
                            className="flex flex-col items-center text-center group"
                        >
                            <div className="text-[var(--premium-gold)] mb-6 opacity-60 group-hover:opacity-100 transition-opacity duration-700">
                                {React.cloneElement(stat.icon, { strokeWidth: 1, size: 40 })}
                            </div>
                            <h3 className="text-5xl font-light mb-3 tracking-tighter">
                                {stat.value}
                            </h3>
                            <p className="text-[9px] uppercase tracking-[0.3em] text-[var(--text-dim)] font-bold">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;
