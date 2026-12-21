import React, { useState } from 'react';
import { PRODUCTS, CATEGORIES, SHIPPING_FEE } from './data/products';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';

export default function App() {
  const [page, setPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(PRODUCTS[0]);
  const [detailQty, setDetailQty] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Tous');

  const [cart, setCart] = useState([
    { product: PRODUCTS[0], quantity: 1 },
    { product: PRODUCTS[1], quantity: 1 },
  ]);

  const [formData, setFormData] = useState({
    fullName: '',
    address: '',
    city: '',
    phone: '',
    paymentMethod: 'cash',
  });
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const total = cart.length > 0 ? subtotal + SHIPPING_FEE : 0;

  const navigateTo = (targetPage) => {
    setPage(targetPage);
    if (targetPage !== 'checkout') setOrderConfirmed(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProductDetail = (product) => {
    setSelectedProduct(product);
    setDetailQty(1);
    navigateTo('product');
  };

  const addToCart = (product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prev, { product, quantity: qty }];
    });
  };

  const updateCartQty = (productId, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    setOrderConfirmed(true);
    setCart([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#2C2825]">
      <Header page={page} navigateTo={navigateTo} totalItems={totalItems} />

      <main className="flex-1">
        {page === 'home' && (
          <HomePage
            products={PRODUCTS}
            navigateTo={navigateTo}
            openProductDetail={openProductDetail}
            addToCart={addToCart}
          />
        )}

        {page === 'shop' && (
          <ShopPage
            products={PRODUCTS}
            categories={CATEGORIES}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            openProductDetail={openProductDetail}
            addToCart={addToCart}
          />
        )}

        {page === 'product' && (
          <ProductDetailPage
            product={selectedProduct}
            detailQty={detailQty}
            setDetailQty={setDetailQty}
            navigateTo={navigateTo}
            addToCart={addToCart}
          />
        )}

        {page === 'cart' && (
          <CartPage
            cart={cart}
            shippingFee={SHIPPING_FEE}
            subtotal={subtotal}
            total={total}
            updateCartQty={updateCartQty}
            removeFromCart={removeFromCart}
            navigateTo={navigateTo}
          />
        )}

        {page === 'checkout' && (
          <CheckoutPage
            formData={formData}
            setFormData={setFormData}
            total={total}
            orderConfirmed={orderConfirmed}
            handleCheckoutSubmit={handleCheckoutSubmit}
            navigateTo={navigateTo}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}
