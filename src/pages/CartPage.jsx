import React from 'react';

export default function CartPage({
  cart,
  shippingFee,
  subtotal,
  total,
  updateCartQty,
  removeFromCart,
  navigateTo,
}) {
  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="font-serif-title text-4xl font-bold text-[#2C2825] text-center mb-10">
        Votre Panier
      </h1>

      {cart.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-[#EAE3DA] max-w-xl mx-auto">
          <p className="text-[#6E655E] text-lg mb-6">
            Votre panier est actuellement vide.
          </p>
          <button
            onClick={() => navigateTo('shop')}
            className="bg-[#B85D3B] hover:bg-[#9E4B2D] text-white font-medium px-7 py-3 rounded-full transition-colors"
          >
            Explorer la boutique
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Liste des articles */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl border border-[#EAE3DA] p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-5"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-24 h-24 rounded-xl object-cover bg-[#F3EFE9]"
                />
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="font-serif-title text-lg font-semibold text-[#2C2825]">
                    {product.name}
                  </h3>
                  <p className="text-sm text-[#8C8178]">
                    {product.price} MAD / unité
                  </p>
                </div>

                <div className="flex items-center border border-[#DFD6CB] rounded-xl px-2 py-1 bg-[#FAF8F5]">
                  <button
                    onClick={() => updateCartQty(product.id, -1)}
                    className="px-2.5 py-1 hover:text-[#B85D3B] font-semibold"
                  >
                    −
                  </button>
                  <span className="px-3 text-sm font-semibold">{quantity}</span>
                  <button
                    onClick={() => updateCartQty(product.id, 1)}
                    className="px-2.5 py-1 hover:text-[#B85D3B] font-semibold"
                  >
                    +
                  </button>
                </div>

                <div className="font-semibold text-[#2C2825] min-w-[90px] text-right">
                  {product.price * quantity} MAD
                </div>

                <button
                  onClick={() => removeFromCart(product.id)}
                  title="Supprimer"
                  className="text-[#9E938B] hover:text-red-600 p-2 transition-colors"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          {/* Bloc Résumé */}
          <div className="bg-white rounded-2xl border border-[#EAE3DA] p-6">
            <h2 className="font-serif-title text-2xl font-bold text-[#2C2825] mb-6">
              Résumé
            </h2>
            <div className="space-y-3 text-sm text-[#5C544E]">
              <div className="flex justify-between">
                <span>Sous-total</span>
                <span className="font-medium text-[#2C2825]">
                  {subtotal} MAD
                </span>
              </div>
              <div className="flex justify-between">
                <span>Livraison</span>
                <span className="font-medium text-[#2C2825]">
                  {shippingFee} MAD
                </span>
              </div>
              <div className="pt-4 mt-4 border-t border-[#EAE3DA] flex justify-between text-base font-bold text-[#2C2825]">
                <span>Total</span>
                <span className="text-[#B85D3B]">{total} MAD</span>
              </div>
            </div>

            <button
              onClick={() => navigateTo('checkout')}
              className="w-full mt-7 bg-[#B85D3B] hover:bg-[#9E4B2D] text-white font-medium py-3.5 rounded-xl transition-colors shadow-sm"
            >
              Passer la commande
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
