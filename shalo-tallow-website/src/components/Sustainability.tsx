import { Sprout, Recycle, Award } from 'lucide-react';

export default function Sustainability() {
  return (
    <section id="sustainability" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[#8B6F47] text-sm tracking-[0.3em] uppercase font-medium mb-4 block">
            Our Commitment
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-[#5A4A3A] mb-6">
            Earth-First Practices
          </h2>
          <p className="text-lg text-[#5A4A3A]/80 max-w-3xl mx-auto leading-relaxed">
            We believe beautiful skin shouldn&apos;t come at the earth&apos;s expense. 
            Every choice we make honors both people and planet.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="text-center p-8">
            <div className="w-20 h-20 bg-[#6B8E6B]/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Sprout className="w-10 h-10 text-[#6B8E6B]" />
            </div>
            <h3 className="text-2xl font-serif text-[#5A4A3A] mb-4">
              Regenerative Sourcing
            </h3>
            <p className="text-[#5A4A3A]/70 leading-relaxed">
              Our tallow comes from regenerative farms that restore soil health 
              and promote biodiversity.
            </p>
          </div>

          <div className="text-center p-8">
            <div className="w-20 h-20 bg-[#8B6F47]/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Recycle className="w-10 h-10 text-[#8B6F47]" />
            </div>
            <h3 className="text-2xl font-serif text-[#5A4A3A] mb-4">
              Zero Waste Philosophy
            </h3>
            <p className="text-[#5A4A3A]/70 leading-relaxed">
              Recyclable glass jars, compostable labels, and plastic-free packaging. 
              Nothing goes to landfill.
            </p>
          </div>

          <div className="text-center p-8">
            <div className="w-20 h-20 bg-[#D4C4B0]/30 rounded-full flex items-center justify-center mx-auto mb-6">
              <Award className="w-10 h-10 text-[#8B6F47]" />
            </div>
            <h3 className="text-2xl font-serif text-[#5A4A3A] mb-4">
              Ethical Standards
            </h3>
            <p className="text-[#5A4A3A]/70 leading-relaxed">
              Cruelty-free, fair trade ingredients. We support farmers who treat 
              animals and land with respect.
            </p>
          </div>
        </div>

        {/* Full Width Image Section */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl">
          <img
            src="/farm.png"
            alt="Sustainable farm"
            className="w-full h-[500px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-12 text-white">
            <h3 className="text-3xl sm:text-4xl font-serif mb-4">
              Partnering with Regenerative Farms
            </h3>
            <p className="text-lg max-w-3xl leading-relaxed mb-6">
              We work directly with family farms committed to holistic land management. 
              Their cattle graze on diverse pastures, helping to sequester carbon and 
              rebuild topsoil—all while producing the most nutrient-dense tallow possible.
            </p>
            <button className="text-white border-2 border-white px-8 py-3 rounded-full hover:bg-white hover:text-[#5A4A3A] transition-all font-medium">
              Meet Our Farmers
            </button>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
          <div className="text-center">
            <div className="text-4xl sm:text-5xl font-serif text-[#8B6F47] mb-2">
              100%
            </div>
            <p className="text-[#5A4A3A]/70 font-medium">Grass-Fed</p>
          </div>
          <div className="text-center">
            <div className="text-4xl sm:text-5xl font-serif text-[#8B6F47] mb-2">
              0
            </div>
            <p className="text-[#5A4A3A]/70 font-medium">Plastic Waste</p>
          </div>
          <div className="text-center">
            <div className="text-4xl sm:text-5xl font-serif text-[#8B6F47] mb-2">
              5
            </div>
            <p className="text-[#5A4A3A]/70 font-medium">Family Farms</p>
          </div>
          <div className="text-center">
            <div className="text-4xl sm:text-5xl font-serif text-[#8B6F47] mb-2">
              ∞
            </div>
            <p className="text-[#5A4A3A]/70 font-medium">Care & Love</p>
          </div>
        </div>
      </div>
    </section>
  );
}
