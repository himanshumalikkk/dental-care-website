import { useState } from "react";
import { Phone, Calendar, ShieldCheck, Sparkles } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ClinicTeam from "./components/ClinicTeam";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import ImmersiveSpotlights from "./components/ImmersiveSpotlights";
import BeforeAfter from "./components/BeforeAfter";
import Testimonials from "./components/Testimonials";
import MasonryGallery from "./components/MasonryGallery";
import Process from "./components/Process";
import Technology from "./components/Technology";
import FAQ from "./components/FAQ";
import MapSection from "./components/MapSection";
import BookingForm from "./components/BookingForm";
import Footer from "./components/Footer";

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-cream text-dark antialiased font-sans flex flex-col justify-between">
      
      {/* 1. STICKY TOP FLOATING GLASS NAVIGATION */}
      <Navbar onOpenBooking={() => setIsBookingOpen(true)} />

      <main className="flex-grow">
        {/* 2. HERO LANDING & TRUST SUMMARY */}
        <Hero onOpenBooking={() => setIsBookingOpen(true)} />

        {/* EXTRA 2: LARGE TEAM WORK IMAGE SECTION */}
        <ClinicTeam />

        {/* 4. CLINICAL TREATMENTS & MODAL SPECIFICS */}
        <Services onOpenBooking={() => setIsBookingOpen(true)} />

        {/* 5. CLINICAL PILARS BENTO BLOCK */}
        <WhyChooseUs />

        {/* EXTRA 3: COMPREHENSIVE FULL-SCREEN DIAGNOSTIC SPOTLIGHTS */}
        <ImmersiveSpotlights />

        {/* 6. BEFORE & AFTER TRANSFORMATION COMPARISON SLIDER */}
        <BeforeAfter />

        {/* 7. PATIENT REVIEWS STORY SLIDER */}
        <Testimonials />

        {/* EXTRA 4: MASONRY GALLERY ARCHIVE */}
        <MasonryGallery />

        {/* 8. EXPERIENTIAL WORK PATIENT STEPS */}
        <Process />

        {/* 9. DIGITAL HARDWARE CLINIC BLUEPRINTS */}
        <Technology />

        {/* 10. FINANCE, SOCIAL INSURANCE (PRSI) & HELPFUL FAQS */}
        <FAQ />

        {/* 11. ENTWINED BOOKING BLOCK (PERMANENT TO EMBED IN FLOW) */}
        <section id="book-now" className="py-20 bg-secondary/30 relative overflow-hidden">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-12">
            <div className="space-y-4">
              <span className="text-[10px] text-luxury tracking-[0.25em] font-mono font-bold uppercase block">
                BEGIN YOUR SMILE APPOINTMENT
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif text-primary tracking-tight">
                Secure Your Diagnostic Evaluation
              </h2>
              <p className="text-xs sm:text-sm text-dark/70 font-light max-w-lg mx-auto">
                Select your preferred treatment, tick social security welfare options, and receive direct clinical assessment feedback.
              </p>
              <div className="w-12 h-[2px] bg-accent mx-auto"></div>
            </div>

            <div className="max-w-xl mx-auto">
              <BookingForm isModal={false} />
            </div>
          </div>
        </section>

        {/* 12. MAP DIRECTIONS, EMERGENCY DETAILS & TIMING SPECIFICS */}
        <MapSection />
      </main>

      {/* 13. COMPLIANT HIGH-STANDARD DIGITAL FOOTER */}
      <Footer />

      {/* 14. SECURE PORTAL SLIDE DRAWER MODAL */}
      {isBookingOpen && (
        <BookingForm isModal={true} onClose={() => setIsBookingOpen(false)} />
      )}

      {/* 15. MOBILE BOTTOM STICKY THUMB-FRIENDLY CONVERSION NAV BAR */}
      <div className="fixed bottom-4 left-4 right-4 z-40 sm:hidden flex items-center gap-3 bg-primary/95 backdrop-blur-md p-3.5 rounded-full border border-luxury/20 shadow-2xl">
        <a
          href="tel:+35319023400"
          className="flex-1 flex items-center justify-center gap-2 bg-white hover:bg-secondary text-primary rounded-full py-3 text-xs font-bold shadow-sm transition-all text-center leading-none"
          id="mobile-sticky-call"
        >
          <Phone size={12} className="text-accent shrink-0" />
          <span>Call Direct</span>
        </a>
        <button
          onClick={() => setIsBookingOpen(true)}
          className="flex-grow flex items-center justify-center gap-2 bg-luxury hover:bg-white/10 hover:text-white text-primary rounded-full py-3 text-xs font-bold shadow-md cursor-pointer pointer-events-auto transition-all leading-none border border-luxury/20 uppercase tracking-wider"
          id="mobile-sticky-book"
        >
          <Calendar size={12} className="shrink-0" />
          <span>Book Consult</span>
        </button>
      </div>

    </div>
  );
}
