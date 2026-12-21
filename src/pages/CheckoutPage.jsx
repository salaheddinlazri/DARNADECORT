import React from 'react';

export default function CheckoutPage({
  formData,
  setFormData,
  total,
  orderConfirmed,
  handleCheckoutSubmit,
  navigateTo,
}) {
  return (
    <section className="max-w-2xl mx-auto px-6 py-12">
      <h1 className="font-serif-title text-4xl font-bold text-[#2C2825] text-center mb-10">
        Validation de la commande
      </h1>

      {orderConfirmed ? (
        <div className="bg-white rounded-3xl border border-[#EAE3DA] p-10 text-center shadow-sm">
          <div className="w-16 h-16 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-3xl mx-auto mb-5">
            ✓
          </div>
          <h2 className="font-serif-title text-2xl font-bold text-[#2C2825]">
            Merci pour votre commande !
          </h2>
          <p className="text-[#5C544E] mt-3 leading-relaxed">
            Votre commande a bien été enregistrée pour{' '}
            <span className="font-semibold text-[#2C2825]">
              {formData.fullName || 'notre client'}
            </span>
            . Notre équipe vous contactera prochainement au{' '}
            <span className="font-semibold text-[#2C2825]">
              {formData.phone}
            </span>{' '}
            pour confirmer la livraison à {formData.city}.
          </p>
          <button
            onClick={() => navigateTo('home')}
            className="mt-8 bg-[#B85D3B] hover:bg-[#9E4B2D] text-white font-medium px-8 py-3 rounded-full transition-colors"
          >
            Retour à l'accueil
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleCheckoutSubmit}
          className="bg-white rounded-3xl border border-[#EAE3DA] p-8 shadow-sm space-y-5"
        >
          <div>
            <label className="block text-sm font-medium text-[#2C2825] mb-1.5">
              Nom complet
            </label>
            <input
              type="text"
              required
              value={formData.fullName}
              onChange={(e) =>
                setFormData({ ...formData, fullName: e.target.value })
              }
              placeholder="Ex: LAZRI SALAHEDDIN"
              className="w-full px-4 py-3 rounded-xl border border-[#DFD6CB] bg-[#FAF8F5] focus:bg-white focus:outline-none focus:border-[#B85D3B]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#2C2825] mb-1.5">
              Adresse de livraison
            </label>
            <input
              type="text"
              required
              value={formData.address}
              onChange={(e) =>
                setFormData({ ...formData, address: e.target.value })
              }
              placeholder="Rue, Quartier, N° d'appartement"
              className="w-full px-4 py-3 rounded-xl border border-[#DFD6CB] bg-[#FAF8F5] focus:bg-white focus:outline-none focus:border-[#B85D3B]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#2C2825] mb-1.5">
                Ville
              </label>
              <input
                type="text"
                required
                value={formData.city}
                onChange={(e) =>
                  setFormData({ ...formData, city: e.target.value })
                }
                placeholder="Ex: Laâyoune"
                className="w-full px-4 py-3 rounded-xl border border-[#DFD6CB] bg-[#FAF8F5] focus:bg-white focus:outline-none focus:border-[#B85D3B]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#2C2825] mb-1.5">
                Téléphone
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                placeholder="06 66 66 66 66"
                className="w-full px-4 py-3 rounded-xl border border-[#DFD6CB] bg-[#FAF8F5] focus:bg-white focus:outline-none focus:border-[#B85D3B]"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#2C2825] mb-1.5">
              Mode de paiement
            </label>
            <select
              value={formData.paymentMethod}
              onChange={(e) =>
                setFormData({ ...formData, paymentMethod: e.target.value })
              }
              className="w-full px-4 py-3 rounded-xl border border-[#DFD6CB] bg-[#FAF8F5] focus:bg-white focus:outline-none focus:border-[#B85D3B]"
            >
              <option value="cash">Paiement à la livraison (Cash)</option>
              <option value="card">Carte bancaire (CMI)</option>
            </select>
          </div>

          <div className="pt-4 border-t border-[#EAE3DA] flex items-center justify-between text-base font-bold">
            <span>Total à payer</span>
            <span className="text-[#B85D3B]">{total} MAD</span>
          </div>

          <button
            type="submit"
            className="w-full bg-[#B85D3B] hover:bg-[#9E4B2D] text-white font-medium py-3.5 rounded-xl transition-colors shadow-sm"
          >
            Confirmer la commande
          </button>
        </form>
      )}
    </section>
  );
}
