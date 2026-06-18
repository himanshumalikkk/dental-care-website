import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Calendar, 
  Phone, 
  MessageCircle, 
  ShieldCheck, 
  Sparkles, 
  X, 
  CheckCircle,
  HelpCircle
} from "lucide-react";
import { SERVICES_DATA } from "../types";

interface BookingFormProps {
  isModal?: boolean;
  onClose?: () => void;
}

export default function BookingForm({ isModal = false, onClose }: BookingFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    treatment: "cosmetic",
    ppsNumber: "",
    hasPrsi: false,
    preferredDate: "",
    notes: ""
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate high-contrast production safe lead integration
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      // reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        treatment: "cosmetic",
        ppsNumber: "",
        hasPrsi: false,
        preferredDate: "",
        notes: ""
      });
    }, 1200);
  };

  const formContent = (
    <div className={`space-y-6 ${isSubmitted ? "text-center py-10" : "text-left"}`}>
      <AnimatePresence mode="wait">
        {isSubmitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-4"
          >
            <div className="h-16 w-16 bg-accent/10 border border-accent/20 rounded-full flex items-center justify-center mx-auto text-accent">
              <CheckCircle size={32} />
            </div>
            <h3 className="text-xl font-serif text-primary">Go raibh maith agat!</h3>
            <span className="text-[9px] text-dark/40 font-mono block uppercase">Dental Care Clinical Registrar Ref: #DENTALCARE-LN-886</span>
            <p className="text-xs sm:text-sm text-dark/75 leading-relaxed font-light">
              We have securely received your aesthetic booking request. <br />
              <strong>Dr. Adrian's clinical advisers</strong> will contact you via phone or mail within <strong>2 clinic hours</strong> to confirm your slot.
            </p>
            <div className="pt-4 border-t border-primary/5 mt-4">
              <p className="text-[10px] text-dark/50">Need immediate emergency advice?</p>
              <a href="tel:+35319023400" className="text-xs font-mono font-semibold text-primary block mt-1 hover:text-accent">
                Call Dublin Direct: 01 902 3400
              </a>
            </div>
            {isModal && (
              <button
                onClick={onClose}
                className="mt-6 px-6 py-2.5 bg-primary text-cream rounded-full text-xs font-semibold cursor-pointer pointer-events-auto"
              >
                Close Panel
              </button>
            )}
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* NAME FIELD */}
            <div>
              <label htmlFor="booking-name" className="text-[10px] text-dark/50 uppercase font-mono tracking-wider block mb-1.5 font-bold">
                Your Full Name *
              </label>
              <input
                type="text"
                id="booking-name"
                required
                placeholder="e.g. Liam Ó Briain"
                className="w-full bg-secondary border border-primary/10 rounded-xl px-4 py-3 text-xs text-primary focus:outline-none focus:border-luxury focus:bg-white transition-all duration-300"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            {/* EMAIL AND PHONE GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="booking-email" className="text-[10px] text-dark/50 uppercase font-mono tracking-wider block mb-1.5 font-bold">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="booking-email"
                  required
                  placeholder="e.g. liam@domain.ie"
                  className="w-full bg-secondary border border-primary/10 rounded-xl px-4 py-3 text-xs text-primary focus:outline-none focus:border-luxury focus:bg-white transition-all duration-300"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div>
                <label htmlFor="booking-phone" className="text-[10px] text-dark/50 uppercase font-mono tracking-wider block mb-1.5 font-bold">
                  Irish Contact No *
                </label>
                <input
                  type="tel"
                  id="booking-phone"
                  required
                  placeholder="e.g. 087 123 4567"
                  className="w-full bg-secondary border border-primary/10 rounded-xl px-4 py-3 text-xs text-primary focus:outline-none focus:border-luxury focus:bg-white transition-all duration-300"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
            </div>

            {/* TREATMENT SELECTION AND PREFERRED DATE */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="booking-treatment" className="text-[10px] text-dark/50 uppercase font-mono tracking-wider block mb-1.5 font-bold">
                  Clinical Concern
                </label>
                <select
                  id="booking-treatment"
                  className="w-full bg-secondary border border-primary/10 rounded-xl px-4 py-3 text-xs text-primary focus:outline-none focus:border-luxury focus:bg-white cursor-pointer transition-all duration-300"
                  value={formData.treatment}
                  onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
                >
                  {SERVICES_DATA.map((srv) => (
                    <option key={srv.id} value={srv.id}>
                      {srv.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="booking-date" className="text-[10px] text-dark/50 uppercase font-mono tracking-wider block mb-1.5 font-bold">
                  Preferred Date
                </label>
                <input
                  type="date"
                  id="booking-date"
                  className="w-full bg-secondary border border-primary/10 rounded-xl px-4 py-2.5 text-xs text-primary focus:outline-none focus:border-luxury focus:bg-white cursor-pointer transition-all duration-300"
                  value={formData.preferredDate}
                  onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                />
              </div>
            </div>

            {/* PRSI CHECKBOX DYNAMIC COMPILER */}
            <div className="p-3.5 bg-[#4bb6a5]/5 border border-[#4bb6a5]/10 rounded-xl">
              <label className="flex items-start gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  className="h-4 w-4 text-accent border-primary/30 rounded focus:ring-accent mt-0.5"
                  checked={formData.hasPrsi}
                  onChange={(e) => setFormData({ ...formData, hasPrsi: e.target.checked })}
                />
                <span className="text-[11px] text-[#2c776b] font-medium leading-relaxed">
                  I plan to claim PRSI Scheme treatment benefits (one subsidized clean/free checkup per year).
                </span>
              </label>

              <AnimatePresence>
                {formData.hasPrsi && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-3.5 border-t border-[#4bb6a5]/15 pt-3 space-y-2"
                  >
                    <label htmlFor="booking-pps" className="text-[9px] text-[#2c776b] uppercase font-mono font-bold block">
                      Irish PPS No (Optional - for instant eligibility confirmation)
                    </label>
                    <input
                      type="text"
                      id="booking-pps"
                      placeholder="e.g. 1234567A"
                      className="w-full bg-white/70 border border-[#4bb6a5]/20 rounded-lg px-3 py-2 text-[11px] text-primary focus:outline-none focus:border-accent"
                      value={formData.ppsNumber}
                      onChange={(e) => setFormData({ ...formData, ppsNumber: e.target.value })}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* OPTIONAL NOTES */}
            <div>
              <label htmlFor="booking-notes" className="text-[10px] text-dark/50 uppercase font-mono tracking-wider block mb-1.5 font-bold">
                Clinical Details or Inquiries
              </label>
              <textarea
                id="booking-notes"
                placeholder="Explain what goals you wish to achieve (Veneers, dental implants assessment, general diagnostics)..."
                rows={3}
                className="w-full bg-secondary border border-primary/10 rounded-xl px-4 py-3 text-xs text-primary focus:outline-none focus:border-luxury focus:bg-white resize-none transition-all duration-300"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              />
            </div>

            {/* SUBMIT BUTTON */}
            <motion.button
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isSubmitting}
              className={`w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/95 text-cream font-semibold py-4 rounded-full shadow-lg transition-all duration-300 pointer-events-auto cursor-pointer text-xs ${
                isSubmitting ? "opacity-50 cursor-wait" : ""
              }`}
              id="booking-submit-btn"
            >
              <Calendar size={14} className="text-luxury" />
              <span>{isSubmitting ? "Routing Security Protocol..." : "Secure My Diagnostic Consultation"}</span>
            </motion.button>
          </form>
        )}
      </AnimatePresence>
    </div>
  );

  if (isModal) {
    return (
      <AnimatePresence>
        <div className="fixed inset-0 z-[100] flex justify-end bg-dark/40 backdrop-blur-sm" id="booking-modal-overlay">
          {/* Dismiss Click Container */}
          <div className="flex-1" onClick={onClose} />
          
          {/* Drawer Body Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            className="w-full max-w-md bg-cream shadow-2xl h-full flex flex-col border-l border-primary/5"
            onClick={(e) => e.stopPropagation()}
            id="booking-modal-drawer"
          >
            {/* Header */}
            <div className="p-6 border-b border-primary/10 bg-primary text-cream flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-luxury animate-pulse" />
                <div>
                  <span className="text-[8px] tracking-[0.2em] font-mono text-luxury uppercase font-bold">Secure Patient Portal</span>
                  <h3 className="font-serif text-md text-cream">Appointment Schedule</h3>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 text-cream/70 hover:text-cream bg-white/10 hover:bg-white/20 rounded-full transition-colors duration-200 pointer-events-auto cursor-pointer"
                id="booking-modal-close"
              >
                <X size={15} />
              </button>
            </div>

            {/* Scrollable Form Body */}
            <div className="flex-1 overflow-y-auto p-6" id="booking-modal-form-wrap">
              {formContent}
            </div>

            {/* Sticky Foot */}
            <div className="p-6 border-t border-primary/10 bg-secondary/40 flex items-center justify-center gap-1.5 text-[10px] text-dark/40 font-semibold">
              <ShieldCheck size={12} className="text-accent" />
              <span>Secured with SSL Standard clinic confidentiality compliance</span>
            </div>
          </motion.div>
        </div>
      </AnimatePresence>
    );
  }

  // STANDARD IN-PAGE LAYOUT
  return (
    <div className="bg-cream rounded-3xl p-6 sm:p-8 shadow-xl border border-primary/5 text-left relative overflow-hidden" id="inpage-booking-card">
      <div className="flex items-center gap-2 mb-6 border-b border-primary/5 pb-4">
        <Sparkles size={16} className="text-luxury" />
        <h3 className="font-serif text-lg text-primary">Inquire About Treatment</h3>
      </div>
      {formContent}
    </div>
  );
}
