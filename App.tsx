import React, { useMemo } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useSearchParams } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import PostAd from './pages/PostAd';
import AdDetail from './pages/AdDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import RevisorDashboard from './pages/RevisorDashboard';
import SellerDashboard from './pages/SellerDashboard';
import Profile from './pages/Profile';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import BecomeRevisor from './pages/BecomeRevisor';
import { LanguageProvider } from './contexts/LanguageContext';
import { AuthProvider } from './contexts/AuthContext';
import { AdProvider, useAds } from './contexts/AdContext';
import { CartProvider } from './contexts/CartContext';

const AppContent: React.FC = () => {
  const { ads, allAds } = useAds();
  const [searchParams, setSearchParams] = useSearchParams();

  const currentCategory = searchParams.get('category');
  const currentSearch = searchParams.get('search') || '';

  // Handle Search Update
  const handleSearch = (query: string) => {
    setSearchParams(prev => {
      const newParams = new URLSearchParams(prev);
      if (query) {
        newParams.set('search', query);
      } else {
        newParams.delete('search');
      }
      return newParams;
    });
  };

  // Filter Logic
  const filteredAds = useMemo(() => {
    let result = ads;

    // Filter by Category
    if (currentCategory) {
      result = result.filter(ad => ad.category === currentCategory);
    }

    // Filter by Search Query
    if (currentSearch) {
      const lowerQuery = currentSearch.toLowerCase();
      result = result.filter(ad => 
        ad.title.toLowerCase().includes(lowerQuery) || 
        ad.description.toLowerCase().includes(lowerQuery) ||
        ad.category.toLowerCase().includes(lowerQuery)
      );
    }

    return result;
  }, [ads, currentCategory, currentSearch]);

  return (
    <div className="d-flex flex-column min-vh-100 font-sans">
      <Navbar onSearch={handleSearch} initialSearch={currentSearch} />
      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Home ads={filteredAds} />} />
          <Route path="/post-ad" element={<PostAd />} />
          <Route path="/ad/:id" element={<AdDetail ads={allAds} />} />
          <Route path="/search" element={<Home ads={filteredAds} />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/revisor-dashboard" element={<RevisorDashboard />} />
          <Route path="/seller-dashboard" element={<SellerDashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/work-with-us" element={<BecomeRevisor />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AuthProvider>
        <AdProvider>
          <CartProvider>
            <Router>
              <AppContent />
            </Router>
          </CartProvider>
        </AdProvider>
      </AuthProvider>
    </LanguageProvider>
  );
};

export default App;