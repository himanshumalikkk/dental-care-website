import { ShieldCheck, ArrowUpCircle, MessageCircle, Phone, Clock, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const servicesLinks = [
    { name: "Cosmetic Dentistry", href: "#services" },
    { name: "Dental Implants Ireland", href: "#services" },
    { name: "Invisalign Ireland", href: "#services" },
    { name: "Teeth Whitening Dublin", href: "#services" },
    { name: "Emergency Dentist Ireland", href: "#services" },
    { name: "General Checkups", href: "#services" }
  ];

  const legalLinks = [
    { name: "Sitemap", href: "#" },
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
    { name: "GDPR Information", href: "#" },
    { name: "MED 2 Tax Forms", href: "https://www.revenue.ie/en/personal-tax-credits-reliefs-and-exemptions/health-and-care/health-expenses/qualifying-dental-treatments.aspx" }
  ];

  return (
    <footer className="bg-dark text-cream pt-20 pb-10 relative overflow-hidden text-left border-t border-white/5 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* BRAND AND FOOTER LINKS BLOCK */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/5">
          
          {/* BRAND COLUMN */}
          <div className="md:col-span-4 space-y-6">
            <a href="#" className="flex flex-col select-none inline-block">
              <div className="flex items-center gap-1.5">
                <span className="font-serif text-2xl tracking-widest text-[#FCFAF6] font-bold">
                  DENTAL CARE
                </span>
                <span className="h-4 w-[1px] bg-luxury/40"></span>
                <span className="text-[10px] text-luxury tracking-[0.25em] font-mono font-medium uppercase pt-0.5">
                  Studio
                </span>
              </div>
              <span className="text-[9px] text-[#FCFAF6]/50 tracking-wider font-sans mt-0.5">
                Dr. Adrian Ward BDS NUI
              </span>
            </a>
            
            <p className="text-xs text-cream/60 leading-relaxed font-light max-w-sm">
              Dublin's award-winning boutique practice delivering luxury, precision healthcare in an environment engineered from the ground up to reduce patient anxiety.
            </p>

            {/* DIRECT BOOKING PHONE CALLOUT */}
            <div className="space-y-2 pt-2">
              <a 
                href="tel:+35319023400" 
                className="flex items-center gap-2.5 text-xs text-luxury hover:text-accent font-semibold transition-colors font-mono"
              >
                <Phone size={13} className="text-accent" />
                <span>01 902 3400</span>
              </a>
              <p className="text-[10px] text-cream/40 leading-normal font-light">
                Registered Private Clinic: Merrion Square, Dublin 2, D02 YX88.
              </p>
            </div>
          </div>

          {/* QUICK LINKS FOR SEO SERVICES */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-mono tracking-wider text-luxury font-bold uppercase">Dental Care Practices</h4>
            <ul className="space-y-2.5">
              {servicesLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    className="text-xs text-cream/70 hover:text-white transition-colors block font-light"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CLINIC REGULATORY COMPLIANCE BLOCK */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-mono tracking-wider text-luxury font-bold uppercase">DCI & HSE Regulations</h4>
            <div className="space-y-3 font-light text-cream/70 text-xs leading-normal">
              <p>
                Irish Dental Council registration number <strong>Reg-45/09</strong>. Registered in Ireland under private aesthetics classification (Merrion Clinic Ltd).
              </p>
              <p>
                Authorized and certified by the Department of Social Protection to accept qualified <strong>PRSI Dental examination/subsidized cleans</strong>.
              </p>
            </div>
          </div>

          {/* LEGAL LINK PILES */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-xs font-mono tracking-wider text-luxury font-bold uppercase">Boutique Patient Index</h4>
            <ul className="space-y-2.5">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    target={link.name.includes("Revenue") ? "_blank" : undefined}
                    rel={link.name.includes("Revenue") ? "noopener noreferrer" : undefined}
                    className="text-xs text-cream/70 hover:text-white transition-colors block font-light"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* REGULATOR LOGO STRIP & TAX LAWS */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
            <div className="flex items-center gap-1.5 bg-white/5 py-1.5 px-3.5 rounded-lg border border-white/10 select-none">
              <ShieldCheck size={12} className="text-accent" />
              <span className="text-[10px] text-cream/70 font-mono tracking-wider font-semibold uppercase">
                GDPR Secure Compliance Locked
              </span>
            </div>
            <div className="flex items-center gap-1.5 bg-white/5 py-1.5 px-3.5 rounded-lg border border-white/10 select-none">
              <span className="text-[10px] text-luxury font-mono tracking-wider font-bold uppercase">
                Dental Council of Ireland Reg: 45/09
              </span>
            </div>
          </div>

          {/* BACK TO MASTER VIEW BUTTON */}
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 hover:text-[#D6B25E] text-cream/50 text-[10px] font-mono tracking-widest uppercase transition-colors pointer-events-auto cursor-pointer"
            id="footer-back-to-top"
          >
            <span>Retreat to Top</span>
            <ArrowUpCircle size={15} />
          </button>
        </div>

        {/* COPYRIGHT AND LEGAL BENCHMARK NOTES */}
        <div className="mt-12 pt-6 border-t border-white/5 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-cream/40 leading-normal font-light">
            © {currentYear} Dental Care Studio Ltd, Dublin. All Rights Reserved. Patient clinical photography is completely customized for Dublin healthcare demonstration standards.
          </p>
          <span className="text-[9px] text-[#A27B2B] font-mono tracking-wider uppercase font-semibold">
            Boutique Design Award Nomination Site
          </span>
        </div>

      </div>
    </footer>
  );
}
