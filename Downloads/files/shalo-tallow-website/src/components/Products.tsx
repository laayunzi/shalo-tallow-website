import { ShoppingCart, Star } from 'lucide-react';

export default function Products() {
  const products = [
    {
      name: 'Unscented Balm',
      description: 'Pure grass-fed tallow for sensitive skin',
      price: '$32.00',
      image: '/flatlay.png',
      rating: 5,
      reviews: 127,
      badge: 'Bestseller',
    },
    {
      name: 'Herbal Calm',
      description: 'Infused with lavender and chamomile',
      price: '$36.00',
      image: '/flatlay.png',
      rating: 5,
      reviews: 94,
    },
    {
      name: 'Rose Radiance',
      description: 'Rose-infused tallow for glowing skin',
      price: '$38.00',
      image: '/flatlay.png',
      rating: 5,
      reviews: 86,
      badge: 'New',
    },
  ];

  return (
    <section id="products" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[#8B6F47] text-sm tracking-[0.3em] uppercase font-medium mb-4 block">
            Our Collection
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-[#5A4A3A] mb-6">
            Simple. Effective. Pure.
          </h2>
          <p className="text-lg text-[#5A4A3A]/80 max-w-3xl mx-auto leading-relaxed">
            Each product is lovingly handcrafted in small batches using only the finest 
            grass-fed tallow and organic ingredients.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="group bg-[#F5F1ED] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative overflow-hidden h-80">
                {product.badge && (
                  <div className="absolute top-4 left-4 z-10 bg-[#8B6F47] text-white px-4 py-1 rounded-full text-xs font-medium tracking-wide">
                    {product.badge}
                  </div>
                )}
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              
              <div className="p-6">
                <div className="flex items-center mb-2">
                  {[...Array(product.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-[#D4A574] fill-current"
                    />
                  ))}
                  <span className="text-sm text-[#5A4A3A]/60 ml-2">
                    ({product.reviews})
                  </span>
                </div>
                
                <h3 className="text-2xl font-serif text-[#5A4A3A] mb-2">
                  {product.name}
                </h3>
                
                <p className="text-[#5A4A3A]/70 mb-4 text-sm leading-relaxed">
                  {product.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-serif text-[#8B6F47]">
                    {product.price}
                  </span>
                  <button className="bg-[#8B6F47] text-white p-3 rounded-full hover:bg-[#6D573A] transition-all hover:shadow-lg group">
                    <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-[#8B6F47] text-white px-10 py-4 rounded-full hover:bg-[#6D573A] transition-all shadow-lg hover:shadow-xl hover:scale-105 font-medium">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
}
