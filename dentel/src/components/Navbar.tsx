import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Phone, Calendar, ShieldCheck, ChevronDown } from "lucide-react";

interface NavbarProps {
  onOpenBooking: () => void;
}

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services", hasDropdown: true },
    { name: "Why Us", href: "#why-choose-us" },
    { name: "Before & After", href: "#before-after" },
    { name: "Our Tech", href: "#technology" },
    { name: "FAQs", href: "#faq" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#092226]/95 backdrop-blur-md shadow-xl border-b border-white/5 py-4"
            : "bg-transparent py-6"
        }`}
        id="navbar"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* BRAND LOGO WITH GOLD TOOTH EMBLEM */}
            <a href="#" className="flex items-center gap-3 select-none group">
              <svg 
                viewBox="0 0 24 24" 
                fill="none" 
                className="w-8 h-8 text-[#D6B25E] group-hover:scale-105 transition-transform duration-300"
              >
                <path 
                  d="M12 2C10.5 2 9 3 8 4.5C7 6 6.5 8 6.5 10C6.5 13.5 8.5 17 9.5 19.5C10.2 21 11.2 22 12 22C12.8 22 13.8 21 14.5 19.5C15.5 17 17.5 13.5 17.5 10C17.5 8 17 6 16 4.5C15 3 13.5 2 12 2Z" 
                  stroke="currentColor" 
                  strokeWidth="1.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                />
                <path 
                  d="M12 2V22M9.5 10C9.5 10 11 9 12 11C13 9 14.5 10 14.5 10" 
                  stroke="currentColor" 
                  strokeWidth="1.2" 
                  strokeLinecap="round" 
                />
              </svg>
              <div className="flex flex-col text-left">
                <span className="font-sans text-base sm:text-lg tracking-[0.2em] text-white font-extrabold leading-none uppercase">
                  DENTAL CARE
                </span>
                <span className="text-[9px] text-[#D6B25E] tracking-[0.35em] font-mono uppercase font-semibold mt-1">
                  DENTAL STUDIO
                </span>
              </div>
            </a>

            {/* DESKTOP LINKS - MATCHING MOCKUP */}
            <div className="hidden lg:flex items-center space-x-7">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-xs font-bold text-white/90 hover:text-[#D6B25E] tracking-wider transition-colors duration-200 relative py-2 flex items-center gap-1 select-none"
                >
                  <span>{link.name}</span>
                  {link.hasDropdown && <ChevronDown size={12} className="text-white/50" />}
                </a>
              ))}
            </div>

            {/* ACTIONS - PHONE & GOLD BUTTON */}
            <div className="hidden lg:flex items-center space-x-6">
              <a
                href="tel:+35319023400"
                className="flex items-center gap-2 text-white/95 hover:text-[#D6B25E] text-xs font-bold transition-all duration-300"
                id="header-call-btn"
              >
                <Phone size={13} className="text-[#D6B25E]" />
                <span className="tracking-wide">01 902 3400</span>
              </a>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onOpenBooking}
                className="flex items-center gap-2 bg-[#D6B25E] hover:bg-[#c5a14c] text-white text-xs font-extrabold px-6 py-3 rounded-md shadow-lg transition-all duration-300 pointer-events-auto cursor-pointer uppercase tracking-wider"
                id="header-book-btn"
              >
                <span>Book Appointment</span>
                <span className="ml-1 text-sm">→</span>
              </motion.button>
            </div>

            {/* MOBILE TOGGLE */}
            <div className="lg:hidden flex items-center space-x-2">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-white hover:bg-white/5 rounded-full transition-colors duration-200"
                aria-label="Toggle menu"
                id="nav-toggle-btn"
              >
                {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-md lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="absolute right-0 top-0 bottom-0 w-4/5 max-w-xs bg-[#0E3B43] p-6 shadow-2xl flex flex-col border-l border-white/5"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center pb-6 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="font-sans text-base tracking-[0.15em] text-white font-extrabold leading-none uppercase">
                    DENTAL CARE
                  </span>
                  <span className="text-[8px] text-[#D6B25E] tracking-[0.2em] font-mono uppercase">
                    Studio
                  </span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1 text-white hover:bg-white/5 rounded-full transition-colors duration-200"
                  id="mobile-nav-close-btn"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto py-6 space-y-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block text-sm font-semibold text-white/90 hover:text-[#D6B25E] py-2 tracking-wide border-b border-white/5"
                  >
                    {link.name}
                  </a>
                ))}
              </div>

              <div className="pt-6 border-t border-white/10 space-y-3">
                <a
                  href="tel:+35319023400"
                  className="flex items-center justify-center gap-2 w-full text-center bg-white/5 hover:bg-white/10 text-white text-xs font-bold py-3.5 rounded-lg border border-white/10 transition-colors"
                >
                  <Phone size={14} className="text-[#D6B25E]" />
                  <span>01 902 3400</span>
                </a>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="flex items-center justify-center gap-2 w-full bg-[#D6B25E] text-white text-xs font-black py-3.5 rounded-lg shadow-md uppercase tracking-wider"
                  id="mobile-drawer-book-btn"
                >
                  <span>Book Appointment</span>
                </button>
                <div className="flex items-center justify-center gap-1.5 text-[10px] text-white/50 font-medium">
                  <ShieldCheck size={12} className="text-[#4BB6A5]" />
                  <span>IDA Registered & GDPR Compliant</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
