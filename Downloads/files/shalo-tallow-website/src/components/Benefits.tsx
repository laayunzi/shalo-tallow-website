import { Droplet, Shield, Sun, Moon } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    {
      icon: Droplet,
      title: 'Deep Hydration',
      description:
        'Tallow penetrates deeply to moisturize without clogging pores, leaving skin soft and supple.',
    },
    {
      icon: Shield,
      title: 'Skin Barrier Support',
      description:
        'Rich in vitamins A, D, E, and K, tallow strengthens your skin\'s natural protective barrier.',
    },
    {
      icon: Sun,
      title: 'Anti-Aging Properties',
      description:
        'Packed with antioxidants and nutrients that help reduce fine lines and promote youthful skin.',
    },
    {
      icon: Moon,
      title: 'Gentle & Non-Irritating',
      description:
        'Perfect for sensitive skin, eczema, and rosacea. Bio-compatible with human skin cells.',
    },
  ];

  return (
    <section id="benefits" className="py-24 bg-[#F5F1ED] relative overflow-hidden">
      {/* Background Application Image */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-full opacity-20">
        <img
          src="/application.png"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/application.png"
                alt="Application of tallow balm"
                className="w-full h-auto"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-[#8B6F47]/10 rounded-full blur-3xl" />
            <div className="absolute -top-8 -right-8 w-64 h-64 bg-[#6B8E6B]/10 rounded-full blur-3xl" />
          </div>

          {/* Right Column - Benefits */}
          <div className="order-1 lg:order-2">
            <span className="text-[#8B6F47] text-sm tracking-[0.3em] uppercase font-medium mb-4 block">
              Why Tallow?
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif text-[#5A4A3A] mb-6">
              Skin-Loving Benefits
            </h2>
            <p className="text-lg text-[#5A4A3A]/80 mb-12 leading-relaxed">
              Tallow isn&apos;t just another ingredient—it&apos;s nature&apos;s perfect moisturizer, 
              with a nutrient profile that closely matches human skin.
            </p>

            <div className="space-y-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md">
                      <benefit.icon className="w-6 h-6 text-[#8B6F47]" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-serif text-[#5A4A3A] mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-[#5A4A3A]/70 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 p-6 bg-white/60 backdrop-blur-sm rounded-xl border border-[#D4C4B0]/30">
              <p className="text-[#5A4A3A] italic leading-relaxed">
                "I&apos;ve tried countless products for my sensitive skin, but nothing compares 
                to Shalo Tallow. It&apos;s transformed my skincare routine completely."
              </p>
              <p className="text-[#8B6F47] font-medium mt-3">
                — Sarah M., Verified Customer
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
