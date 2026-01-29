import { useState, useEffect } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import Benefits from './components/Benefits';
import Sustainability from './components/Sustainability';
import Footer from './components/Footer';
import Navigation from './components/Navigation';

export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F1ED]">
      <Navigation scrolled={scrolled} />
      <Hero />
      <About />
      <Products />
      <Benefits />
      <Sustainability />
      <Footer />
    </div>
  );
}
