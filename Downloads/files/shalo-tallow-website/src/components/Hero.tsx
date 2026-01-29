import { ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="/hero.png"
          alt="Shalo Tallow Natural Skincare"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-[#F5F1ED]/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="opacity-0 animate-fadeInUp">
          <span className="inline-block text-white/90 text-sm tracking-[0.3em] uppercase mb-4 font-light">
            Handcrafted Natural Skincare
          </span>
        </div>
        
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif text-white mb-6 opacity-0 animate-fadeInUp delay-200 leading-tight">
          Pure. Simple.
          <br />
          <span className="text-[#D4C4B0]">Beautiful.</span>
        </h1>
        
        <p className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto mb-10 opacity-0 animate-fadeInUp delay-400 font-light leading-relaxed">
          Nourish your skin with the ancient wisdom of grass-fed tallow.
          Handcrafted with care, rooted in tradition.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center opacity-0 animate-fadeInUp delay-600">
          <button className="bg-white text-[#5A4A3A] px-8 py-4 rounded-full hover:bg-[#D4C4B0] transition-all shadow-xl hover:shadow-2xl hover:scale-105 font-medium">
            Shop Our Collection
          </button>
          <button className="border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-[#5A4A3A] transition-all font-medium">
            Learn Our Story
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white opacity-0 animate-fadeIn delay-[800ms] hover:scale-110 transition-transform"
      >
        <div className="flex flex-col items-center">
          <span className="text-sm tracking-wider mb-2 font-light">Scroll</span>
          <ArrowDown className="w-6 h-6 animate-bounce" />
        </div>
      </a>
    </section>
  );
}
