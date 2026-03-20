export interface BusinessHours {
  weekdays: string;
  saturday: string;
  sunday: string;
}

export interface Business {
  name: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  hours: BusinessHours;
}

export interface Branding {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  fontHeading: string;
  fontBody: string;
  logoPath: string;
}

export interface NavLink {
  label: string;
  href: string;
  isCTA?: boolean;
}

export interface Hero {
  headline: string;
  subheadline: string;
  ctaText: string;
  ctaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
}

export interface Service {
  name: string;
  description: string;
  price: string;
  duration: string;
  icon: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface About {
  headline: string;
  story: string[];
  mission: string;
  stats: Stat[];
}

export interface Testimonial {
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  category: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface ContactField {
  name: string;
  label: string;
  type: string;
  placeholder: string;
  required: boolean;
}

export interface SocialLink {
  platform: string;
  href: string;
  icon: string;
}

export interface LegalLink {
  label: string;
  href: string;
}

export interface Footer {
  tagline: string;
  socialLinks: SocialLink[];
  legalLinks: LegalLink[];
}

export interface SEO {
  title: string;
  description: string;
  keywords: string[];
  ogImage: string;
}

// ── NEW INTERFACES ──────────────────────────────────────────

export interface PricingTier {
  label: string;
  description: string;
  multiplier: number;
}

export interface PricingTiers {
  junior: PricingTier;
  senior: PricingTier;
  master: PricingTier;
}

export interface ServiceMenuItem {
  id: string;
  name: string;
  description: string;
  duration: number;
  juniorPrice: number;
  seniorPrice: number;
  masterPrice: number;
  popular?: boolean;
  addOns?: string[];
}

export interface ServiceMenuCategory {
  category: string;
  icon: string;
  color: string;
  services: ServiceMenuItem[];
}

export interface TeamMember {
  id: string;
  name: string;
  title: string;
  tier: 'junior' | 'senior' | 'master';
  bio: string;
  specialties: string[];
  photo: string;
  calendlyUrl?: string;
  instagram?: string;
  yearsExperience: number;
  featured: boolean;
}

export interface Transformation {
  id: string;
  beforeImage: string;
  afterImage: string;
  service: string;
  stylist: string;
  description: string;
  tags: string[];
}

export interface GiftCards {
  headline: string;
  subheadline: string;
  amounts: number[];
  customAmountMin: number;
  customAmountMax: number;
  description: string;
  features: string[];
  ctaText: string;
  terms: string;
}

export interface Booking {
  headline: string;
  subheadline: string;
  useCalendly: boolean;
  calendlyUrl: string;
  timeSlots: string[];
  advanceBookingDays: number;
  confirmationEmail: boolean;
}

export interface PageSeoItem {
  title: string;
  description: string;
  ogImage: string;
}

export interface PageSeo {
  home: PageSeoItem;
  services: PageSeoItem;
  booking: PageSeoItem;
  team: PageSeoItem;
  transformations: PageSeoItem;
  giftCards: PageSeoItem;
  about: PageSeoItem;
  contact: PageSeoItem;
}

export interface ManifestConfig {
  name: string;
  shortName: string;
  description: string;
  themeColor: string;
  backgroundColor: string;
}

export interface AnalyticsConfig {
  vercelAnalytics: boolean;
  plausibleDomain?: string;
}

export interface SiteConfig {
  business: Business;
  branding: Branding;
  navigation: NavLink[];
  hero: Hero;
  services: Service[];
  about: About;
  testimonials: Testimonial[];
  gallery: GalleryImage[];
  faq: FAQ[];
  contactFields: ContactField[];
  footer: Footer;
  seo: SEO;
  // New sections
  pricingTiers: PricingTiers;
  serviceMenu: ServiceMenuCategory[];
  team: TeamMember[];
  transformations: Transformation[];
  giftCards: GiftCards;
  booking: Booking;
  // SEO, manifest, analytics
  pageSeo: PageSeo;
  manifest: ManifestConfig;
  analytics: AnalyticsConfig;
}

export const siteConfig: SiteConfig = {
  business: {
    name: "Salon Niche",
    tagline: "Where Beauty Meets Innovation",
    phone: "(555) 123-4567",
    email: "hello@salonniche.com",
    address: "123 Luxe Boulevard, Beverly Hills, CA 90210",
    hours: {
      weekdays: "Mon–Fri: 9AM–7PM",
      saturday: "Sat: 9AM–6PM",
      sunday: "Sun: 11AM–5PM",
    },
  },
  branding: {
    primaryColor: "#00D4FF",
    secondaryColor: "#8B5CF6",
    accentColor: "#00FFD1",
    fontHeading: "Sora",
    fontBody: "Inter",
    logoPath: "/logo.svg",
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Team", href: "/team" },
    { label: "Transformations", href: "/transformations" },
    { label: "Gift Cards", href: "/gift-cards" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Book Now", href: "/booking", isCTA: true },
  ],
  hero: {
    headline: "Redefine Your Beauty",
    subheadline:
      "Premium salon experience crafted for the modern individual",
    ctaText: "Book Appointment",
    ctaLink: "/booking",
    secondaryCtaText: "Explore Services",
    secondaryCtaLink: "/services",
  },
  services: [
    {
      name: "Hair Styling",
      description:
        "Expert cuts and styles tailored to your unique facial structure and lifestyle. From classic to avant-garde, we bring your vision to life.",
      price: "From $85",
      duration: "60–90 min",
      icon: "✂️",
    },
    {
      name: "Color & Highlights",
      description:
        "Vibrant, long-lasting color crafted with premium professional products. Dimensional highlights that frame your face beautifully.",
      price: "From $120",
      duration: "90–150 min",
      icon: "🎨",
    },
    {
      name: "Balayage",
      description:
        "Hand-painted, sun-kissed color transitions that look effortlessly natural. Low-maintenance beauty with a high-fashion impact.",
      price: "From $180",
      duration: "120–180 min",
      icon: "🌟",
    },
    {
      name: "Keratin Treatment",
      description:
        "Frizz-free, silky smooth results that last up to 5 months. Transform unruly hair into a sleek, manageable masterpiece.",
      price: "From $250",
      duration: "120–180 min",
      icon: "💎",
    },
    {
      name: "Scalp Treatment",
      description:
        "Revitalizing scalp therapy using botanical extracts and advanced technology to restore balance, promote growth, and enhance shine.",
      price: "From $65",
      duration: "45–60 min",
      icon: "🌿",
    },
    {
      name: "Bridal Hair",
      description:
        "Flawless, long-lasting bridal styles that photograph beautifully and hold through your most important moments. Includes trial session.",
      price: "From $350",
      duration: "180–240 min",
      icon: "👑",
    },
  ],
  about: {
    headline: "Where Artistry Meets Innovation",
    story: [
      "Founded in 2014, Salon Niche was born from a singular vision: to create a space where cutting-edge technique meets personalized luxury. Our founder, a veteran of top Paris and New York ateliers, returned to Beverly Hills determined to redefine what a salon experience could be.",
      "Today, our team of award-winning stylists blend scientific precision with artistic intuition. We invest in continuous education, traveling globally to bring the latest innovations directly to our clients. Every visit is a journey — not just a service.",
    ],
    mission:
      "To empower every individual through transformative beauty experiences that celebrate their unique identity, using sustainable practices and the finest global innovations.",
    stats: [
      { value: "500+", label: "Satisfied Clients" },
      { value: "10+", label: "Years of Excellence" },
      { value: "15+", label: "Industry Awards" },
      { value: "5.0", label: "Star Rating" },
    ],
  },
  testimonials: [
    {
      name: "Sophia Reeves",
      role: "Fashion Editor",
      content:
        "Salon Niche transformed my hair completely. The balayage is absolutely breathtaking — exactly what I envisioned but even better. I won't go anywhere else.",
      rating: 5,
      avatar: "SR",
    },
    {
      name: "Marcus Chen",
      role: "Creative Director",
      content:
        "The attention to detail here is unmatched. My stylist understood my vision instantly and delivered results that surpassed every expectation. Pure artistry.",
      rating: 5,
      avatar: "MC",
    },
    {
      name: "Isabella Torres",
      role: "Model",
      content:
        "As someone whose hair is constantly under stress from photoshoots, finding Salon Niche was a game-changer. The keratin treatment gave me the most beautiful hair of my life.",
      rating: 5,
      avatar: "IT",
    },
    {
      name: "Natalie Kim",
      role: "Tech Entrepreneur",
      content:
        "I'm meticulous about everything — and Salon Niche meets that standard effortlessly. The experience is as premium as the results. Worth every penny.",
      rating: 5,
      avatar: "NK",
    },
    {
      name: "Alexia Fontaine",
      role: "Bride",
      content:
        "My bridal hair was absolutely perfect. They nailed the exact look I wanted, and it lasted the entire night. So many compliments — I felt like royalty.",
      rating: 5,
      avatar: "AF",
    },
  ],
  gallery: [
    {
      src: "https://picsum.photos/seed/salon1/600/800",
      alt: "Stunning balayage transformation",
      category: "Color",
    },
    {
      src: "https://picsum.photos/seed/salon2/600/600",
      alt: "Precision bob haircut",
      category: "Styling",
    },
    {
      src: "https://picsum.photos/seed/salon3/600/700",
      alt: "Vibrant highlights session",
      category: "Color",
    },
    {
      src: "https://picsum.photos/seed/salon4/600/500",
      alt: "Elegant bridal updo",
      category: "Bridal",
    },
    {
      src: "https://picsum.photos/seed/salon5/600/800",
      alt: "Keratin smoothing treatment",
      category: "Treatment",
    },
    {
      src: "https://picsum.photos/seed/salon6/600/600",
      alt: "Long layered waves",
      category: "Styling",
    },
    {
      src: "https://picsum.photos/seed/salon7/600/700",
      alt: "Blonde color melt",
      category: "Color",
    },
    {
      src: "https://picsum.photos/seed/salon8/600/600",
      alt: "Scalp treatment ritual",
      category: "Treatment",
    },
  ],
  faq: [
    {
      question: "How far in advance should I book an appointment?",
      answer:
        "We recommend booking at least 1–2 weeks in advance for standard services. For bridal packages and specialty color treatments, we suggest booking 4–6 weeks ahead to ensure your preferred stylist is available.",
    },
    {
      question: "What products do you use?",
      answer:
        "We exclusively use professional-grade, salon-only products from brands like Oribe, Kérastase, and Redken. All our color products are ammonia-optional and formulated to prioritize hair health alongside stunning results.",
    },
    {
      question: "Do you offer consultations before major services?",
      answer:
        "Absolutely. We offer complimentary 15-minute consultations for all new clients and for any major service like balayage, keratin treatment, or bridal hair. This ensures we fully understand your vision before we begin.",
    },
    {
      question: "What is your cancellation policy?",
      answer:
        "We require 24 hours notice for cancellations to avoid a 50% service fee. For bridal bookings, we require 72 hours notice. We understand emergencies happen and handle each situation with empathy and care.",
    },
    {
      question: "How long do color treatments typically last?",
      answer:
        "This varies by service. Balayage and highlights can last 3–6 months with proper care. Keratin treatments typically last 3–5 months. We provide personalized home-care recommendations to extend the life of every service.",
    },
    {
      question: "Do you accommodate sensitive scalps or allergies?",
      answer:
        "Yes. We take allergies and sensitivities very seriously. Please inform us when booking, and we'll conduct a patch test 48 hours before your appointment. We offer a full range of gentle, hypoallergenic formulas.",
    },
  ],
  contactFields: [
    {
      name: "firstName",
      label: "First Name",
      type: "text",
      placeholder: "Your first name",
      required: true,
    },
    {
      name: "lastName",
      label: "Last Name",
      type: "text",
      placeholder: "Your last name",
      required: true,
    },
    {
      name: "email",
      label: "Email Address",
      type: "email",
      placeholder: "hello@example.com",
      required: true,
    },
    {
      name: "phone",
      label: "Phone Number",
      type: "tel",
      placeholder: "(555) 000-0000",
      required: false,
    },
    {
      name: "service",
      label: "Service Interest",
      type: "select",
      placeholder: "Select a service",
      required: true,
    },
    {
      name: "message",
      label: "Message",
      type: "textarea",
      placeholder: "Tell us about your vision or any special requests...",
      required: false,
    },
  ],
  footer: {
    tagline: "Where Beauty Meets Innovation",
    socialLinks: [
      { platform: "Instagram", href: "https://instagram.com/salonniche", icon: "instagram" },
      { platform: "Facebook", href: "https://facebook.com/salonniche", icon: "facebook" },
      { platform: "TikTok", href: "https://tiktok.com/@salonniche", icon: "tiktok" },
    ],
    legalLinks: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Cookie Policy", href: "/cookies" },
    ],
  },
  seo: {
    title: "Salon Niche | Where Beauty Meets Innovation",
    description:
      "Beverly Hills' premier luxury hair salon. Expert stylists, premium color services, balayage, keratin treatments, and bridal hair. Experience beauty redefined.",
    keywords: [
      "luxury hair salon",
      "Beverly Hills salon",
      "balayage",
      "hair color",
      "keratin treatment",
      "bridal hair",
      "salon niche",
    ],
    ogImage: "/og-image.jpg",
  },

  // ── NEW DATA ──────────────────────────────────────────────

  pricingTiers: {
    junior: {
      label: "Junior Stylist",
      description: "Skilled professionals building their portfolio",
      multiplier: 1,
    },
    senior: {
      label: "Senior Stylist",
      description: "Experienced stylists with 5+ years expertise",
      multiplier: 1.3,
    },
    master: {
      label: "Master Stylist",
      description: "Elite artists at the pinnacle of their craft",
      multiplier: 1.6,
    },
  },

  serviceMenu: [
    {
      category: "Hair",
      icon: "✂️",
      color: "#B76E79",
      services: [
        {
          id: "hair-blowout",
          name: "Blowout & Style",
          description: "Professional blowout with expert styling for a salon-fresh finish that lasts.",
          duration: 45,
          juniorPrice: 45,
          seniorPrice: 58,
          masterPrice: 72,
        },
        {
          id: "hair-precision-cut",
          name: "Precision Haircut",
          description: "Expertly crafted cut tailored to your face shape and lifestyle.",
          duration: 60,
          juniorPrice: 65,
          seniorPrice: 85,
          masterPrice: 104,
          popular: true,
        },
        {
          id: "hair-single-color",
          name: "Color (Single Process)",
          description: "Rich, even color application from root to tip using premium professional formulas.",
          duration: 90,
          juniorPrice: 85,
          seniorPrice: 110,
          masterPrice: 136,
        },
        {
          id: "hair-balayage",
          name: "Balayage & Highlights",
          description: "Hand-painted sun-kissed color transitions for effortlessly natural dimension.",
          duration: 150,
          juniorPrice: 180,
          seniorPrice: 234,
          masterPrice: 288,
          popular: true,
          addOns: ["Toning Gloss", "Deep Conditioning Treatment", "Olaplex Bond Repair"],
        },
        {
          id: "hair-keratin",
          name: "Keratin Treatment",
          description: "Frizz-free, silky smooth results lasting up to 5 months.",
          duration: 180,
          juniorPrice: 250,
          seniorPrice: 325,
          masterPrice: 400,
          addOns: ["Scalp Treatment", "Deep Conditioning"],
        },
        {
          id: "hair-brazilian-blowout",
          name: "Brazilian Blowout",
          description: "Revolutionary smoothing treatment that eliminates frizz and adds brilliant shine.",
          duration: 120,
          juniorPrice: 200,
          seniorPrice: 260,
          masterPrice: 320,
        },
        {
          id: "hair-toning",
          name: "Toning & Gloss",
          description: "Refresh and enhance your color with a custom-blended toning gloss.",
          duration: 60,
          juniorPrice: 75,
          seniorPrice: 98,
          masterPrice: 120,
        },
        {
          id: "hair-scalp",
          name: "Scalp Treatment",
          description: "Revitalizing scalp therapy using botanical extracts to restore balance and promote growth.",
          duration: 45,
          juniorPrice: 55,
          seniorPrice: 72,
          masterPrice: 88,
          addOns: ["LED Scalp Therapy", "Aromatherapy Enhancement"],
        },
      ],
    },
    {
      category: "Nails",
      icon: "💅",
      color: "#8E4585",
      services: [
        {
          id: "nails-classic-mani",
          name: "Classic Manicure",
          description: "Shape, cuticle care, and polish for beautifully groomed nails.",
          duration: 30,
          juniorPrice: 35,
          seniorPrice: 45,
          masterPrice: 55,
        },
        {
          id: "nails-gel-mani",
          name: "Gel Manicure",
          description: "Long-lasting gel polish with a high-shine finish that resists chips for weeks.",
          duration: 45,
          juniorPrice: 50,
          seniorPrice: 65,
          masterPrice: 80,
          popular: true,
          addOns: ["Nail Art", "Chrome Powder", "Cuticle Oil Treatment"],
        },
        {
          id: "nails-classic-pedi",
          name: "Classic Pedicure",
          description: "Relaxing foot soak, exfoliation, shape, and polish for perfectly pampered feet.",
          duration: 45,
          juniorPrice: 45,
          seniorPrice: 58,
          masterPrice: 72,
        },
        {
          id: "nails-gel-pedi",
          name: "Gel Pedicure",
          description: "Classic pedicure elevated with long-lasting gel color application.",
          duration: 60,
          juniorPrice: 65,
          seniorPrice: 85,
          masterPrice: 104,
        },
        {
          id: "nails-nail-art",
          name: "Nail Art (per nail)",
          description: "Custom nail art designs from minimalist accents to elaborate editorial looks.",
          duration: 60,
          juniorPrice: 5,
          seniorPrice: 8,
          masterPrice: 12,
          addOns: ["Chrome Foil", "3D Elements", "Hand-painted Designs"],
        },
        {
          id: "nails-acrylic",
          name: "Acrylic Full Set",
          description: "Sculpted acrylic extensions for length and strength with flawless finish.",
          duration: 75,
          juniorPrice: 75,
          seniorPrice: 98,
          masterPrice: 120,
          addOns: ["Nail Art", "Gel Top Coat", "Ombre Effect"],
        },
        {
          id: "nails-dip",
          name: "Dip Powder",
          description: "Odor-free dip powder application for durable, lightweight color that lasts.",
          duration: 60,
          juniorPrice: 55,
          seniorPrice: 72,
          masterPrice: 88,
        },
      ],
    },
    {
      category: "Skin",
      icon: "✨",
      color: "#C4956A",
      services: [
        {
          id: "skin-signature-facial",
          name: "Signature Facial",
          description: "Our signature bespoke facial customized to your unique skin concerns and goals.",
          duration: 60,
          juniorPrice: 95,
          seniorPrice: 123,
          masterPrice: 152,
          popular: true,
          addOns: ["LED Light Therapy", "Eye Treatment", "Lip Mask"],
        },
        {
          id: "skin-deep-cleanse",
          name: "Deep Cleanse Facial",
          description: "Intensive cleansing treatment targeting congestion, blackheads, and excess oil.",
          duration: 75,
          juniorPrice: 115,
          seniorPrice: 150,
          masterPrice: 184,
          addOns: ["Extractions", "Pore Minimizing Mask"],
        },
        {
          id: "skin-anti-aging",
          name: "Anti-Aging Treatment",
          description: "Advanced anti-aging protocol using peptides and growth factors for visible results.",
          duration: 90,
          juniorPrice: 145,
          seniorPrice: 188,
          masterPrice: 232,
          addOns: ["Microcurrent Lift", "Vitamin C Infusion"],
        },
        {
          id: "skin-chemical-peel",
          name: "Chemical Peel",
          description: "Professional-grade peel to resurface skin, reduce pigmentation, and refine texture.",
          duration: 45,
          juniorPrice: 125,
          seniorPrice: 163,
          masterPrice: 200,
        },
        {
          id: "skin-microdermabrasion",
          name: "Microdermabrasion",
          description: "Non-invasive exfoliation to reveal smoother, brighter, more youthful skin.",
          duration: 60,
          juniorPrice: 135,
          seniorPrice: 175,
          masterPrice: 216,
          addOns: ["Brightening Serum", "Collagen Mask"],
        },
        {
          id: "skin-led",
          name: "LED Light Therapy",
          description: "Targeted LED treatment to boost collagen, reduce inflammation, and clear blemishes.",
          duration: 30,
          juniorPrice: 65,
          seniorPrice: 85,
          masterPrice: 104,
        },
        {
          id: "skin-brow",
          name: "Brow Shaping & Tint",
          description: "Expert brow shaping and tinting to frame your face perfectly.",
          duration: 30,
          juniorPrice: 45,
          seniorPrice: 58,
          masterPrice: 72,
          addOns: ["Lash Tint", "Lash Lift"],
        },
      ],
    },
    {
      category: "Massage",
      icon: "🌿",
      color: "#B68C5A",
      services: [
        {
          id: "massage-swedish",
          name: "Swedish Relaxation",
          description: "Classic full-body relaxation massage using long, flowing strokes to ease tension.",
          duration: 60,
          juniorPrice: 90,
          seniorPrice: 117,
          masterPrice: 144,
          popular: true,
          addOns: ["Aromatherapy", "Hot Stone Add-On", "Scalp Massage"],
        },
        {
          id: "massage-deep-tissue",
          name: "Deep Tissue",
          description: "Targeted deep pressure massage to release chronic muscle tension and knots.",
          duration: 60,
          juniorPrice: 105,
          seniorPrice: 137,
          masterPrice: 168,
          addOns: ["Cupping Therapy", "Warm Towel Compress"],
        },
        {
          id: "massage-hot-stone",
          name: "Hot Stone",
          description: "Heated basalt stones melt away tension for profound relaxation and healing.",
          duration: 90,
          juniorPrice: 135,
          seniorPrice: 175,
          masterPrice: 216,
          addOns: ["Aromatherapy", "CBD Oil Upgrade"],
        },
        {
          id: "massage-aromatherapy",
          name: "Aromatherapy",
          description: "Therapeutic massage with custom essential oil blends tailored to your needs.",
          duration: 75,
          juniorPrice: 110,
          seniorPrice: 143,
          masterPrice: 176,
          addOns: ["Custom Scent Consultation", "Take-Home Oil Blend"],
        },
        {
          id: "massage-prenatal",
          name: "Prenatal Massage",
          description: "Specialized gentle massage designed for the comfort and wellbeing of expectant mothers.",
          duration: 60,
          juniorPrice: 95,
          seniorPrice: 123,
          masterPrice: 152,
        },
        {
          id: "massage-scalp",
          name: "Scalp & Temple",
          description: "Deeply relaxing scalp and temple massage to relieve headaches and stress.",
          duration: 30,
          juniorPrice: 55,
          seniorPrice: 72,
          masterPrice: 88,
          addOns: ["Hair Oil Treatment", "Neck & Shoulder Extension"],
        },
      ],
    },
  ],

  team: [
    {
      id: "aria-chen",
      name: "Aria Chen",
      title: "Master Stylist",
      tier: "master",
      bio: "With over 12 years crafting transformative looks, Aria is our creative director and color specialist. Her signature balayage technique has earned her a loyal clientele and features in industry publications.",
      specialties: ["Balayage", "Color Correction", "Precision Cuts"],
      photo: "https://picsum.photos/seed/aria/400/500",
      yearsExperience: 12,
      featured: true,
    },
    {
      id: "jordan-rivera",
      name: "Jordan Rivera",
      title: "Senior Stylist",
      tier: "senior",
      bio: "Jordan brings artistry and precision to every appointment. Known for flawless blowouts and modern texture work, they have a gift for understanding exactly what each client needs.",
      specialties: ["Blowouts", "Textured Hair", "Keratin"],
      photo: "https://picsum.photos/seed/jordan/400/500",
      yearsExperience: 7,
      featured: true,
    },
    {
      id: "mia-lawson",
      name: "Mia Lawson",
      title: "Senior Nail Artist",
      tier: "senior",
      bio: "Mia elevates nail artistry to a fine craft. Her intricate designs and impeccable technique have made her the go-to artist for special occasions and editorial shoots.",
      specialties: ["Nail Art", "Gel Extensions", "Bridal Nails"],
      photo: "https://picsum.photos/seed/mia/400/500",
      yearsExperience: 6,
      featured: true,
    },
    {
      id: "devon-park",
      name: "Devon Park",
      title: "Esthetician",
      tier: "senior",
      bio: "Devon's approach to skincare is both scientific and intuitive. She customizes every facial to the individual, delivering results-driven treatments that clients return to month after month.",
      specialties: ["Anti-Aging", "Acne Treatment", "Chemical Peels"],
      photo: "https://picsum.photos/seed/devon/400/500",
      yearsExperience: 8,
      featured: false,
    },
    {
      id: "sam-torres",
      name: "Sam Torres",
      title: "Massage Therapist",
      tier: "junior",
      bio: "Sam's therapeutic touch blends relaxation and targeted muscle relief. Trained in multiple modalities, Sam tailors every session to restore balance and ease tension.",
      specialties: ["Deep Tissue", "Swedish", "Hot Stone"],
      photo: "https://picsum.photos/seed/sam/400/500",
      yearsExperience: 3,
      featured: false,
    },
  ],

  transformations: [
    {
      id: "t1",
      beforeImage: "https://picsum.photos/seed/before1/600/800",
      afterImage: "https://picsum.photos/seed/after1/600/800",
      service: "Hair",
      stylist: "Aria Chen",
      description: "Full color correction from box dye to platinum balayage",
      tags: ["Balayage", "Color Correction", "Blonde"],
    },
    {
      id: "t2",
      beforeImage: "https://picsum.photos/seed/before2/600/800",
      afterImage: "https://picsum.photos/seed/after2/600/800",
      service: "Hair",
      stylist: "Jordan Rivera",
      description: "Dramatic chop + lived-in brunette color",
      tags: ["Cut", "Brunette", "Texture"],
    },
    {
      id: "t3",
      beforeImage: "https://picsum.photos/seed/before3/600/800",
      afterImage: "https://picsum.photos/seed/after3/600/800",
      service: "Nails",
      stylist: "Mia Lawson",
      description: "Custom chrome ombre gel extensions",
      tags: ["Nails", "Gel", "Chrome"],
    },
    {
      id: "t4",
      beforeImage: "https://picsum.photos/seed/before4/600/800",
      afterImage: "https://picsum.photos/seed/after4/600/800",
      service: "Skin",
      stylist: "Devon Park",
      description: "6-week glow protocol transformation",
      tags: ["Skin", "Glow", "Anti-Aging"],
    },
    {
      id: "t5",
      beforeImage: "https://picsum.photos/seed/before5/600/800",
      afterImage: "https://picsum.photos/seed/after5/600/800",
      service: "Hair",
      stylist: "Aria Chen",
      description: "Rich chocolate to warm copper transformation",
      tags: ["Color", "Copper", "Warm Tones"],
    },
    {
      id: "t6",
      beforeImage: "https://picsum.photos/seed/before6/600/800",
      afterImage: "https://picsum.photos/seed/after6/600/800",
      service: "Nails",
      stylist: "Mia Lawson",
      description: "Minimalist nail art for bridal party",
      tags: ["Bridal", "Nail Art", "Minimalist"],
    },
  ],

  giftCards: {
    headline: "Give the Gift of Transformation",
    subheadline: "Beautifully designed digital gift cards delivered instantly",
    amounts: [25, 50, 75, 100, 150, 200],
    customAmountMin: 10,
    customAmountMax: 500,
    description: "Share the luxury of Salon Niche with someone special. Our digital gift cards are delivered instantly and never expire.",
    features: [
      "Instant digital delivery",
      "Never expires",
      "Redeemable for any service",
      "Personalized message included",
      "Printable PDF option",
    ],
    ctaText: "Purchase Gift Card",
    terms: "Gift cards are non-refundable. Valid for all services. No cash value.",
  },

  booking: {
    headline: "Reserve Your Experience",
    subheadline: "Book your appointment online — available 24/7",
    useCalendly: false,
    calendlyUrl: "https://calendly.com/salonniche",
    timeSlots: [
      "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM",
      "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM",
      "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
      "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM",
      "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM",
    ],
    advanceBookingDays: 60,
    confirmationEmail: true,
  },

  pageSeo: {
    home: {
      title: "Salon Niche | Where Beauty Meets Innovation",
      description: "Beverly Hills' premier luxury salon experience. Expert hair, nails, skin, and massage services. Book your transformation today.",
      ogImage: "/og/home.png",
    },
    services: {
      title: "Services & Pricing | Salon Niche",
      description: "Explore our full menu of hair, nail, skin, and massage services. Junior, Senior, and Master stylist pricing available.",
      ogImage: "/og/services.png",
    },
    booking: {
      title: "Book an Appointment | Salon Niche",
      description: "Reserve your salon experience online. Choose your service, stylist, and preferred time. Available 24/7.",
      ogImage: "/og/booking.png",
    },
    team: {
      title: "Meet the Artists | Salon Niche",
      description: "Our team of master stylists, nail artists, estheticians, and massage therapists are ready to transform your look.",
      ogImage: "/og/team.png",
    },
    transformations: {
      title: "Before & After Transformations | Salon Niche",
      description: "Real results from real clients. Browse our before and after gallery of hair, nail, and skin transformations.",
      ogImage: "/og/transformations.png",
    },
    giftCards: {
      title: "Gift Cards | Salon Niche",
      description: "Give the gift of transformation. Digital gift cards delivered instantly — valid for any service.",
      ogImage: "/og/gift-cards.png",
    },
    about: {
      title: "About Us | Salon Niche",
      description: "Learn about Salon Niche's story, mission, and the values that drive our premium beauty experience.",
      ogImage: "/og/about.png",
    },
    contact: {
      title: "Contact & Hours | Salon Niche",
      description: "Get in touch with Salon Niche. Find our location, hours, and contact information in Beverly Hills.",
      ogImage: "/og/contact.png",
    },
  },

  manifest: {
    name: "Salon Niche",
    shortName: "Salon Niche",
    description: "Where Beauty Meets Innovation",
    themeColor: "#00D4FF",
    backgroundColor: "#0A0A0F",
  },

  analytics: {
    vercelAnalytics: true,
    plausibleDomain: undefined,
  },
};

export default siteConfig;

