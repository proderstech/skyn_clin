import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import AboutPage from './pages/AboutPage';
import ConsultationPage from './pages/ConsultationPage';
import TreatmentDetailPage from './pages/TreatmentDetailPage';

/**
 * Main Application Component
 * Handles routing for the multi-page SkynClin platform.
 */
const App = () => {
  return (
    <Router>
      <div className="app-wrapper">
        <Header />
        
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/consultation" element={<ConsultationPage />} />
            <Route path="/treatments/:id" element={<TreatmentDetailPage />} />
          </Routes>
        </main>

        <Footer />
        <WhatsAppButton />
      </div>
    </Router>
  );
};

export default App;
