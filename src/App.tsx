import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AppointmentModal } from './components/AppointmentModal';
import { CampaignSection } from './components/CampaignSection';
import { CareersModal, CareerTrack } from './components/CareersModal';
import { ContactSection } from './components/ContactSection';
import { DiagnosticsSection } from './components/DiagnosticsSection';
import { ExamResultsSection } from './components/ExamResultsSection';
import { FidelityPlanSection } from './components/FidelityPlanSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SpecialtiesSection } from './components/SpecialtiesSection';
import { ServiceCategory } from './data/clinicData';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingCategory, setBookingCategory] = useState<ServiceCategory>('Consulta Médica');
  const [bookingNote, setBookingNote] = useState('');
  const [careersOpen, setCareersOpen] = useState(false);
  const [careersTrack, setCareersTrack] = useState<CareerTrack>('medicos');
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  const handleOpenBooking = (category: ServiceCategory = 'Consulta Médica', note = '') => {
    setBookingCategory(category);
    setBookingNote(note);
    setBookingOpen(true);
  };

  const handleOpenCareers = (track: CareerTrack) => {
    setCareersTrack(track);
    setCareersOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#102D4C] overflow-x-clip">
        {mapsQuotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}

        <Header onOpenBooking={handleOpenBooking} />

        <main>
          <HeroSection onOpenBooking={handleOpenBooking} />
          <SpecialtiesSection />
          <DiagnosticsSection onOpenBooking={handleOpenBooking} />
          <ExamResultsSection />
          <FidelityPlanSection />
          <ContactSection />
          <CampaignSection onOpenBooking={handleOpenBooking} />
        </main>

        <Footer onOpenBooking={handleOpenBooking} onOpenCareers={handleOpenCareers} />

        <AppointmentModal
          isOpen={bookingOpen}
          initialCategory={bookingCategory}
          initialNote={bookingNote}
          onClose={() => setBookingOpen(false)}
        />

        <CareersModal
          isOpen={careersOpen}
          initialTrack={careersTrack}
          onClose={() => setCareersOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
