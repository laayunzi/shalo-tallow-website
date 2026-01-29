import { Leaf, Heart, Sparkles } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#F5F1ED] relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#8B6F47]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#6B8E6B]/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-[#8B6F47] text-sm tracking-[0.3em] uppercase font-medium mb-4 block">
            Our Philosophy
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-[#5A4A3A] mb-6">
            Nature's Ancient Wisdom
          </h2>
          <p className="text-lg text-[#5A4A3A]/80 max-w-3xl mx-auto leading-relaxed">
            For thousands of years, tallow has been treasured for its remarkable ability to 
            nourish and protect skin. We honor this timeless tradition by crafting small-batch 
            skincare from 100% grass-fed tallow, thoughtfully infused with botanical ingredients.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          <div className="bg-white/60 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
            <div className="w-14 h-14 bg-[#6B8E6B]/10 rounded-full flex items-center justify-center mb-6">
              <Leaf className="w-7 h-7 text-[#6B8E6B]" />
            </div>
            <h3 className="text-2xl font-serif text-[#5A4A3A] mb-4">100% Natural</h3>
            <p className="text-[#5A4A3A]/70 leading-relaxed">
              Only the finest grass-fed tallow and organic botanical ingredients. 
              Nothing artificial, nothing unnecessary.
            </p>
          </div>

          <div className="bg-white/60 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
            <div className="w-14 h-14 bg-[#8B6F47]/10 rounded-full flex items-center justify-center mb-6">
              <Heart className="w-7 h-7 text-[#8B6F47]" />
            </div>
            <h3 className="text-2xl font-serif text-[#5A4A3A] mb-4">Handcrafted</h3>
            <p className="text-[#5A4A3A]/70 leading-relaxed">
              Every jar is made by hand in small batches, ensuring the highest quality 
              and attention to detail.
            </p>
          </div>

          <div className="bg-white/60 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
            <div className="w-14 h-14 bg-[#D4C4B0]/30 rounded-full flex items-center justify-center mb-6">
              <Sparkles className="w-7 h-7 text-[#8B6F47]" />
            </div>
            <h3 className="text-2xl font-serif text-[#5A4A3A] mb-4">Bio-Compatible</h3>
            <p className="text-[#5A4A3A]/70 leading-relaxed">
              Tallow&apos;s fatty acid profile closely mimics your skin&apos;s natural oils, 
              absorbing deeply for lasting nourishment.
            </p>
          </div>
        </div>

        {/* Image Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img
              src="/farm.png"
              alt="Sustainable farming"
              className="rounded-2xl shadow-2xl w-full"
            />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#6B8E6B] rounded-full opacity-20 blur-2xl" />
          </div>
          
          <div>
            <h3 className="text-3xl sm:text-4xl font-serif text-[#5A4A3A] mb-6">
              From Pasture to Jar
            </h3>
            <p className="text-[#5A4A3A]/80 mb-6 leading-relaxed">
              Our journey begins on regenerative farms where cattle graze freely on lush pastures. 
              This ethical, sustainable approach produces the highest quality tallow—rich in vitamins 
              A, D, E, and K.
            </p>
            <p className="text-[#5A4A3A]/80 mb-8 leading-relaxed">
              We carefully render and purify each batch, then blend it with thoughtfully selected 
              botanicals. The result? Skincare that&apos;s as kind to the earth as it is to your skin.
            </p>
            <button className="text-[#8B6F47] font-medium hover:text-[#6D573A] transition-colors flex items-center group">
              Learn More About Our Process
              <svg
                className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
