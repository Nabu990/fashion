import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import IntroSection from './components/IntroSection';
import ProductGrid from './components/ProductGrid';
import Collections from './components/Collections';
import SuitSeparates from './components/SuitSeparates';
import Bespoke from './components/Bespoke';
import FabricSection from './components/FabricSection';
import Lookbook from './components/Lookbook';
import About from './components/About';
import Standards from './components/Standards';
import Occasions from './components/Occasions';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import ConsultationForm from './components/ConsultationForm';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ProductModal from './components/ProductModal';

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleViewPiece = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  return (
    <>
      <Navbar />
      <Hero />
      <IntroSection />
      <ProductGrid onViewPiece={handleViewPiece} />
      <Collections />
      <SuitSeparates />
      <Bespoke />
      <FabricSection />
      <Lookbook />
      <About />
      <Standards />
      <Occasions />
      <Testimonials />
      <CTA />
      <ConsultationForm />
      <Contact />
      <Footer />
      <WhatsAppButton />
      <ProductModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </>
  );
}

export default App;
