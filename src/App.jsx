import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Destinations from './components/Destinations';
import Categories from './components/Categories';
import FeaturedPackages from './components/FeaturedPackages';
import EnquiryForm from './components/EnquiryForm';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative">
      {/* Custom Cursor */}
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 rounded-full border border-[var(--premium-gold)] pointer-events-none z-[9999] hidden lg:block"
        animate={{ x: mousePos.x - 20, y: mousePos.y - 20 }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      />
      <motion.div
        className="fixed top-0 left-0 w-1 h-1 rounded-full bg-[var(--premium-gold)] pointer-events-none z-[9999] hidden lg:block"
        animate={{ x: mousePos.x - 2, y: mousePos.y - 2 }}
      />

      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-[var(--premium-gold)] origin-left z-[100]"
        style={{ scaleX }}
      />

      <Header />

      <main className="overflow-x-hidden">
        <Hero />
        <Stats />
        <Destinations />
        <Categories />
        <FeaturedPackages />
        <EnquiryForm />
        <Testimonials />
      </main>

      <Footer />
    </div>
  );
}

export default App;
