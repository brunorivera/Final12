import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Importación de componentes principales y de página
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CategoryPage from './pages/CategoryPage';
import CartPage from './pages/CartPage';
import CustomerPage from './pages/CustomerPage';
import ContactPage from './pages/ContactPage';
import FAQPage from './pages/FAQPage';
import NewProductsPage from './pages/NewProductsPage';
import OffersPage from './pages/OffersPage';
import ReturnsPolicyPage from './pages/ReturnsPolicyPage';
import ShippingPolicyPage from './pages/ShippingPolicyPage';
// IMPORTACIONES FALTANTES del primer código:
import SearchPage from './pages/SearchPage';
import AccountPage from './pages/AccountPage';
// Importación opcional que ya tenías
import AddressTestPage from './pages/AddressTestPage';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          {/* Rutas principales de la tienda */}
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />

          {/* IMPORTANTE: Aquí tienes 2 opciones - elige una: */}
          {/* Opción 1: Mantener ambas rutas para compatibilidad */}
          <Route path="/p/:productId" element={<ProductDetailPage />} />
          <Route path="/products/:productId" element={<ProductDetailPage />} />

          <Route path="/c/:categoryId" element={<CategoryPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/customers" element={<CustomerPage />} />

          {/* Rutas adicionales de la tienda */}
          {/* IMPORTANTE: El primer código usa estas URLs en español */}
          <Route path="/nuevos-productos" element={<NewProductsPage />} />
          <Route path="/ofertas" element={<OffersPage />} />

          {/* Rutas que faltaban del primer código */}
          <Route path="/search" element={<SearchPage />} />
          <Route path="/mi-cuenta" element={<AccountPage />} />

          {/* Rutas de información y ayuda */}
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/shipping-policy" element={<ShippingPolicyPage />} />
          <Route path="/returns" element={<ReturnsPolicyPage />} />

          {/* Opcional: Ruta para la página de prueba del formulario */}
          <Route path="/address-test" element={<AddressTestPage />} />

        </Routes>
      </Layout>
    </Router>
  );
}

export default App;