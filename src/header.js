import React from 'react';

export default function Header({ page, navigateTo, totalItems }) {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-[#EAE3DA]">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        <button
          onClick={() => navigateTo('home')}
          className="font-serif-title text-2xl font-bold tracking-tight text-[#2C2825]"
        >
          DARNA <span className="text-[#B85D3B]">Décor</span>
        </button>

        <nav className="flex items-center gap-8 text-sm font-medium">
          <button
            onClick={() => navigateTo('home')}
            className={`transition-colors ${
              page === 'home'
                ? 'text-[#B85D3B] font-semibold'
                : 'text-[#5C544E] hover:text-[#B85D3B]'
            }`}
          >
            Accueil
          </button>
          <button
            onClick={() => navigateTo('shop')}
            className={`transition-colors ${
              page === 'shop' || page === 'product'
                ? 'text-[#B85D3B] font-semibold'
                : 'text-[#5C544E] hover:text-[#B85D3B]'
            }`}
          >
            Boutique
          </button>
          <button
            onClick={() => navigateTo('cart')}
            className={`flex items-center gap-2 transition-colors ${
              page === 'cart' || page === 'checkout'
                ? 'text-[#B85D3B] font-semibold'
                : 'text-[#5C544E] hover:text-[#B85D3B]'
            }`}
          >
            <span>Panier</span>
            <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 text-xs font-semibold rounded-full bg-[#B85D3B] text-white">
              {totalItems}
            </span>
          </button>
        </nav>
      </div>
    </header>
  );
}