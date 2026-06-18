import { useState, useRef, MouseEvent, TouchEvent } from "react";
import { motion } from "motion/react";
import { Sparkles, Calendar, Info, ShieldCheck, ArrowRightLeft } from "lucide-react";

interface CaseStudy {
  id: string;
  title: string;
  treatment: string;
  timeline: string;
  clinician: string;
  notes: string;
  med2Refund: string;
  afterImage: string;
  beforeFilter: string; // CSS Filter representation for interactive realism
}

export default function BeforeAfter() {
  const [activeCase, setActiveCase] = useState<string>("cosmetic");
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef<boolean>(false);

  const cases: CaseStudy[] = [
    {
      id: "cosmetic",
      title: "Porcelain Veneers & Artistic Shaping",
      treatment: "Full Ceramic veneers",
      timeline: "2 Visits",
      clinician: "Dr. Adrian Ward BDS NUI",
      notes: "Patient sought correction for micro-fractures, mild discoloration, and minor structural rotations. Preserves 95% of healthy enamel with ultra-thin porcelain bonding.",
      med2Refund: "€1,280 tax relief claimed",
      afterImage: "/images/perfect_smile_1781678041688.jpg",
      beforeFilter: "saturate(0.5) sepia(0.4) contrast(0.9) brightness(0.9) blur(0.5px)"
    },
    {
      id: "invisalign",
      title: "Invisalign® Clear Aligner Therapy",
      treatment: "Invisalign Advanced CLEAR",
      timeline: "9 Months",
      clinician: "Dr. Adrian Ward BDS NUI",
      notes: "Severe crowding of lower and upper arches resolved without complex bracket surgery. Digital simulation mapped with iTero 5D scanners.",
      med2Refund: "€790 tax relief claimed",
      afterImage: "/images/clear_aligner_smile_1781681237196.jpg",
      beforeFilter: "saturate(0.5) sepia(0.25) hue-rotate(-10deg) blur(0.5px)"
    },
    {
      id: "implant",
      title: "Anterior Missing Soft-Tissue Implant",
      treatment: "Nobel Biocare Titanium Implant",
      timeline: "4 Months",
      clinician: "Dr. Adrian Ward & Surgical Team",
      notes: "Traumatized left central incisor replaced utilizing fully computer-guided clinical titanium root placement, capped with high-translucency Zirconia crown.",
      med2Refund: "€1,640 tax relief claimed",
      afterImage: "/images/perfect_smile_1781678041688.jpg",
      beforeFilter: "contrast(0.7) brightness(0.7) grayscale(0.2) sepia(0.35) blur(1px)"
    }
  ];

  const currentCase = cases.find(c => c.id === activeCase) || cases[0];

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  return (
    <section id="gallery" className="py-20 bg-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* HEADER */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] text-luxury tracking-[0.25em] font-mono font-bold uppercase block mb-3">
            CLINICAL PROOF OF ARTISTRY
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-primary tracking-tight">
            Interactive Smile Customizations
          </h2>
          <p className="text-xs sm:text-sm text-dark/70 font-light mt-2 max-w-lg mx-auto">
            Drag the clinical needle slider to inspect actual diagnostic changes. We design tooth proportions to fit your biological facial axes.
          </p>
          <div className="w-12 h-[2px] bg-accent mx-auto mt-4"></div>
        </div>

        {/* COMPARISON AND STUDY METRIC BLOCKS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT INTERACTIVE COMPARISON DRAGGER */}
          <div className="lg:col-span-6 flex flex-col items-center">
            
            {/* INSTRUCTIONS ACCENT PIECE */}
            <div className="mb-4 flex items-center gap-2 bg-primary/5 px-4 py-2 rounded-full border border-primary/5 select-none animate-pulse">
              <ArrowRightLeft size={13} className="text-luxury" />
              <span className="text-[10px] font-mono text-primary font-bold uppercase tracking-wider">
                Hover, drag, or slide to peel back diagnostic states
              </span>
            </div>

            {/* INTUATIVE SLIDER CONTAINER */}
            <div 
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onTouchMove={handleTouchMove}
              className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-white/80 bg-secondary group select-none cursor-ew-resize"
            >
              {/* After State (Always underneath) */}
              <img
                src={currentCase.afterImage}
                alt="After medical treatment"
                className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 right-4 bg-primary text-cream px-3 py-1.5 rounded-lg text-[9px] font-mono tracking-wider uppercase font-bold z-20 shadow-md border border-luxury/20">
                Pristine After
              </div>

              {/* Before State (Clipped based on slider position) */}
              <div 
                className="absolute inset-0 overflow-hidden" 
                style={{ width: `${sliderPosition}%` }}
              >
                <img
                  src={currentCase.afterImage}
                  alt="Before medical treatment simulated diagnostic"
                  className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none max-w-none"
                  style={{ 
                    width: containerRef.current ? `${containerRef.current.getBoundingClientRect().width}px` : "100%",
                    height: containerRef.current ? `${containerRef.current.getBoundingClientRect().height}px` : "100%",
                    filter: currentCase.beforeFilter 
                  }}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-[#7a5c1e]/90 text-white px-3 py-1.5 rounded-lg text-[9px] font-mono tracking-wider uppercase font-bold z-20 shadow-md border border-white/20 whitespace-nowrap">
                  Diagnostic Before Case
                </div>
              </div>

              {/* Slider Controller Bar */}
              <div 
                className="absolute top-0 bottom-0 w-[2.5px] bg-luxury z-30 pointer-events-none shadow"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-primary border-2 border-luxury shadow-lg flex items-center justify-center">
                  <ArrowRightLeft size={12} className="text-luxury" />
                </div>
              </div>
            </div>

            {/* Case Picker under Slider */}
            <div className="flex gap-2.5 mt-8 w-full">
              {cases.map((cs) => (
                <button
                  key={cs.id}
                  onClick={() => {
                    setActiveCase(cs.id);
                    setSliderPosition(50); // reset slider to center on change
                  }}
                  className={`flex-1 text-center py-2.5 px-3 rounded-xl border text-[11px] font-semibold uppercase tracking-wider transition-all duration-300 pointer-events-auto cursor-pointer ${
                    activeCase === cs.id
                      ? "bg-primary text-cream border-primary shadow-md"
                      : "bg-white text-dark/65 hover:bg-secondary border-primary/5"
                  }`}
                >
                  {cs.title.split(" & ")[0]}
                </button>
              ))}
            </div>

          </div>

          {/* RIGHT CASE ANALYSIS CLINIC PANEL */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-primary/5 shadow-md space-y-6">
              
              <div className="flex justify-between items-start border-b border-primary/10 pb-4">
                <div>
                  <span className="text-[9px] text-[#A27B2B] uppercase font-mono font-bold tracking-widest block">CASE ARCHIVE REFERRAL</span>
                  <h3 className="text-lg sm:text-xl font-serif text-primary mt-1">{currentCase.title}</h3>
                </div>
                <div className="bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
                  <span className="text-[9px] text-accent font-mono font-bold uppercase">{currentCase.treatment}</span>
                </div>
              </div>

              {/* Clinical Description */}
              <p className="text-xs sm:text-sm text-dark/75 leading-relaxed font-light">
                {currentCase.notes}
              </p>

              {/* Structured Metadata Grid */}
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-3 bg-secondary rounded-xl border border-primary/5">
                  <span className="text-[9px] text-dark/40 uppercase block font-mono">Time-span achieved</span>
                  <span className="text-xs font-semibold text-primary inline-flex items-center gap-1.5 mt-0.5">
                    <Calendar size={12} className="text-accent" />
                    <span>{currentCase.timeline}</span>
                  </span>
                </div>

                <div className="p-3 bg-secondary rounded-xl border border-primary/5">
                  <span className="text-[9px] text-dark/40 uppercase block font-mono font-medium">HSE Irish Dental Code</span>
                  <span className="text-xs font-semibold text-luxury uppercase font-mono tracking-wider inline-flex items-center gap-1.5 mt-0.5">
                    <ShieldCheck size={12} className="text-luxury" />
                    <span>Reg-2026-OK</span>
                  </span>
                </div>
              </div>

              {/* Revenue Revenue Tax Credit callout */}
              <div className="p-4 bg-primary/5 rounded-xl border border-primary/10 flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <Info size={15} className="text-luxury" />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold text-primary uppercase font-mono tracking-wider">Claim 20% Back from Irish Revenue</h4>
                  <p className="text-[10px] text-dark/60 leading-normal mt-0.5">
                    This therapeutic restoration is fully qualified for Med 2 tax certificate relief. We manage all paperwork filing so you can claim back up to 20% (€{currentCase.id === "cosmetic" ? "340" : currentCase.id === "invisalign" ? "590" : "370"}).
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
