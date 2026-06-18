import { motion } from "motion/react";
import { 
  Star, 
  Phone, 
  Calendar, 
  CheckCircle2, 
  Heart, 
  Clock, 
  Users, 
  ShieldCheck, 
  MapPin, 
  Award,
  Sparkles,
  Zap,
  Activity
} from "lucide-react";

interface HeroProps {
  onOpenBooking: () => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  // Breathtaking professional high-fashion patient model laughter shot
  const heroImg = "/images/radiant_hero_smile_1781713299857.jpg";

  return (
    <section 
      id="hero"
      className="relative min-h-[850px] lg:h-screen lg:min-h-[800px] bg-gradient-to-br from-[#072B33] via-[#051C22] to-[#081B25] text-white flex flex-col justify-center overflow-hidden"
    >
      {/* BACKGROUND VIGNETTE & LUX GLOW EFFECTS */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-black/30 mix-blend-multiply" />
        {/* Soft elegant radial glow of teal/gold behind left-side content */}
        <div className="absolute top-[25%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#4BB6A5]/15 blur-[160px]" />
        <div className="absolute bottom-[20%] left-[20%] w-[40%] h-[40%] rounded-full bg-[#D6B25E]/5 blur-[140px]" />
      </div>

      {/* TWO-COLUMN CONTENT GRID CONTAINER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex-grow flex flex-col justify-center pt-28 pb-16 lg:pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center h-full">
          
          {/* LEFT CONTENT COLUMN - 40% (col-span-5) */}
          <div className="lg:col-span-6 flex flex-col space-y-6 lg:space-y-7 text-left">
            
            {/* Small Trust Badge */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="inline-flex self-start"
            >
              <div className="flex items-center gap-2 bg-[#0E3B43]/80 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 shadow-lg">
                <Star size={11} className="text-[#D6B25E] fill-[#D6B25E]" />
                <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-white/90 uppercase">
                  Ireland's Award-Winning Dental Studio
                </span>
              </div>
            </motion.div>

            {/* Massive Luxury Editorial Headline */}
            <div className="space-y-3">
              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
                className="text-4xl sm:text-6xl lg:text-[76px] xl:text-[84px] font-sans font-black tracking-tight leading-[0.95]"
              >
                Creating Healthy, <br />
                <span className="block mt-1">
                  Confident <span className="text-[#D6B25E] font-serif italic font-light pr-1">Smiles</span>
                </span>
                <span className="block mt-1">Across Ireland</span>
              </motion.h1>

              {/* Subheadline (Max 2 lines) */}
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-white/80 text-xs sm:text-sm font-sans font-light leading-relaxed max-w-lg pt-1"
              >
                Experience gentle, advanced and personalised dental care <br className="hidden sm:inline" />
                in a calm, luxurious environment.
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1"
            >
              <button
                onClick={onOpenBooking}
                className="group flex items-center justify-center gap-2.5 bg-[#D6B25E] hover:bg-[#c9a350] text-[#0A292F] font-black px-8 py-4 rounded-md shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer text-xs uppercase tracking-widest font-sans"
                id="hero-book-btn-premium"
              >
                <Calendar size={13} className="text-[#0A292F]" />
                <span>BOOK APPOINTMENT</span>
              </button>

              <a
                href="tel:+35319023400"
                className="group flex items-center justify-center gap-2.5 bg-[#0E3B43]/80 hover:bg-[#124B55]/90 text-white font-bold px-8 py-4 rounded-md border border-white/10 backdrop-blur-md shadow-lg transition-all text-xs uppercase tracking-widest font-sans"
                id="hero-call-btn-premium"
              >
                <Phone size={13} className="text-[#D6B25E]" />
                <span>CALL 01 902 3400</span>
              </a>
            </motion.div>

            {/* Trust Features Below Buttons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-3 text-white/90"
            >
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-[#4BB6A5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M12 2C10.5 2 9 3 8 4.5C7 6 6.5 8 6.5 10C6.5 13.5 8.5 17 9.5 19.5C10.2 21 11.2 22 12 22C12.8 22 13.8 21 14.5 19.5C15.5 17 17.5 13.5 17.5 10C17.5 8 17 6 16 4.5C15 3 13.5 2 12 2Z" />
                </svg>
                <span className="text-xs font-semibold tracking-wide">
                  Advanced Technology
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Heart size={14} className="text-[#4BB6A5] fill-[#4BB6A5]/20" />
                <span className="text-xs font-semibold tracking-wide">
                  Painless Treatments
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Award size={14} className="text-[#4BB6A5]" />
                <span className="text-xs font-semibold tracking-wide">
                  0% Finance Options
                </span>
              </div>
            </motion.div>

          </div>

          {/* RIGHT COLUMNS - 60% (col-span-7) FOR LARGE MOOD PORTRAIT + FLOATING CARD */}
          <div className="lg:col-span-6 relative h-full flex items-center justify-center lg:justify-end">
            
            {/* Immersive Image Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="w-full lg:w-[94%] aspect-[4/3] lg:aspect-[6/5] xl:aspect-[5/4] rounded-[40px] overflow-hidden shadow-2xl border border-white/10 relative group bg-[#0A292F]"
            >
              {/* Patient Photo with Custom Clinic Ambience */}
              <img
                src={heroImg}
                alt="Radiant Smiling Patient Dental Experience"
                className="absolute inset-0 w-full h-full object-cover object-bottom scale-102 group-hover:scale-105 transition-transform duration-[8s] filter brightness-[1.03]"
                referrerPolicy="no-referrer"
              />
              {/* Smooth soft vignette filters over image edges */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10 " />
              
              {/* Soft Depth Highlight ring */}
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#051C22]/80 to-transparent pointer-events-none" />
            </motion.div>

          </div>

        </div>
      </div>

      {/* WHATSAPP FIXED WIDGET */}
      <div className="fixed bottom-24 right-6 sm:bottom-6 sm:right-6 z-40">
        <a
          href="https://wa.me/35319023400"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-[#0D4439] hover:bg-[#12584A] text-white px-5 py-3 rounded-full shadow-2xl transition-all duration-300 pointer-events-auto select-none hover:scale-105 active:scale-95 border border-white/10"
        >
          <div className="w-2 h-2 rounded-full bg-[#4BB6A5] animate-ping shrink-0" />
          <span className="text-[10px] font-bold uppercase tracking-wider font-sans">Chat with us</span>
        </a>
      </div>

    </section>
  );
}
