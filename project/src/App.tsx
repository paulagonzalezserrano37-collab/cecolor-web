import { useState, useCallback } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import InfoTicker from '@/components/InfoTicker';
import HomeCards from '@/components/HomeCards';
import FotoDNI from '@/components/sections/FotoDNI';
import ReveladoDigital from '@/components/sections/ReveladoDigital';
import ReveladoAnalogico from '@/components/sections/ReveladoAnalogico';
import GranFormato from '@/components/sections/GranFormato';
import FotoRegalo from '@/components/sections/FotoRegalo';
import Enmarcaciones from '@/components/sections/Enmarcaciones';
import PacksFotos from '@/components/sections/PacksFotos';
import OtrosServicios from '@/components/sections/OtrosServicios';
import CamarasInstantaneas from '@/components/sections/CamarasInstantaneas';
import Portfolio from '@/components/sections/Portfolio';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import FloatingButtons from '@/components/FloatingButtons';
import CookieConsent from '@/components/CookieConsent';
import BudgetModal from '@/components/BudgetModal';
import BudgetModalContext, { BudgetModalContextValue } from '@/components/BudgetModalContext';

function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalService, setModalService] = useState<string | undefined>(undefined);

  const openModal = useCallback((service?: string) => {
    setModalService(service);
    setModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setModalOpen(false);
  }, []);

  const contextValue: BudgetModalContextValue = { openModal };

  return (
    <BudgetModalContext.Provider value={contextValue}>
      <div className="min-h-screen bg-white overflow-x-hidden">
        <Header />
        <main>
          <Hero />
          <InfoTicker />
          <HomeCards />
          <FotoDNI />
          <ReveladoDigital />
          <ReveladoAnalogico />
          <GranFormato />
          <FotoRegalo />
          <Enmarcaciones />
          <PacksFotos />
          <OtrosServicios />
          <CamarasInstantaneas />
          <Portfolio />
          <Contact />
        </main>
        <Footer />
        <FloatingButtons />
        <BudgetModal open={modalOpen} onClose={closeModal} initialService={modalService} />
        <CookieConsent />
      </div>
    </BudgetModalContext.Provider>
  );
}

export default App;
