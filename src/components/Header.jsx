import React, { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#' },
        { name: 'Company', href: '#' },
        { name: 'Group Tours', href: '#' },
        { name: 'Packages', href: '#' },
        { name: 'India', href: '#' },
        { name: 'Honeymoon', href: '#' },
        { name: 'Contact', href: '#' },
    ];

    return (
        <header
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${isScrolled ? 'py-4 glass-panel shadow-2xl' : 'py-8 bg-transparent'
                }`}
        >
            <div className="container flex items-center justify-between">
                {/* Logo */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-4xl font-medium tracking-[0.15em] text-white cursor-pointer"
                >
                    D<span className="text-[var(--premium-gold)]">CRUISE</span>
                </motion.div>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex items-center space-x-12">
                    {navLinks.map((link, index) => (
                        <motion.a
                            key={link.name}
                            href={link.href}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="text-[11px] uppercase tracking-[0.2em] font-medium text-white/70 hover:text-[var(--premium-gold)] transition-colors relative group"
                        >
                            {link.name}
                            <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-[var(--premium-gold)] transition-all duration-300 group-hover:w-full"></span>
                        </motion.a>
                    ))}
                </nav>

                {/* Right Side CTA */}
                <div className="hidden lg:flex items-center space-x-10">
                    <div className="flex items-center space-x-3 group cursor-pointer">
                        <div className="w-10 h-10 flex items-center justify-center border border-white/10 rounded-full group-hover:border-[var(--premium-gold)] transition-colors">
                            <Phone size={16} className="text-[var(--premium-gold)]" />
                        </div>
                        <div className="text-[10px] uppercase tracking-widest text-white/50">
                            <p className="group-hover:text-white transition-colors">+91 9600213</p>
                        </div>
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="px-8 py-3 border border-[var(--premium-gold)] text-[var(--premium-gold)] uppercase text-[10px] tracking-[0.2em] font-bold hover:bg-[var(--premium-gold)] hover:text-[var(--ultra-dark)] transition-all duration-500"
                    >
                        Inquire Now
                    </motion.button>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="lg:hidden text-white p-2"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        className="fixed inset-0 z-40 bg-[var(--ultra-dark)] flex flex-col items-center justify-center space-y-8"
                    >
                        <button
                            className="absolute top-8 right-8 text-white"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            <X size={32} />
                        </button>
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-2xl uppercase tracking-[0.3em] font-light text-white hover:text-[var(--premium-gold)] transition-colors"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {link.name}
                            </a>
                        ))}
                        <div className="pt-10 flex flex-col items-center space-y-4">
                            <p className="text-[var(--premium-gold)] tracking-[0.2em]">+91 9600213</p>
                            <button className="px-10 py-4 border border-[var(--premium-gold)] text-[var(--premium-gold)] uppercase text-xs tracking-widest font-bold">
                                Inquire Now
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Header;
