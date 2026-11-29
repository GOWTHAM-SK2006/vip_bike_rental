import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BikeCollection from './components/BikeCollection';
import AutoGarageSection from './components/AutoGarageSection';
import WhyChooseUs from './components/WhyChooseUs';
import BookingSection from './components/BookingSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import MobileStickyBar from './components/MobileStickyBar';
import { BIKES } from './data/bikes';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedBike, setSelectedBike] = useState(BIKES[0].name);
  const [selectedPlan, setSelectedPlan] = useState('Daily');

  const handleOpenBooking = (bikeName = BIKES[0].name, planLabel = 'Daily') => {
    setSelectedBike(bikeName);
    setSelectedPlan(planLabel);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar onOpenBooking={() => handleOpenBooking()} />

      <main>
        <Hero onOpenBooking={() => handleOpenBooking()} />
        <BikeCollection onBookBike={handleOpenBooking} />
        <AutoGarageSection onOpenBooking={() => handleOpenBooking()} />
        <WhyChooseUs />
        <BookingSection selectedBike={selectedBike} selectedPlan={selectedPlan} />
        <ContactSection onOpenBooking={() => handleOpenBooking()} />
      </main>

      <Footer />
      <MobileStickyBar onOpenBooking={() => handleOpenBooking()} />

      <BookingModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        selectedBike={selectedBike}
        selectedPlan={selectedPlan}
      />
    </div>
  );
}
