import { Routes, Route } from 'react-router-dom';
import AboutPage from '@/landing_page/about/AboutPage.jsx';
import HomePage from '@/landing_page/home/HomePage.jsx';
import PricingPage from '@/landing_page/pricing/PricingPage.jsx';
import ProductPage from '@/landing_page/product/ProductPage.jsx';
import SupportPage from '@/landing_page/support/SupportPage.jsx';
import Signup from '@/landing_page/signup/Signup.jsx';
import Navbar from '@/landing_page/Navbar.jsx';
import Footer from '@/landing_page/Footer.jsx';
function App() {
  return (
    <div>
      <Navbar /> {/* Navbar will always show */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/product" element={<ProductPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
