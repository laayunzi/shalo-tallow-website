# Shalo Tallow - Natural Skincare Website

A beautiful, modern website for Shalo Tallow, a natural skincare brand specializing in grass-fed tallow products.

## 🌿 About

Shalo Tallow is a handcrafted natural skincare brand that honors ancient wisdom with modern sustainability practices. This website showcases their commitment to pure, bio-compatible skincare made from 100% grass-fed tallow and organic botanical ingredients.

## ✨ Features

- **Responsive Design**: Fully responsive layout that works beautifully on all devices
- **Modern Aesthetics**: Clean, elegant design with natural color palette
- **Smooth Animations**: Subtle animations and transitions for enhanced user experience
- **Product Showcase**: Beautiful product cards with ratings and reviews
- **Educational Content**: Sections explaining the benefits of tallow and sustainability practices
- **Newsletter Signup**: Integrated email subscription form

## 🛠️ Tech Stack

- **React 19** - Modern React with latest features
- **TypeScript** - Type-safe code
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Beautiful icon library
- **Custom Fonts** - Cormorant Garamond & Montserrat

## 📁 Project Structure

```
shalo-tallow/
├── public/
│   ├── hero.png
│   ├── application.png
│   ├── farm.png
│   └── flatlay.png
├── src/
│   ├── components/
│   │   ├── Navigation.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Products.tsx
│   │   ├── Benefits.tsx
│   │   ├── Sustainability.tsx
│   │   └── Footer.tsx
│   ├── lib/
│   │   └── utils.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## 🎨 Design Philosophy

The website embraces a natural, earthy aesthetic that reflects the brand's commitment to pure, handcrafted skincare:

- **Color Palette**: Warm earth tones (#F5F1ED, #8B6F47, #6B8E6B)
- **Typography**: Elegant serif headings (Cormorant Garamond) paired with clean sans-serif body text (Montserrat)
- **Layout**: Spacious, breathing layouts with generous white space
- **Imagery**: High-quality product photography emphasizing natural ingredients

## 📱 Sections

1. **Hero**: Full-screen hero with compelling headline and call-to-action
2. **About**: Brand story and philosophy with feature cards
3. **Products**: Product showcase with pricing and reviews
4. **Benefits**: Detailed explanation of tallow's skin benefits
5. **Sustainability**: Commitment to regenerative farming and zero waste
6. **Footer**: Newsletter signup, navigation, and contact information

## 🎯 Key Features

- **Smooth Scroll Navigation**: Click navigation links for smooth scrolling
- **Responsive Mobile Menu**: Hamburger menu for mobile devices
- **Product Cards**: Hover effects and interactive elements
- **Testimonials**: Customer reviews and ratings
- **Stats Display**: Key metrics about sustainability
- **Social Integration**: Links to social media profiles

## 🔧 Customization

### Changing Colors

Edit the CSS variables in `src/index.css`:

```css
:root {
  --primary: 25 45% 45%;
  --accent: 140 30% 45%;
  /* ... other colors */
}
```

### Adding Products

Edit the products array in `src/components/Products.tsx`:

```tsx
const products = [
  {
    name: 'Your Product',
    description: 'Description',
    price: '$XX.00',
    // ...
  },
];
```

### Modifying Content

All content is directly in the component files for easy editing. Just open the relevant component and modify the text.

## 📄 License

This project is created for Shalo Tallow brand.

## 🤝 Support

For questions or support, contact hello@shalotallow.com

---

Made with ❤️ for natural skincare
 
