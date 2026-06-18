import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FAQS_DATA } from "../types";
import { HelpCircle, ChevronDown, ShieldCheck } from "lucide-react";

export default function FAQ() {
  const [openFAQId, setOpenFAQId] = useState<string | null>("faq-1"); // Open PRSI faq by default
  const [activeCategory, setActiveCategory] = useState<"all" | "cosmetic" | "finance" | "medical">("all");

  const toggleFAQ = (id: string) => {
    setOpenFAQId(prev => (prev === id ? null : id));
  };

  // Tag categorization for clean UI segmentation
  const categories = [
    { id: "all", label: "All Questions" },
    { id: "cosmetic", label: "Aesthetic & Braces" },
    { id: "finance", label: "PRSI & Tax Credits" },
    { id: "medical", label: "Clinical Safety & Pain" }
  ];

  // Map FAQ categorizations dynamically
  const filteredFAQs = FAQS_DATA.filter((faq) => {
    if (activeCategory === "all") return true;
    if (activeCategory === "cosmetic") return ["Cosmetic", "Invisalign"].includes(faq.category);
    if (activeCategory === "finance") return ["General", "Finances"].includes(faq.category);
    if (activeCategory === "medical") return ["Implants", "Emergency"].includes(faq.category);
    return true;
  });

  return (
    <section id="faq" className="py-20 bg-white relative overflow-hidden">
      {/* Background radial elements */}
      <div className="absolute top-[30%] left-[-10%] w-[35%] h-[35%] rounded-full bg-accent/5 blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[10px] text-luxury tracking-[0.25em] font-mono font-bold uppercase block mb-3">
            YOUR PATIENT RIGHTS & FAQS
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-primary tracking-tight">
            Patient Inquiry Database
          </h2>
          <p className="text-xs sm:text-sm text-dark/70 font-light mt-2 max-w-lg mx-auto">
            Review detailed answers relating to treatment timelines, claimable taxation relief, and government PRSI dental schemes.
          </p>
          <div className="w-12 h-[2px] bg-accent mx-auto mt-4"></div>
        </div>

        {/* CATEGORY TRIGGER BUTTONS */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-4 py-2 text-[11px] font-semibold tracking-wider uppercase rounded-full border transition-all duration-300 pointer-events-auto cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-primary text-cream border-primary shadow-sm"
                  : "bg-cream text-dark/60 hover:text-primary border-primary/5"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* ACCORDION PILES */}
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {filteredFAQs.map((faq) => {
              const isOpen = openFAQId === faq.id;
              return (
                <motion.div
                  layout
                  key={faq.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="bg-secondary/40 border border-primary/5 rounded-2xl overflow-hidden hover:border-luxury/20 transition-colors duration-300"
                >
                  {/* Trigger Header */}
                  <button
                    onClick={() => toggleFAQ(faq.id)}
                    className="w-full flex items-center justify-between p-5 text-left pointer-events-auto cursor-pointer transition-colors duration-300"
                    aria-expanded={isOpen}
                    id={`faq-trigger-${faq.id}`}
                  >
                    <div className="flex items-center gap-3 pr-4">
                      <HelpCircle size={15} className="text-accent shrink-0" />
                      <h3 className="text-xs sm:text-sm font-serif font-bold text-primary">
                        {faq.question}
                      </h3>
                    </div>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-primary/40 group-hover:text-primary shrink-0"
                    >
                      <ChevronDown size={15} className="text-primary hover:text-luxury" />
                    </motion.div>
                  </button>

                  {/* Expandable Slide Wrapper */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="px-5 pb-5 pt-1 text-xs text-dark/75 font-light leading-relaxed border-t border-primary/5 bg-white/50">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* ACCENT NOTES ON PRSI BENEFITS */}
        <div className="mt-12 p-4 bg-primary/5 rounded-2xl border border-primary/10 flex items-center justify-center gap-2.5">
          <ShieldCheck size={14} className="text-accent" />
          <span className="text-[10px] sm:text-xs text-primary font-medium">
            Entitled to social welfare? Provide your <strong className="text-luxury">PPS Number</strong> when booking to instantly claim your Treatment Benefit allowances.
          </span>
        </div>

      </div>
    </section>
  );
}
