import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Maximize2, X, Sparkles, Building2, UserCheck, Heart } from "lucide-react";

interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category: "clinic" | "patient" | "treatment";
  description: string;
  heightClass: string;
}

export default function MasonryGallery() {
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);
  const [filter, setFilter] = useState<"all" | "clinic" | "patient" | "treatment">("all");

  const items: GalleryItem[] = [
    {
      id: "1",
      src: "/images/luxury_dental_clinic_1781678013597.jpg",
      title: "The Reception & Concierge Desk",
      category: "clinic",
      description: "Designed following minimalist Scandinavian concepts to replace clinical anxiety with direct therapeutic luxury.",
      heightClass: "h-72 sm:h-[350px]"
    },
    {
      id: "2",
      src: "/images/perfect_smile_1781678041688.jpg",
      title: "Porcelain Restoration Results",
      category: "treatment",
      description: "Full arc smile redesign showcasing natural bio-mimicry, microscopic precision margins and highly polished glaze.",
      heightClass: "h-96 sm:h-[450px]"
    },
    {
      id: "3",
      src: "/images/clinic_surgery_interior_1781681199638.jpg",
      title: "State-of-the-Art Surgical Suite",
      category: "clinic",
      description: "Equipped with surgical lighting systems, negative pressure HEPA-filtration, and luxury dental loungers.",
      heightClass: "h-80 sm:h-[380px]"
    },
    {
      id: "4",
      src: "/images/patient_lounge_1781681772775.jpg",
      title: "Private VIP Patient Lounge",
      category: "patient",
      description: "An ultra-exclusive space where guests relax before consultations, enjoying artisan beverages and heated compression chairs.",
      heightClass: "h-96 sm:h-[420px]"
    },
    {
      id: "5",
      src: "/images/micro_dentistry_tech_1781681217507.jpg",
      title: "Micron-Level Leica Microscope",
      category: "treatment",
      description: "Used to inspect veneer preparation margins at up to 25x zoom for ultimate long-term structural bonding.",
      heightClass: "h-72 sm:h-[340px]"
    },
    {
      id: "6",
      src: "/images/clear_aligner_smile_1781681237196.jpg",
      title: "Orthodontic Harmony",
      category: "treatment",
      description: "A confident dental arc alignment utilizing invisible modern aligners, preserving active lifestyle aesthetics.",
      heightClass: "h-96 sm:h-[440px]"
    },
    {
      id: "7",
      src: "/images/dental_team_1781681792780.jpg",
      title: "Our Elite Consultation Team",
      category: "patient",
      description: "Dr. Adrian Ward BDS NUI accompanied by leading senior aesthetic hygienists during clinical smile setup trials.",
      heightClass: "h-80 sm:h-[365px]"
    },
    {
      id: "8",
      src: "/images/smile_transform_1781681810811.jpg",
      title: "Emotional Patient Liberation",
      category: "patient",
      description: "Capturing the raw joy and confident posture that follows a painless cosmetic dental reconstruction.",
      heightClass: "h-88 sm:h-[400px]"
    }
  ];

  const filteredItems = filter === "all" ? items : items.filter(item => item.category === filter);

  return (
    <section id="masonry-gallery" className="py-24 bg-[#0A292F] text-white relative overflow-hidden">
      {/* Background radial spotlights to match Dublin bespoke high tier layout */}
      <div className="absolute top-[30%] left-[-20%] w-[60%] h-[60%] rounded-full bg-[#4BB6A5]/10 blur-[160px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-20%] w-[50%] h-[50%] rounded-full bg-[#D6B25E]/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center space-y-12">
        
        {/* Section Header */}
        <div className="max-w-2xl mx-auto">
          <span className="text-[10px] text-[#4BB6A5] tracking-[0.3em] font-sans font-bold uppercase block mb-3">
            VISUAL PORTFOLIO & ARCHIVE
          </span>
          <h2 className="text-3xl sm:text-5xl font-sans font-extrabold tracking-tight uppercase">
            Dental Care <span className="text-[#D6B25E]">Showcase</span>
          </h2>
          <p className="text-xs sm:text-sm text-white/70 font-light mt-3">
            Browse high-resolution photographs illustrating our Dublin clinic premises, leading clinical instruments, and beautiful transformative smiles.
          </p>
          <div className="w-16 h-[2.5px] bg-[#D6B25E] mx-auto mt-4"></div>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap justify-center gap-2 max-w-lg mx-auto bg-[#071F24] p-1.5 rounded-full border border-white/5">
          {[
            { id: "all", label: "All Items" },
            { id: "clinic", label: "Clinic Spaces" },
            { id: "patient", label: "Patient Comfort" },
            { id: "treatment", label: "Medical Artistry" }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id as any)}
              className={`px-5 py-2.5 rounded-full text-[10px] text-xs font-bold uppercase tracking-widest transition-all cursor-pointer pointer-events-auto select-none ${
                filter === cat.id
                  ? "bg-[#D6B25E] text-[#0E3B43] shadow-md"
                  : "text-white/60 hover:text-white hover:bg-white/5"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Masonry Columns Layout */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6 [column-fill:_balance] max-w-7xl mx-auto pt-6 text-left">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className={`break-inside-avoid relative rounded-3xl overflow-hidden shadow-xl border border-white/10 bg-[#0E3B43] flex flex-col justify-end group cursor-pointer mb-6 ${item.heightClass}`}
                onClick={() => setSelectedPhoto(item)}
              >
                {/* Image */}
                <img
                  src={item.src}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-[4s]"
                  referrerPolicy="no-referrer"
                />

                {/* Gradient Masks */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A292F]/95 via-[#0A292F]/40 to-transparent pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#4BB6A5]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                {/* Content Overlay */}
                <div className="relative z-10 p-6 space-y-2 pointer-events-none">
                  {/* Category Pill */}
                  <span className="inline-flex items-center gap-1 bg-[#4BB6A5]/25 border border-[#4BB6A5]/40 text-[#4BB6A5] text-[9px] font-mono font-bold tracking-widest uppercase px-2.5 py-1 rounded-md">
                    {item.category === "clinic" && <Building2 size={10} />}
                    {item.category === "patient" && <UserCheck size={10} />}
                    {item.category === "treatment" && <Sparkles size={10} />}
                    <span>{item.category}</span>
                  </span>

                  <h3 className="text-sm font-serif font-bold text-white group-hover:text-[#D6B25E] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-[11px] text-white/70 leading-relaxed font-light line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {item.description}
                  </p>
                </div>

                {/* Top-Right Maximize Icon */}
                <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md border border-white/10 w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Maximize2 size={13} className="text-[#D6B25E]" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Infinite Image Dominated Callout Box */}
        <div className="bg-gradient-to-r from-[#0E3B43] to-[#0A292F] rounded-3xl p-8 sm:p-12 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-8 text-left mt-12 shadow-2xl relative overflow-hidden">
          <div className="absolute -bottom-8 -left-8 w-44 h-44 rounded-full bg-[#4BB6A5]/10 blur-xl pointer-events-none" />
          <div className="relative z-10 space-y-3 max-w-xl">
            <h3 className="text-xl sm:text-2xl font-serif text-white font-bold">
              Want to see our custom digital trials? 
            </h3>
            <p className="text-xs text-white/75 font-light leading-relaxed">
              We capture over 40 parameters of your facial harmony using multi-angle lookbooks before treating a single tooth. Experience fully aligned symmetry today.
            </p>
          </div>
          <a
            href="#book-now"
            className="relative z-10 shrink-0 bg-[#D6B25E] hover:bg-[#c39e4e] text-[#0A292F] px-8 py-3.5 rounded-full text-xs font-bold tracking-widest uppercase transition-all shadow-lg hover:scale-[1.03]"
          >
            Virtual Lab Consult ✦
          </a>
        </div>

      </div>

      {/* LIGHTBOX MODAL */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedPhoto(null)}
          >
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-6 right-6 text-white/60 hover:text-white bg-white/10 w-11 h-11 rounded-full flex items-center justify-center border border-white/10 cursor-pointer text-lg"
            >
              <X size={20} />
            </button>

            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full bg-[#0E3B43] rounded-3xl overflow-hidden border border-white/10 shadow-2xl flex flex-col md:grid md:grid-cols-12"
            >
              {/* Left Side: Photo */}
              <div className="md:col-span-7 h-64 sm:h-96 md:h-[500px] relative">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.title}
                  className="w-full h-full object-cover select-none"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Right Side: High-end Metadata & Details */}
              <div className="md:col-span-5 p-8 flex flex-col justify-between text-left space-y-6">
                <div className="space-y-4">
                  <span className="inline-flex items-center gap-1 bg-[#4BB6A5]/20 border border-[#4BB6A5]/30 text-[#4BB6A5] text-[10px] font-mono font-bold tracking-widest uppercase px-3 py-1 rounded-md">
                    {selectedPhoto.category === "clinic" && <Building2 size={11} />}
                    {selectedPhoto.category === "patient" && <UserCheck size={11} />}
                    {selectedPhoto.category === "treatment" && <Sparkles size={11} />}
                    <span>{selectedPhoto.category} Archive</span>
                  </span>

                  <h3 className="text-xl font-serif font-black text-white leading-tight">
                    {selectedPhoto.title}
                  </h3>

                  <div className="w-8 h-[2px] bg-[#D6B25E]" />

                  <p className="text-xs text-white/80 leading-relaxed font-light">
                    {selectedPhoto.description}
                  </p>
                </div>

                <div className="p-4 bg-[#0A292F] rounded-2xl border border-white/5 space-y-2">
                  <div className="flex justify-between text-[10px] font-mono tracking-wider text-white/50 uppercase">
                    <span>Clinical Lead</span>
                    <span className="text-[#D6B25E] font-bold">Approved</span>
                  </div>
                  <p className="text-[11px] text-white/90 font-medium">
                    Dr. Adrian Ward BDS NUI
                  </p>
                </div>

                <button
                  onClick={() => setSelectedPhoto(null)}
                  className="w-full bg-[#D6B25E] hover:bg-[#c9a350] text-[#0E3B43] py-3.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all"
                >
                  Return to Portfolio
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
