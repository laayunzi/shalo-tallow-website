import { ShoppingCart, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavigationProps {
  scrolled: boolean;
}

export default function Navigation({ scrolled }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#about', label: 'Our Story' },
    { href: '#products', label: 'Products' },
    { href: '#benefits', label: 'Benefits' },
    { href: '#sustainability', label: 'Sustainability' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F5F1ED]/95 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-2">
            <div className="flex flex-col">
              <span className="text-2xl font-serif text-[#8B6F47] tracking-wider">
                SHALO
              </span>
              <span className="text-xs tracking-[0.3em] text-[#8B6F47]/70 -mt-1">
                TALLOW
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#5A4A3A] hover:text-[#8B6F47] transition-colors tracking-wide"
              >
                {link.label}
              </a>
            ))}
            <button className="flex items-center space-x-2 bg-[#8B6F47] text-white px-6 py-2 rounded-full hover:bg-[#6D573A] transition-all hover:shadow-lg">
              <ShoppingCart className="w-4 h-4" />
              <span className="text-sm font-medium">Shop</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-[#5A4A3A]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F5F1ED] border-t border-[#D4C4B0]">
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block text-base font-medium text-[#5A4A3A] hover:text-[#8B6F47] transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <button className="w-full flex items-center justify-center space-x-2 bg-[#8B6F47] text-white px-6 py-3 rounded-full hover:bg-[#6D573A] transition-all">
              <ShoppingCart className="w-4 h-4" />
              <span className="text-sm font-medium">Shop Now</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
