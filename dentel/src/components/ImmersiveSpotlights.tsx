import { motion } from "motion/react";
import { Sparkles, ArrowRight, Heart, Star, CheckCircle2 } from "lucide-react";

export default function ImmersiveSpotlights() {
  return (
    <div className="space-y-0">
      
      {/* 1. FULL-SCREEN CLINIC SHOWCASE IMAGE */}
      <section id="clinic-showcase" className="relative min-h-[550px] sm:h-screen bg-primary flex items-center justify-start overflow-hidden">
        {/* Full-bleed high precision background image */}
        <div className="absolute inset-0">
          <img
            src="/images/clinic_surgery_interior_1781681199638.jpg"
            alt="Dental Care Studio Dublin Boutique Surgery Showcase"
            className="w-full h-full object-cover select-none pointer-events-none filter brightness-95"
            referrerPolicy="no-referrer"
          />
          {/* Heavy high-contrast vignette and gradient grading to keep text highly legible */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/50 to-transparent pointer-events-none" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-left">
          <div className="max-w-xl space-y-6">
            <span className="inline-flex items-center gap-1.5 bg-[#4BB6A5]/25 border border-[#4BB6A5]/40 text-[#4BB6A5] text-[9px] font-mono font-bold tracking-widest uppercase px-3 py-1 rounded-full backdrop-blur-md">
              <Sparkles size={11} className="text-[#4BB6A5]" />
              <span> Dublin Surgical Suite Showcase</span>
            </span>

            <h2 className="text-3xl sm:text-5xl font-sans font-black tracking-tight text-white uppercase leading-tight">
              A Boutique Private <span className="text-[#D6B25E]">Surgical Sanctuary</span>
            </h2>

            <p className="text-sm text-white/80 leading-relaxed font-light">
              Experience the Dublin 2 flagship surgery, customized with bespoke wood cabinetry, elegant teal accent colors, and Swedish Leica microscopes. It conforms fully with clinical standards while looking more like a private lounge.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
              <div className="text-white">
                <span className="text-[9px] font-mono text-white/50 uppercase block">Airflow Filtration</span>
                <p className="text-xs font-semibold mt-1">HEPA-Filtered Negative Pressure</p>
              </div>
              <div className="text-white">
                <span className="text-[9px] font-mono text-white/50 uppercase block">Active Comfort</span>
                <p className="text-xs font-semibold mt-1">Memory-Foam Heated Dental Beds</p>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="#book-now"
                className="inline-flex items-center gap-2 bg-[#D6B25E] hover:bg-[#c9a350] text-[#0A292F] px-8 py-3.5 rounded-full text-xs font-bold tracking-widest uppercase transition-all shadow-lg hover:scale-105"
              >
                <span>Request Private Tour</span>
                <ArrowRight size={13} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FULL-SCREEN PATIENT EXPERIENCE IMAGE */}
      <section id="patient-experience" className="relative min-h-[550px] sm:h-screen bg-primary flex items-center justify-end overflow-hidden">
        {/* Full-bleed background patient lounge photo */}
        <div className="absolute inset-0">
          <img
            src="/images/patient_lounge_1781681772775.jpg"
            alt="VIP Client Experience at Dental Care"
            className="w-full h-full object-cover select-none pointer-events-none filter brightness-95"
            referrerPolicy="no-referrer"
          />
          {/* Left-to-right gradient overlay to enable copy alignment to the right of screen */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-l from-primary/95 via-primary/50 to-transparent pointer-events-none" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-right flex justify-end">
          <div className="max-w-xl space-y-6 text-left">
            <span className="inline-flex items-center gap-1.5 bg-[#4BB6A5]/25 border border-[#4BB6A5]/40 text-[#4BB6A5] text-[9px] font-mono font-bold tracking-widest uppercase px-3 py-1 rounded-full backdrop-blur-md">
              <Heart size={11} className="text-[#4BB6A5]" />
              <span> Dublin 5-Star Hospitality</span>
            </span>

            <h2 className="text-3xl sm:text-5xl font-sans font-black tracking-tight text-white uppercase leading-tight">
              Elevated <span className="text-[#D6B25E]">Patient Lounges</span>
            </h2>

            <p className="text-sm text-white/80 leading-relaxed font-light">
              We design our guest spaces following high-end hospitality principles. Relax before your diagnostic scans with artisan botanical extracts, heated eye compressors, and noise-canceling headphones. Dental anxiety does not exist here.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
              <div className="text-white">
                <span className="text-[9px] font-mono text-white/50 uppercase block">Arrival Comfort</span>
                <p className="text-xs font-semibold mt-1">Direct Private Parking Entry</p>
              </div>
              <div className="text-white">
                <span className="text-[9px] font-mono text-white/50 uppercase block">Menu Selection</span>
                <p className="text-xs font-semibold mt-1">Artisan Botanical Teas & Juices</p>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="#book-now"
                className="inline-flex items-center gap-2 bg-[#D6B25E] hover:bg-[#c9a350] text-[#0E3B43] px-8 py-3.5 rounded-full text-xs font-bold tracking-widest uppercase transition-all shadow-lg hover:scale-105"
              >
                <span>Book First Examination</span>
                <ArrowRight size={13} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FULL-SCREEN SMILE TRANSFORMATION IMAGE */}
      <section id="smile-transformation" className="relative min-h-[550px] sm:h-screen bg-primary flex items-center justify-start overflow-hidden">
        {/* Full-bleed background patient portrait smile transform photo */}
        <div className="absolute inset-0">
          <img
            src="/images/smile_transform_1781681810811.jpg"
            alt="Gorgeous radiant smile transformation"
            className="w-full h-full object-cover select-none pointer-events-none filter brightness-95"
            referrerPolicy="no-referrer"
          />
          {/* Heavy vignette to emphasize focus on center and left corner labels */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/20 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/50 to-transparent pointer-events-none" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-left">
          <div className="max-w-xl space-y-6">
            <span className="inline-flex items-center gap-1.5 bg-[#4BB6A5]/25 border border-[#4BB6A5]/40 text-[#4BB6A5] text-[9px] font-mono font-bold tracking-widest uppercase px-3 py-1 rounded-full backdrop-blur-md">
              <Star size={11} className="text-[#D6B25E]" />
              <span> Therapeutic Natural Luster</span>
            </span>

            <h2 className="text-3xl sm:text-5xl font-sans font-black tracking-tight text-white uppercase leading-tight">
              Pristine <span className="text-[#D6B25E]">Smile Harmony</span>
            </h2>

            <ul className="space-y-2 border-t border-white/10 pt-4 text-white">
              {[
                "Preserves up to 95% of natural biological enamel",
                "Advanced Digital Smile Trial rendering first",
                "Med 2 Tax-qualified claiming back 20%"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-xs font-light text-white/90">
                  <CheckCircle2 size={13} className="text-[#D6B25E]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <a
                href="#book-now"
                className="inline-flex items-center gap-2 bg-[#D6B25E] hover:bg-[#c9a350] text-[#0A292F] px-8 py-3.5 rounded-full text-xs font-bold tracking-widest uppercase transition-all shadow-lg hover:scale-105"
              >
                <span>Render Your Digital Arc</span>
                <ArrowRight size={13} />
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
