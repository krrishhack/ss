import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import SocialMediaFinder from './pages/SocialMediaFinder';
import SubdomainFinder from './pages/SubdomainFinder';
import UrlExtractor from './pages/UrlExtractor';
import WhoisLookup from './pages/WhoisLookup';
import AboutMe from './pages/AboutMe';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import VerifyEmail from './pages/auth/VerifyEmail';
import ProtectedRoute from './components/auth/ProtectedRoute';
import { usePremium } from './hooks/usePremium';
import PremiumGate from './components/PremiumGate';
import UsageLimitModal from './components/UsageLimitModal';
import { useUsage } from './contexts/UsageContext';
import Methodology from './pages/Methodology';
import Articles from './pages/Articles';
import MyArticles from './pages/MyArticles';
import CreateArticle from './pages/CreateArticle';
import ArticleDetail from './pages/ArticleDetail';

function App() {
  const { isPremium } = usePremium();
  const { showLoginModal, showPaywallModal, closeModals } = useUsage();
  const location = useLocation();

  return (
    <>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/verify-email" element={<VerifyEmail />} />
          
          <Route 
            path="/" 
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="social" element={<SocialMediaFinder />} />
            <Route path="subdomain" element={<SubdomainFinder />} />
            <Route path="url" element={<UrlExtractor />} />
            <Route path="whois" element={isPremium ? <WhoisLookup /> : <PremiumGate onUnlock={() => {}} isPage={true} />} />
            <Route path="methodology" element={<Methodology />} />
            <Route path="articles" element={<Articles />} />
            <Route path="articles/new" element={<CreateArticle />} />
            <Route path="articles/:id" element={<ArticleDetail />} />
            <Route path="my-articles" element={<MyArticles />} />
            <Route path="about" element={<AboutMe />} />
          </Route>
        </Routes>
      </AnimatePresence>
      
      {showLoginModal && <UsageLimitModal type="login" onClose={closeModals} />}
      {showPaywallModal && <UsageLimitModal type="paywall" onClose={closeModals} />}
    </>
  );
}

export default App;
