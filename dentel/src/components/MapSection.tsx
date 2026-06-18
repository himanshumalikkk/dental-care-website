import { MapPin, Clock, Phone, Mail, Navigation, MessageSquare, AlertCircle } from "lucide-react";

export default function MapSection() {
  const openingHours = [
    { day: "Monday - Thursday", hours: "08:00 - 20:00", label: "Late Clinics active" },
    { day: "Friday", hours: "08:00 - 18:00", label: "Standard Clinic" },
    { day: "Saturday", hours: "09:00 - 16:00", label: "By Appointment only" },
    { day: "Sunday", hours: "09:00 - 13:00", label: "Emergency Slots ONLY" }
  ];

  const travelGuides = [
    { type: "DART (Train)", note: "Pearse Station is a 4-minute walk to Merrion Square." },
    { type: "Dublin Bus", note: "Lines 26, 44, 120 and 145 halt directly at the Park gates." },
    { type: "Parking", note: "On-street pay and display parking surrounding Merrion Square." }
  ];

  return (
    <section id="contact" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* HEADER BLOCK */}
        <div className="max-w-xl text-left space-y-3 mb-16">
          <span className="text-[10px] text-luxury tracking-[0.25em] font-mono font-bold uppercase block">
            VISIT OUR BOUTIQUE PRACTICE
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-primary tracking-tight leading-tight">
            Connect & Locate Us in Dublin 2
          </h2>
          <div className="w-12 h-[2px] bg-accent mt-3"></div>
        </div>

        {/* DETAILS GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* LEFT: OPENING HOURS & LOCAL ADVENTURE PLOTS */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-8 text-left">
            
            {/* Opening Hours list */}
            <div className="space-y-4">
              <h3 className="text-xs font-mono tracking-wider text-primary uppercase font-bold flex items-center gap-2">
                <Clock size={14} className="text-luxury" />
                <span>Opening Hours (Dublin Time)</span>
              </h3>
              
              <div className="space-y-3">
                {openingHours.map((oh) => (
                  <div key={oh.day} className="flex justify-between items-center py-2.5 border-b border-primary/5">
                    <div>
                      <span className="text-xs font-semibold text-primary block">{oh.day}</span>
                      <span className="text-[10px] text-dark/40 font-mono tracking-wide">{oh.label}</span>
                    </div>
                    <span className="text-xs font-mono font-semibold text-primary">{oh.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Travel Directions */}
            <div className="space-y-4 pt-4 border-t border-primary/10">
              <h3 className="text-xs font-mono tracking-wider text-primary uppercase font-bold flex items-center gap-2">
                <Navigation size={14} className="text-accent" />
                <span>Suburban Travel Directions</span>
              </h3>
              <div className="space-y-2">
                {travelGuides.map((guide) => (
                  <p key={guide.type} className="text-xs text-dark/75 leading-relaxed font-light">
                    <strong className="font-semibold text-primary">{guide.type}:</strong> {guide.note}
                  </p>
                ))}
              </div>
            </div>

            {/* Direct Clinical contacts */}
            <div className="space-y-3 pt-6 border-t border-primary/10">
              <a 
                href="mailto:care@dentalcare.ie" 
                className="flex items-center gap-3 text-xs text-dark/70 hover:text-primary transition-all duration-200"
              >
                <Mail size={14} className="text-luxury" />
                <span>care@dentalcare.ie</span>
              </a>
              <div className="flex items-center gap-3 text-xs text-dark/70">
                <MapPin size={14} className="text-accent shrink-0" />
                <span>14 Merrion Square S, Dublin 2, D02 YX88</span>
              </div>
            </div>

          </div>

          {/* MIDDLE COLUMN: MAP REPRESENTATION (PREMIUM STYLIZATION) */}
          <div className="lg:col-span-8 flex flex-col justify-between">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl h-full min-h-[350px] border border-primary/5 bg-[#dfdfdf] group">
              
              {/* Elegant Styled Leaflet/Simulation Map Container */}
              <iframe
                title="Dental Care Studio Merrion Square Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2382.0287114686944!2d-6.2520625999999995!3d53.3392372!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48670e95ab8f07af%3A0xe67fb045c786ad17!2s14%20Merrion%20Square%20S%2C%20Dublin%2C%20D02%20YX88!5e0!3m2!1sen!2sie!4v1718532050000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1"
                className="w-full h-full min-h-[350px] border-0 select-none grayscale contrast-125"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer"
              ></iframe>

              {/* Float address tag */}
              <div className="absolute top-4 left-4 bg-primary text-cream p-5 rounded-2xl border border-luxury/20 shadow-2xl max-w-xs text-left hidden sm:block">
                <span className="text-[8px] text-luxury uppercase font-mono tracking-widest block font-bold">PHYSICAL BOUTIQUE CLINIC</span>
                <span className="text-sm font-serif font-semibold mt-1 block">Dental Care Studio</span>
                <p className="text-[11px] text-cream/70 leading-relaxed font-light mt-1.5">
                  14 Merrion Square S, Dublin 2, Ireland <br />
                  <span className="font-mono text-[10px] text-accent block mt-1">D02 YX88</span>
                </p>
                <a 
                  href="https://maps.google.com/?q=14+Merrion+Square+S,+Dublin+2" 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 mt-4 text-[10px] text-luxury font-bold uppercase tracking-wider hover:text-accent transition-colors"
                >
                  <Navigation size={10} />
                  <span>Launch Google Navigation</span>
                </a>
              </div>

              {/* Floating Emergency Box */}
              <div className="absolute bottom-4 right-4 max-w-sm bg-cream/90 backdrop-blur-md p-4 rounded-2xl border border-white/40 shadow-lg flex items-start gap-3 text-left">
                <div className="p-2 rounded-xl bg-red-550/10 text-rose-600 bg-rose-50 border border-rose-100 mt-0.5 shrink-0">
                  <AlertCircle size={15} />
                </div>
                <div>
                  <h4 className="text-[11px] font-bold text-rose-700 uppercase font-mono tracking-wider">Same-Day Emergency Relief</h4>
                  <p className="text-[10px] text-dark/70 leading-normal mt-0.5">
                    We offer dedicated emergency dental procedures. Register right away if facing teeth fractures or severe active dental pain.
                  </p>
                  <div className="mt-2.5 flex gap-3">
                    <a href="tel:+35319023400" className="text-[10px] font-mono font-bold text-primary hover:text-accent pointer-events-auto">Call direct: 01 902 3400</a>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
