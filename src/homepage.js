import React from 'react';
import ProductCard from './ProductCard';

export default function HomePage({
  products,
  navigateTo,
  openProductDetail,
  addToCart,
}) {
  return (
    <div>
      {/* Hero Banner */}
      <section className="max-w-6xl mx-auto px-6 pt-8 pb-14">
        <div className="relative rounded-3xl overflow-hidden shadow-sm h-[420px] md:h-[480px] flex items-center">
          <img
            src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=80"
            alt="Intérieur chaleureux DARNA Décor"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2C2825]/75 via-[#2C2825]/45 to-transparent" />
          <div className="relative z-10 max-w-xl px-8 md:px-14 text-white">
            <span className="inline-block text-xs uppercase tracking-[0.2em] text-[#F2DFD3] mb-3">
              Artisanat & Design Marocain
            </span>
            <h1 className="font-serif-title text-4xl md:text-5xl font-bold leading-tight mb-4">
              Sublimez votre intérieur avec élégance
            </h1>
            <p className="text-white/90 text-base md:text-lg mb-8 leading-relaxed">
              Découvrez notre sélection de pièces uniques en céramique,
              luminaires chaleureux et tapis berbères pour un foyer qui vous
              ressemble.
            </p>
            <button
              onClick={() => navigateTo('shop')}
              className="bg-[#B85D3B] hover:bg-[#9E4B2D] text-white font-medium px-7 py-3.5 rounded-full transition-colors shadow-md"
            >
              Découvrir la boutique
            </button>
          </div>
        </div>
      </section>

      {/* Nos Produits Populaires */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="font-serif-title text-3xl font-bold text-[#2C2825]">
              Nos Produits Populaires
            </h2>
            <p className="text-[#6E655E] mt-1">
              Les coups de cœur de nos clients pour sublimer votre salon.
            </p>
          </div>
          <button
            onClick={() => navigateTo('shop')}
            className="text-sm font-medium text-[#B85D3B] hover:underline"
          >
            Voir tout le catalogue →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {products
            .filter((p) => p.popular)
            .map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onView={openProductDetail}
                onAddToCart={addToCart}
              />
            ))}
        </div>
      </section>
    </div>
  );
}