import React from 'react';

export default function ProductDetailPage({
  product,
  detailQty,
  setDetailQty,
  navigateTo,
  addToCart,
}) {
  if (!product) return null;

  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <button
        onClick={() => navigateTo('shop')}
        className="text-sm text-[#6E655E] hover:text-[#B85D3B] mb-8 inline-flex items-center gap-1"
      >
        ← Retour à la boutique
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center bg-white p-6 md:p-10 rounded-3xl border border-[#EAE3DA]">
        <div className="rounded-2xl overflow-hidden bg-[#F3EFE9] h-[380px] md:h-[460px]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-[#F3ECE4] text-[#8C6A54] text-xs font-semibold uppercase tracking-wider">
            {product.category}
          </span>

          <h1 className="font-serif-title text-3xl md:text-4xl font-bold text-[#2C2825] mt-4">
            {product.name}
          </h1>

          <p className="text-2xl font-bold text-[#B85D3B] mt-3">
            {product.price} MAD
          </p>

          <p className="text-[#5C544E] leading-relaxed mt-6">
            {product.description}
          </p>

          <div className="mt-6 pt-6 border-t border-[#EAE3DA] text-sm text-[#5C544E]">
            <span className="font-semibold text-[#2C2825]">Dimensions : </span>
            {product.dimensions}
          </div>

          {/* Sélecteur de quantité + CTA */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-8">
            <div className="inline-flex items-center justify-between border border-[#DFD6CB] rounded-xl px-4 py-2.5 w-36 bg-[#FAF8F5]">
              <button
                onClick={() => setDetailQty((q) => Math.max(1, q - 1))}
                className="text-lg font-semibold px-2 hover:text-[#B85D3B]"
              >
                −
              </button>
              <span className="font-semibold">{detailQty}</span>
              <button
                onClick={() => setDetailQty((q) => q + 1)}
                className="text-lg font-semibold px-2 hover:text-[#B85D3B]"
              >
                +
              </button>
            </div>

            <button
              onClick={() => {
                addToCart(product, detailQty);
                navigateTo('cart');
              }}
              className="flex-1 bg-[#B85D3B] hover:bg-[#9E4B2D] text-white font-medium py-3.5 px-8 rounded-xl transition-colors shadow-sm"
            >
              Ajouter au panier
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
