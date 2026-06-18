/**
 * Dental Care Studio - Types and Structured Premium Data
 */

export interface Service {
  id: string;
  title: string;
  seoTag: string; // Tailored SEO tag like "Dental Implants Ireland"
  shortDescription: string;
  fullDescription: string;
  priceStart: string;
  duration: string;
  benefits: string[];
  iconName: string; // maps to lucide-react names
  isPremium: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  treatment: string;
  text: string;
  rating: number;
  date: string;
}

export interface BeforeAfterCase {
  id: string;
  title: string;
  category: string;
  beforeUrl: string;
  afterUrl: string;
  dentist: string;
  description: string;
  duration: string;
  difficulty: "Orthodontic" | "Cosmetic Restoration" | "Surgical & Restorative";
}

export interface TechHighlight {
  id: string;
  title: string;
  description: string;
  benefit: string;
  iconName: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

// PREMIUM DATASETS
export const SERVICES_DATA: Service[] = [
  {
    id: "cosmetic",
    title: "Cosmetic Dentistry",
    seoTag: "Cosmetic Dentist Ireland",
    shortDescription: "Bespoke smile redesigns combining porcelain veneers, composite bonding, and artistic artistry.",
    fullDescription: "Our bespoke cosmetic smile makeovers combine high-performance dental ceramics, state-of-the-art digital design, and Dr. Adrian Ward's hand-finished artistry to achieve a completely natural, high-contrast, beautiful aesthetic.",
    priceStart: "€850",
    duration: "2 - 3 visits",
    benefits: ["Bespoke ultra-thin porcelain veneers", "Digital Smile Design mockups preview", "Completely custom shade-matching & texturing"],
    iconName: "Sparkles",
    isPremium: true
  },
  {
    id: "implants",
    title: "Dental Implants",
    seoTag: "Dental Implants Ireland",
    shortDescription: "Permanent, medically secure titanium roots restoring both aesthetic beauty and functional strength.",
    fullDescription: "Replace missing teeth permanently with Nobel Biocare gold-standard titanium implants. Engineered for life, placed with high-precision 3D computer surgical guidance, and crowned with hand-finished, premium porcelain.",
    priceStart: "€1,850",
    duration: "3 - 6 months",
    benefits: ["Fully certified implantologists", "Internal 3D CT bone scanning", "High stability, life-long durability"],
    iconName: "ShieldCheck",
    isPremium: true
  },
  {
    id: "invisalign",
    title: "Invisalign aligners",
    seoTag: "Invisalign Ireland",
    shortDescription: "Discreet clear aligners to safely correct tooth crowdings, rotations, and bite alignment.",
    fullDescription: "Align your smile comfortably and invisibly without metal brackets. Using the custom iTero 3D structural scanner, we simulate your complete, gorgeous smile roadmap on your very first consultation appointment.",
    priceStart: "€2,950",
    duration: "6 - 18 months",
    benefits: ["Completely near-invisible alignment", "Removable for optimal daily hygiene", "Weekly progress via remote app scanning"],
    iconName: "Maximize2",
    isPremium: true
  },
  {
    id: "whitening",
    title: "Teeth Whitening",
    seoTag: "Teeth Whitening Dublin",
    shortDescription: "Dental Care Signature laser clinic treatments and premium custom boutique overnight home kits.",
    fullDescription: "Achieve up to 8 shades of certified whitening with Philips Zoom WhiteSpeed clinical therapy, boosted by post-care luxury desensitizers and handcrafted boutique maintenance trays for long-lasting brilliance.",
    priceStart: "€320",
    duration: "1 - 2 weeks",
    benefits: ["Immediate same-day results in-chair", "Zero structural enamel damage", "Includes custom boutique take-home kits"],
    iconName: "Sun",
    isPremium: false
  },
  {
    id: "emergency",
    title: "Emergency Dental Care",
    seoTag: "Emergency Dentist Ireland",
    shortDescription: "Immediate, same-day surgical and palliative relief for active toothaches, trauma, or lost crowns.",
    fullDescription: "We guarantee priority same-day emergency appointments for individuals facing dental pain, broken restorations, or dental accidents in Dublin. Dedicated emergency suite for immediate state-of-the-art pain relief.",
    priceStart: "€110",
    duration: "Same day relief",
    benefits: ["Guaranteed same-day bookings", "State-of-the-art microscopic diagnostics", "Immediate pain relief therapy options"],
    iconName: "Clock",
    isPremium: false
  },
  {
    id: "general",
    title: "General Dentistry",
    seoTag: "Dentist in Ireland",
    shortDescription: "Advanced diagnostics, pristine preventative scaling, hygiene treatments, and premium direct fillings.",
    fullDescription: "Exceptional preventive care starting with 4K-macro intraoral diagnostics, gentle plaque/calculus ultrasonic cleanings, risk assessment, and biological BPA-free composite restorations matching your teeth perfectly.",
    priceStart: "€95",
    duration: "45 minutes",
    benefits: ["Guided Biofilm hygiene therapies", "Zero mercury composite materials", "State-of-the-art digital dental X-rays"],
    iconName: "HeartPulse",
    isPremium: false
  },
  {
    id: "root-canal",
    title: "Root Canal Treatment",
    seoTag: "Endodontics Ireland",
    shortDescription: "Gentle microscopic root therapy to save damaged dental structures and eliminate infection.",
    fullDescription: "Under clinical diagnostic microscopes, we safely access, cleanse, and seal compromised tooth pulp cavities. Fully pain-free under advanced localized numbing with a success rate exceeding 97%.",
    priceStart: "€450",
    duration: "1 - 2 sessions",
    benefits: ["High-power surgical microscope accuracy", "Ultrasonic root canal disinfection", "Pain-free advanced numbing block"],
    iconName: "Activity",
    isPremium: false
  },
  {
    id: "childrens",
    title: "Children's Dentistry",
    seoTag: "Paediatric Dentist Dublin",
    shortDescription: "A gentle, anxiety-free framework to support lifelong healthy dental habits for our youngest patients.",
    fullDescription: "Fostering positive, joyful relationships with dentistry. We provide playful explanatory checkups, protective high-flow fluoride sealants, and early guidance to keep pediatric teeth strong and aligned.",
    priceStart: "€75",
    duration: "30 minutes",
    benefits: ["Extremely gentle, stress-free touch", "Myofunctional growth assessments", "Fun, educational interactive hygiene tips"],
    iconName: "Smile",
    isPremium: false
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "t1",
    name: "Sinéad MacNamara",
    location: "Dublin 4, Ireland",
    treatment: "Full Ceramic Veneers",
    text: "Dr. Adrian completely transformed my smile. From our very first 3D mockup consultation to the final appointment, the care was absolutely world-class. It looks completely natural, and I have found confidence I never knew I lacked. The Scandinavian clinic is breathtakingly peaceful.",
    rating: 5,
    date: "May 2026"
  },
  {
    id: "t2",
    name: "Ciarán Fitzgerald",
    location: "Kildare, Ireland",
    treatment: "Dental Implants & Crown Reconstruction",
    text: "Losing a front tooth in a sports accident was terrifying. Dental Care treated me like family. The titanium implant was guided by 3D software and was completely pain-free. Looking at my reflection today, even I cannot tell which tooth is the implant. Absolutely brilliant team.",
    rating: 5,
    date: "April 2026"
  },
  {
    id: "t3",
    name: "Aoife O'Reilly",
    location: "Dublin City Centre",
    treatment: "Invisalign Aligners",
    text: "I was extremely self-conscious about my crowded lower teeth but didn't want adult metal braces. Invisalign at Dental Care was incredibly smooth. They mapped my entire progress out within an app and the aligners were virtually invisible. Truly professional design from start to finish.",
    rating: 5,
    date: "June 2026"
  },
  {
    id: "t4",
    name: "Dr. Declan Murphy",
    location: "Dalkey, South Dublin",
    treatment: "Cosmetic Bonding & Whitening",
    text: "As a medical professional, I am highly critical of clinical environments. Dental Care is exceptional. Their equipment matches the highest European standard, their clinical hygiene is flawless, and the aesthetic eye of Dr. Adrian is unmatched. Easily Ireland's finest dental practice.",
    rating: 5,
    date: "June 2026"
  }
];

export const TECH_HIGHLIGHTS: TechHighlight[] = [
  {
    id: "tech-scan",
    title: "iTero 5D Digital Aligner Scanners",
    description: "Replaces traditional goopy mouth impressions with a neat 6,000-frame-per-second laser map.",
    benefit: "Perfect dimensional accuracy for Invisalign and zero physical gag reflex of standard mold trays.",
    iconName: "Focus"
  },
  {
    id: "tech-micro",
    title: "High-Power Leica Endodontic Microscopes",
    description: "Enables clinical visual magnification up to 25x with hyper-focused cold LED fiber illumination.",
    benefit: "Guarantees root canals are resolved with micron-level precision, saving fragile natural structures.",
    iconName: "Eye"
  },
  {
    id: "tech-3d",
    title: "Cone Beam 3D CT Imaging",
    description: "Ultra-low-dose structural radiation that renders complete 3D skull bone maps in 12 seconds.",
    benefit: "Enables our dental surgeons to safely plan implant angles away from dental nerves, ensuring total clinical safety.",
    iconName: "Layers"
  },
  {
    id: "tech-pain",
    title: "Wand™ Computer-Controlled Anesthesia",
    description: "Injects clinical local aesthetics at a computerized rate matched to cellular pressure absorption.",
    benefit: "Enables completely painless, local single-tooth anesthetization without standard needle anxieties.",
    iconName: "Zap"
  }
];

export const FAQS_DATA: FAQItem[] = [
  {
    id: "faq-1",
    category: "General",
    question: "Do you accept PRSI dental treatment benefits?",
    answer: "Yes, absolutely! Under the Department of Social Protection's Treatment Benefit Scheme, qualified Irish residents (with PRSI contributions) are entitled to one free primary dental examination per calendar year, as well as a subsidized scale-and-polish hygiene clean for just €15."
  },
  {
    id: "faq-2",
    category: "Implants",
    question: "What is the average timeline for titanium dental implants?",
    answer: "Typically, implant procedures have two key stages. Stage one involves the high-precision surgical placement of the titanium implant anchor, which takes 45-60 minutes under local anesthesia. Afterward, we allow 10 to 14 weeks for the implant to safely osseointegrate with your jaw bone. Stage two is the placement of your handmade, bespoke ceramic crown. From start to completion, it spans roughly 3 to 5 months."
  },
  {
    id: "faq-3",
    category: "Cosmetic",
    question: "Are porcelain veneers permanent and will they stain?",
    answer: "Porcelain veneers are highly durable, bespoke dental restorations. The premium clinical-grade porcelain glass we utilize is entirely non-porous, meaning it is completely impervious to stains from coffee, red wine, or black tea. With excellent home flossing and bi-annual care, they are clinically proven to last 15 to 25 years safely."
  },
  {
    id: "faq-4",
    category: "Invisalign",
    question: "How long must I wear my Invisalign clear aligner trays each day?",
    answer: "To ensure your tooth movement roadmap progresses smoothly according to our digital 3D model calculations, you must wear your aligners for 20 to 22 hours per day. You only remove them when eating hot meals, drinking dark liquids, and performing your morning and evening teeth brushing routine."
  },
  {
    id: "faq-5",
    category: "Emergency",
    question: "How do same-day emergency dental appointments work?",
    answer: "We reserve dedicated emergency slots every single day. If you reside in Ireland or are visiting Dublin and suffer from severe pain, structural tooth trauma, or a lost crown, call our dedicated emergency line or use our website's emergency book tab immediately. We aim to take you in within 2 hours."
  },
  {
    id: "faq-6",
    category: "Finances",
    question: "What structured payment plans do you offer for high-end treatments?",
    answer: "We understand luxury healthcare can represent an investment. To ensure premium dentistry is accessible, we offer 0% APR interest-free monthly financing plans for treatments like Invisalign and dental implants, structured over 6 to 18 months. We also provide full MED 2 tax certification, allowing you to claim 20% tax back from Revenue Ireland on qualifying dental treatments."
  }
];
