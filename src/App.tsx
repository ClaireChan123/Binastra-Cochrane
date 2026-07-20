import React, { useState, useEffect } from "react";
import { 
  Building, MapPin, Compass, Shield, Users, 
  Calendar, Car, CircleDollarSign, ChevronDown, 
  Menu, X, Check, Sparkles, Eye, Maximize2, Layers,
  Pencil
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Inline WhatsApp Icon SVG to keep it library-independent
const WhatsAppIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12.004 2C6.48 2 2 6.48 2 12.004c0 1.764.462 3.473 1.34 4.978L2 22l5.177-1.356c1.442.785 3.064 1.198 4.823 1.198 5.525 0 10.005-4.479 10.005-10.003C22 6.48 17.524 2 12.004 2zm5.71 13.916c-.244.686-1.2 1.253-1.646 1.303-.437.05-1 .08-2.822-.642-2.33-.925-3.83-3.29-3.947-3.447-.116-.157-.954-1.266-.954-2.417 0-1.15.604-1.716.82-1.947.215-.23.471-.289.628-.289.157 0 .314.004.45.012.146.008.344-.033.538.43.2.479.683 1.666.74 1.782.059.116.099.252.02.409-.078.157-.116.252-.231.385-.116.133-.245.297-.35.397-.116.107-.236.223-.102.453.134.23.593.978 1.272 1.58.874.776 1.611 1.017 1.838 1.133.227.116.36.099.493-.05.132-.149.57-.665.723-.89.153-.223.305-.186.516-.107.211.08 1.342.632 1.572.748.231.116.384.174.442.273.058.099.058.574-.186 1.26z" />
  </svg>
);

// Elegant simple 4-petal geometric emblem used as a section accent
const FourPetalEmblem = ({ className = "w-8 h-8" }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} text-gold-500`}>
    <path d="M50 5C50 30 30 50 5 50C30 50 50 70 50 95C50 70 70 50 95 50C70 50 50 30 50 5Z" stroke="currentColor" strokeWidth="2.5" fill="none" />
    <circle cx="50" cy="50" r="12" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="50" cy="50" r="4" fill="currentColor" />
  </svg>
);

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);

  // Custom Image URL States with LocalStorage Persistence
  const DEFAULT_IMAGES: { [key: string]: string } = {
    hero: "/hero_building.jpg",
    location: "/location_map.jpg",
    facilities: "/facilities_plan_podium.jpg",
    floorPlan: "/floor_plan_tower.jpg",
    "type-a": "/unit_type_A.jpg",
    "type-b": "/unit_type_B_dualkey.jpg",
    "type-c": "/unit_type_C_dualkey.jpg",
    "type-c1": "/unit_type_C1_dualkey.jpg",
  };

  const [imageUrls, setImageUrls] = useState<{ [key: string]: string }>(DEFAULT_IMAGES);
  const [editingImageKey, setEditingImageKey] = useState<string | null>(null);
  const [editUrlInput, setEditUrlInput] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem("binastra_cochrane_images_v2");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setImageUrls(prev => ({ ...prev, ...parsed }));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const updateImageUrl = (key: string, url: string) => {
    const updated = { ...imageUrls, [key]: url };
    setImageUrls(updated);
    localStorage.setItem("binastra_cochrane_images_v2", JSON.stringify(updated));
  };

  // Scroll event handlers to shrink header and highlight current nav section
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      const sections = ["overview", "facilities", "floor-plans", "pricing", "location", "faq"];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Structural Data (JSON-LD Markup) for SEO + AEO/GEO
  const schemaMarkup = [
    {
      "@context": "https://schema.org",
      "@type": "ApartmentComplex",
      "name": "Binastra Cochrane",
      "description": "Freehold serviced apartments in Cochrane, Kuala Lumpur next to IKEA Cheras & MyTOWN Shopping Mall.",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Lot 20005, Jalan Cochrane, Seksyen 90",
        "addressLocality": "Kuala Lumpur",
        "addressRegion": "Wilayah Persekutuan",
        "postalCode": "55100",
        "addressCountry": "MY"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 3.1319,
        "longitude": 101.7237
      },
      "numberOfUnits": 830,
      "image": "https://ais-pre-ipjexpeqgyvl2f33tjc2gb-313477230562.asia-southeast1.run.app/hero_building.jpg",
      "url": "https://ais-pre-ipjexpeqgyvl2f33tjc2gb-313477230562.asia-southeast1.run.app",
      "telephone": "+60178802526",
      "offers": [
        {
          "@type": "Offer",
          "name": "Type A",
          "price": 649000,
          "priceCurrency": "MYR",
          "availability": "https://schema.org/InStock"
        },
        {
          "@type": "Offer",
          "name": "Type B - Dual Key",
          "price": 794000,
          "priceCurrency": "MYR",
          "availability": "https://schema.org/InStock"
        },
        {
          "@type": "Offer",
          "name": "Type C - Dual Key",
          "price": 1150000,
          "priceCurrency": "MYR",
          "availability": "https://schema.org/InStock"
        },
        {
          "@type": "Offer",
          "name": "Type C1 - Dual Key",
          "price": 1170000,
          "priceCurrency": "MYR",
          "availability": "https://schema.org/InStock"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is Binastra Cochrane freehold?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, Binastra Cochrane is a Freehold Serviced Residence development, offering perpetual land ownership in a prime Kuala Lumpur location."
          }
        },
        {
          "@type": "Question",
          "name": "How far is Binastra Cochrane from Cochrane MRT Station?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It is within convenient walking distance from the Cochrane MRT Station (MRT Line 1). From there, it is just 1 stop to Tun Razak Exchange (TRX) and 2 stops to Bukit Bintang."
          }
        },
        {
          "@type": "Question",
          "name": "What is the starting price of Binastra Cochrane?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The starting price for residences at Binastra Cochrane begins from RM649,000 for the 2-bedroom Type A layout."
          }
        },
        {
          "@type": "Question",
          "name": "What unit types are available?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We offer four primary layout options: Type A: 649 sq. ft. (2 Bed, 2 Bath) from RM649,000; Type B (Dual Key): 763 sq. ft. (2 Bed, 2 Bath) from RM794,000; Type C (Dual Key): 1,008 sq. ft. (3 Bed, 3 Bath) from RM1.15 million; Type C1 (Dual Key): 1,026 sq. ft. (3 Bed, 3 Bath) from RM1.17 million."
          }
        },
        {
          "@type": "Question",
          "name": "Is the unit furnished?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes! Units come 70% furnished with bathroom fittings, a smart home system, air-conditioning, storage water heater, smart mirror, and a designer kitchen cabinet with a cooker hood & hob, oven, refrigerator, and washer-dryer."
          }
        },
        {
          "@type": "Question",
          "name": "When is the expected completion date?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The expected completion period is 60 months from the date of the Sales & Purchase Agreement."
          }
        },
        {
          "@type": "Question",
          "name": "What is the maintenance fee?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The estimated maintenance fee is approximately RM0.45 per square foot (or RM5 per share unit), subject to final adjustments."
          }
        },
        {
          "@type": "Question",
          "name": "Is there a Dual Key layout available?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, Types B, C, and C1 are all designed with functional Dual Key layouts, perfect for multi-generational families or property investors seeking dual-rental streams."
          }
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Overview",
          "item": "https://ais-pre-ipjexpeqgyvl2f33tjc2gb-313477230562.asia-southeast1.run.app/#overview"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Facilities",
          "item": "https://ais-pre-ipjexpeqgyvl2f33tjc2gb-313477230562.asia-southeast1.run.app/#facilities"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Floor Plans",
          "item": "https://ais-pre-ipjexpeqgyvl2f33tjc2gb-313477230562.asia-southeast1.run.app/#floor-plans"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Pricing",
          "item": "https://ais-pre-ipjexpeqgyvl2f33tjc2gb-313477230562.asia-southeast1.run.app/#pricing"
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Location",
          "item": "https://ais-pre-ipjexpeqgyvl2f33tjc2gb-313477230562.asia-southeast1.run.app/#location"
        },
        {
          "@type": "ListItem",
          "position": 6,
          "name": "FAQ",
          "item": "https://ais-pre-ipjexpeqgyvl2f33tjc2gb-313477230562.asia-southeast1.run.app/#faq"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Binastra Land Sdn Bhd",
      "identifier": "653966-W",
      "telephone": "+60178802526",
      "url": "https://binastra.com.my"
    }
  ];

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      setMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { name: "Overview", id: "overview" },
    { name: "Facilities", id: "facilities" },
    { name: "Floor Plans", id: "floor-plans" },
    { name: "Pricing", id: "pricing" },
    { name: "Location", id: "location" },
    { name: "FAQ", id: "faq" }
  ];

  const projectFacts = [
    { icon: <Building className="w-6 h-6 text-gold-500" />, label: "Developer", value: "Binastra Synergy Sdn. Bhd." },
    { icon: <MapPin className="w-6 h-6 text-gold-500" />, label: "Location", value: "Cochrane, KL — next to IKEA/MyTOWN" },
    { icon: <Compass className="w-6 h-6 text-gold-500" />, label: "Land Tenure", value: "Freehold Serviced Residence" },
    { icon: <Layers className="w-6 h-6 text-gold-500" />, label: "Land Area", value: "2.94 Acres" },
    { icon: <Users className="w-6 h-6 text-gold-500" />, label: "Total Units", value: "830 Units (Tower A & B: 415 each)" },
    { icon: <Calendar className="w-6 h-6 text-gold-500" />, label: "Completion", value: "60 Months (from SPA)" },
    { icon: <Car className="w-6 h-6 text-gold-500" />, label: "Car Park", value: "1,007 Parking Bays" },
    { icon: <CircleDollarSign className="w-6 h-6 text-gold-500" />, label: "Est. Maintenance", value: "RM0.45 psf / RM5 per share unit" },
    { icon: <Layers className="w-6 h-6 text-gold-500" />, label: "Elevators", value: "4 + 1 Lifts Per Tower" }
  ];

  const unitTypes = [
    {
      id: "type-a",
      name: "Type A",
      size: "649 sq. ft.",
      beds: "2 Bedrooms",
      baths: "2 Bathrooms",
      price: "From RM649,000",
      image: "/unit_type_A.jpg",
      whatsappLink: "https://wa.me/60178802526?text=Hi%2C%20I%27m%20interested%20in%20Binastra%20Cochrane%20Type%20A%20(649%20sq.ft.)."
    },
    {
      id: "type-b",
      name: "Type B — Dual Key",
      size: "763 sq. ft.",
      beds: "2 Bedrooms",
      baths: "2 Bathrooms",
      price: "From RM794,000",
      image: "/unit_type_B_dualkey.jpg",
      whatsappLink: "https://wa.me/60178802526?text=Hi%2C%20I%27m%20interested%20in%20Binastra%20Cochrane%20Type%20B%20Dual%20Key%20(763%20sq.ft.)."
    },
    {
      id: "type-c",
      name: "Type C — Dual Key",
      size: "1,008 sq. ft.",
      beds: "3 Bedrooms",
      baths: "3 Bathrooms",
      price: "From RM1.15 million",
      image: "/unit_type_C_dualkey.jpg",
      whatsappLink: "https://wa.me/60178802526?text=Hi%2C%20I%27m%20interested%20in%20Binastra%20Cochrane%20Type%20C%20Dual%20Key%20(1%2C008%20sq.ft.)."
    },
    {
      id: "type-c1",
      name: "Type C1 — Dual Key",
      size: "1,026 sq. ft.",
      beds: "3 Bedrooms",
      baths: "3 Bathrooms",
      price: "From RM1.17 million",
      image: "/unit_type_C1_dualkey.jpg",
      whatsappLink: "https://wa.me/60178802526?text=Hi%2C%20I%27m%20interested%20in%20Binastra%20Cochrane%20Type%20C1%20Dual%20Key%20(1%2C026%20sq.ft.)."
    }
  ];

  const faqs = [
    {
      q: "Is Binastra Cochrane freehold?",
      a: "Yes, Binastra Cochrane is a Freehold Serviced Residence development, offering perpetual land ownership in a prime Kuala Lumpur location. Freehold developments in such central locations are highly coveted for long-term value preservation."
    },
    {
      q: "How far is Binastra Cochrane from Cochrane MRT Station?",
      a: "It is within short walking distance from the Cochrane MRT Station (MRT Line 1). From Cochrane MRT, you are incredibly connected: just 1 stop to Tun Razak Exchange (TRX) financial hub and 2 stops to Bukit Bintang, KL's ultimate shopping district."
    },
    {
      q: "What is the starting price of Binastra Cochrane?",
      a: "The starting price for residences begins from an attractive RM649,000 for the Type A (2-bedroom, 649 sq. ft.) layout, representing exceptional value for premium freehold real-estate in this high-demand district."
    },
    {
      q: "What unit types are available?",
      a: "Four primary layouts are available designed to support modern families and investment returns: Type A (649 sq. ft., 2 Bed, 2 Bath), Type B Dual Key (763 sq. ft., 2 Bed, 2 Bath), Type C Dual Key (1,008 sq. ft., 3 Bed, 3 Bath), and Type C1 Dual Key (1,026 sq. ft., 3 Bed, 3 Bath)."
    },
    {
      q: "Is the unit furnished?",
      a: "Yes, all units come premium 70% furnished to streamline your move-in and minimize upfront capital expenditure. Fitted items include: fully fitted bathrooms, Daikin (or equivalent) air-conditioning, custom storage water heaters, smart mirrors, a comprehensive smart home security system, and designer kitchen cabinets equipped with a cooker hood & hob, oven, refrigerator, and washer-dryer."
    },
    {
      q: "When is the expected completion date?",
      a: "The expected completion of the project is estimated to be 60 months from the date of execution of the Sales & Purchase Agreement."
    },
    {
      q: "What is the maintenance fee?",
      a: "The maintenance fee is estimated to be approximately RM0.45 per square foot (or RM5 per share unit), which funds the comprehensive resort facilities and full-time professional security."
    },
    {
      q: "Is there a Dual Key layout available?",
      a: "Yes! Layout Types B, C, and C1 are designed with exceptionally flexible, premium Dual Key configurations. This allows owner-occupiers to live with complete privacy while leasing out the secondary studio suite, or investors to lease out both components separately to maximize rental yield."
    }
  ];

  return (
    <div className="min-h-screen bg-maroon-900 text-white selection:bg-gold-500 selection:text-maroon-900 overflow-x-hidden">
      {/* Dynamic SEO JSON-LD injection */}
      <script type="application/ld+json">
        {JSON.stringify(schemaMarkup)}
      </script>

      {/* --- 1. STICKY HEADER --- */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? "bg-maroon-900/95 backdrop-blur-md shadow-lg border-b border-gold-500/10 py-3" 
            : "bg-gradient-to-b from-maroon-900/80 to-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          {/* Serif Wordmark Brand */}
          <a 
            href="#hero" 
            onClick={(e) => handleAnchorClick(e, "hero")} 
            className="font-serif text-lg md:text-2xl font-bold tracking-widest text-gold-500 hover:text-gold-300 transition-colors uppercase"
          >
            Binastra Cochrane
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleAnchorClick(e, link.id)}
                className={`text-sm tracking-widest uppercase transition-colors py-1 relative ${
                  activeSection === link.id 
                    ? "text-gold-300 font-medium" 
                    : "text-white/80 hover:text-gold-500"
                }`}
              >
                {link.name}
                {activeSection === link.id && (
                  <motion.div 
                    layoutId="activeNavIndicator" 
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-500"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </nav>

          {/* WhatsApp Pill CTA */}
          <div className="flex items-center space-x-4">
            <a
              href="https://wa.me/60178802526?text=Hi%2C%20I%27m%20interested%20in%20Binastra%20Cochrane.%20Please%20send%20me%20more%20details."
              target="_blank"
              rel="noopener noreferrer"
              referrerPolicy="no-referrer"
              className="bg-gold-500 hover:bg-gold-300 text-maroon-900 font-semibold px-4 py-2 rounded-full text-xs md:text-sm uppercase tracking-wider flex items-center space-x-2 transition-all duration-300 transform hover:scale-105 shadow-md font-sans border border-gold-500"
            >
              <WhatsAppIcon className="w-4 h-4 fill-maroon-900" />
              <span className="hidden sm:inline">WhatsApp Us</span>
              <span className="sm:hidden">Chat</span>
            </a>

            {/* Mobile Menu Toggle Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-gold-500 hover:text-gold-300 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-[60px] z-40 bg-maroon-900 border-b border-gold-500/20 shadow-xl lg:hidden max-h-[calc(100vh-60px)] overflow-y-auto"
          >
            <div className="px-6 py-8 space-y-4 flex flex-col">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleAnchorClick(e, link.id)}
                  className={`text-base tracking-widest uppercase py-2 border-b border-white/5 ${
                    activeSection === link.id ? "text-gold-500 font-semibold pl-2" : "text-white/80"
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 flex flex-col space-y-2">
                <span className="text-xs text-gold-300/60 uppercase tracking-widest text-center">Inquiry Line</span>
                <a 
                  href="https://wa.me/60178802526" 
                  className="bg-maroon-800 hover:bg-maroon-700 text-gold-500 border border-gold-500/30 rounded-lg py-3 flex items-center justify-center space-x-2 text-sm font-semibold transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                  referrerPolicy="no-referrer"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-gold-500" />
                  <span>+6017-880 2526</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- 2. HERO SECTION --- */}
      <section id="hero" className="relative min-h-screen flex items-end justify-center pt-24 pb-16 md:pb-24">
        {/* Background Image Container */}
        <div className="absolute inset-0 z-0">
          <img 
            src={imageUrls.hero || "/hero_building.jpg"} 
            alt="Binastra Cochrane Luxury Exterior Tower Render" 
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              if (target.src !== "/hero_building.jpg") {
                target.src = "/hero_building.jpg";
              }
            }}
          />
          {/* Edit button overlay on bottom left */}
          <button
            onClick={() => {
              setEditingImageKey("hero");
              setEditUrlInput(imageUrls.hero);
            }}
            className="absolute bottom-6 left-6 z-20 bg-maroon-900/90 hover:bg-maroon-800 text-gold-500 border border-gold-500/30 px-4 py-2 rounded-lg flex items-center space-x-2 text-xs font-semibold shadow-md pointer-events-auto transition-colors"
          >
            <Pencil className="w-3.5 h-3.5" />
            <span>Edit Background Image URL</span>
          </button>
          {/* Gradient overlay for readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-maroon-900 via-maroon-900/50 to-maroon-900/30" />
        </div>

        {/* Hero Content Overlay */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-8 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="space-y-6"
          >
            {/* Elegant Emblem Accent */}
            <div className="flex justify-center">
              <FourPetalEmblem className="w-12 h-12" />
            </div>

            <span className="block text-sm md:text-base text-gold-500 font-sans tracking-[0.25em] font-semibold uppercase">
              Freehold Serviced Residences
            </span>

            <h1 className="font-serif text-4xl md:text-7xl font-extrabold tracking-widest text-gold-500 drop-shadow-md leading-none uppercase">
              Binastra Cochrane
            </h1>

            <p className="max-w-2xl mx-auto text-sm md:text-lg text-white/90 font-sans leading-relaxed">
              High-end luxury apartments situated in Cochrane, Kuala Lumpur — steps from Cochrane MRT Station, and adjacent to IKEA Cheras & MyTOWN Shopping Mall.
            </p>

            <div className="max-w-md mx-auto py-3 px-6 bg-maroon-900/80 border border-gold-500/20 backdrop-blur-sm rounded-lg shadow-xl">
              <span className="block text-sm md:text-base font-medium text-gold-300 font-sans tracking-wide">
                From RM649,000 · 70% Premium Furnished · Freehold
              </span>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              {/* Primary CTA */}
              <a 
                href="https://wa.me/60178802526?text=Hi%2C%20I%27m%20interested%20in%20Binastra%20Cochrane.%20Please%20send%20me%20more%20details."
                className="w-full sm:w-auto bg-gold-500 hover:bg-gold-300 text-maroon-900 font-bold px-8 py-4 rounded-full text-sm uppercase tracking-widest flex items-center justify-center space-x-3 transition-all duration-300 shadow-lg"
                target="_blank"
                rel="noopener noreferrer"
                referrerPolicy="no-referrer"
              >
                <WhatsAppIcon className="w-5 h-5 fill-maroon-900" />
                <span>Chat on WhatsApp</span>
              </a>

              {/* Secondary CTA */}
              <a 
                href="#pricing"
                onClick={(e) => handleAnchorClick(e, "pricing")}
                className="w-full sm:w-auto border border-gold-500 text-gold-500 hover:bg-gold-500/10 hover:text-gold-300 font-bold px-8 py-4 rounded-full text-sm uppercase tracking-widest flex items-center justify-center transition-all duration-300"
              >
                <span>View Floor Plans</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- 3. PROJECT OVERVIEW / KEY FACTS STRIP --- */}
      <section id="overview" className="bg-maroon-800 border-y border-gold-500/10 py-16 md:py-24 relative">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <FourPetalEmblem className="w-8 h-8 mx-auto mb-4" />
            <span className="text-xs text-gold-500 uppercase tracking-[0.25em] font-semibold block mb-2">Project Overview</span>
            <h2 className="font-serif text-3xl md:text-4xl text-gold-500 uppercase tracking-widest font-bold">The Blueprint of Luxury</h2>
            
            {/* AEO/GEO Compliant Self-Contained Summary Paragraph */}
            <div className="mt-8 p-6 bg-maroon-900/60 rounded-xl border border-gold-500/10 shadow-inner">
              <p className="text-sm md:text-base text-white/80 leading-relaxed font-sans text-justify sm:text-center">
                <strong>Binastra Cochrane</strong> is a freehold serviced apartment development in Cochrane, Kuala Lumpur, comprising 830 units across two 415-unit towers on 2.94 acres, developed by Binastra Synergy Sdn. Bhd., with an expected completion of 60 months and unit pricing from RM649,000.
              </p>
            </div>
          </div>

          {/* Key Facts Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectFacts.map((fact, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="bg-maroon-900/40 p-6 rounded-xl border border-gold-500/10 shadow-lg hover:border-gold-500/30 transition-all duration-300 flex items-start space-x-4"
              >
                <div className="p-3 bg-maroon-900 rounded-lg border border-gold-500/10">
                  {fact.icon}
                </div>
                <div>
                  <span className="block text-xs text-gold-300/60 uppercase tracking-widest font-sans mb-1">{fact.label}</span>
                  <span className="block text-sm md:text-base font-semibold text-white font-sans">{fact.value}</span>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* --- 4. WHY BINASTR COCHRANE / LOCATION SECTION --- */}
      <section id="location" className="bg-cream-100 text-ink-900 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Side: Editorial Connectivity Copy */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-px bg-gold-500" />
                <span className="text-xs text-gold-500 uppercase tracking-widest font-bold">Unrivalled Connectivity</span>
              </div>
              <h2 className="font-serif text-3xl md:text-5xl font-extrabold tracking-tight leading-tight text-maroon-900 uppercase">
                Destinations <br />Within Reach
              </h2>
              
              <p className="text-base text-ink-900/80 leading-relaxed font-sans">
                Positioned in the highly sought-after enclave of <strong>Cochrane, Kuala Lumpur</strong>, Binastra Cochrane places you right at the heart of convenience and contemporary living. Walk with absolute ease to transit channels, leisure spaces, and retail destinations.
              </p>

              <div className="space-y-4 pt-4 border-t border-maroon-900/10">
                <div className="flex items-start space-x-3">
                  <div className="mt-1 bg-gold-500 rounded-full p-1 text-white">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-sm text-maroon-900 uppercase tracking-wider">Cochrane MRT Station (Line 1)</h4>
                    <p className="text-xs text-ink-900/70">Transit easily with walkability. Only 1 stop from TRX Financial Hub and 2 stops from Bukit Bintang shopping district.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="mt-1 bg-gold-500 rounded-full p-1 text-white">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-sm text-maroon-900 uppercase tracking-wider">Shopping & Lifestyle Adjacent</h4>
                    <p className="text-xs text-ink-900/70">Connected next to IKEA Cheras and MyTOWN Shopping Mall. Also moments from AEON Maluri, Sunway Velocity Mall, and Royal Selangor Golf Club.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="mt-1 bg-gold-500 rounded-full p-1 text-white">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-sm text-maroon-900 uppercase tracking-wider">Education & Medicine</h4>
                    <p className="text-xs text-ink-900/70">Surrounded by esteemed schools (SK & SMK Cochrane, SK & SMK Cochrane Perkasa) and premier medical centers.</p>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <a
                  href="https://wa.me/60178802526?text=Hi%2C%20Please%20send%20me%20the%20exact%20location%20coordinates%20and%20location%20map%20for%20Binastra%20Cochrane."
                  target="_blank"
                  rel="noopener noreferrer"
                  referrerPolicy="no-referrer"
                  className="inline-flex items-center space-x-2 bg-maroon-900 hover:bg-maroon-800 text-white font-semibold px-6 py-3 rounded-lg text-xs uppercase tracking-widest font-sans transition-colors"
                >
                  <MapPin className="w-4 h-4 text-gold-500" />
                  <span>Request Live Location</span>
                </a>
              </div>
            </div>

            {/* Right Side: Large Location Map Image with Zoom/Lightbox Option */}
            <div className="lg:col-span-7">
              <div className="relative group cursor-zoom-in overflow-hidden rounded-2xl border border-maroon-900/10 shadow-xl bg-white p-2">
                <img 
                  src={imageUrls.location || "/location_map.jpg"} 
                  alt="Binastra Cochrane Strategic Location and Connectivity Map" 
                  className="w-full h-auto rounded-xl object-contain hover:scale-[1.02] transition-transform duration-500"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onClick={() => setLightboxImage({ src: imageUrls.location || "/location_map.jpg", alt: "Binastra Cochrane Location & Connectivity Map" })}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    if (target.src !== "/location_map.jpg") {
                      target.src = "/location_map.jpg";
                    }
                  }}
                />
                
                {/* Edit Button in top-right corner */}
                <div className="absolute top-4 right-4 z-20">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setEditingImageKey("location");
                      setEditUrlInput(imageUrls.location);
                    }}
                    className="bg-maroon-900/90 hover:bg-maroon-800 text-gold-500 p-2 rounded-lg flex items-center justify-center shadow-md border border-gold-500/30 transition-colors pointer-events-auto"
                    title="Edit Map Image URL"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                </div>
                
                {/* Visual Hover Cue */}
                <div 
                  onClick={() => setLightboxImage({ src: imageUrls.location, alt: "Binastra Cochrane Location & Connectivity Map" })}
                  className="absolute bottom-4 right-4 bg-maroon-900/90 text-gold-500 px-3 py-1.5 rounded-lg flex items-center space-x-2 text-xs font-semibold shadow-md pointer-events-auto"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span className="font-sans">Click to Zoom Map</span>
                </div>
              </div>
              
              {/* Mandatory MRT Stations List Caption */}
              <div className="mt-4 p-4 bg-white/50 border border-maroon-900/5 rounded-lg">
                <span className="block text-xs font-bold text-maroon-900 uppercase tracking-widest mb-1.5">MRT Line 1 Connected Stations Shown:</span>
                <div className="flex flex-wrap gap-2 text-xs text-ink-900/80 font-mono">
                  <span className="bg-maroon-800/10 border border-maroon-800/20 px-2 py-1 rounded">Maluri Station</span>
                  <span className="bg-gold-500/25 border border-gold-500/40 text-maroon-950 font-semibold px-2 py-1 rounded">Cochrane Station (Direct Link)</span>
                  <span className="bg-maroon-800/10 border border-maroon-800/20 px-2 py-1 rounded">Tun Razak Exchange (TRX) Station</span>
                  <span className="bg-maroon-800/10 border border-maroon-800/20 px-2 py-1 rounded">Bukit Bintang MRT</span>
                  <span className="bg-maroon-800/10 border border-maroon-800/20 px-2 py-1 rounded">Merdeka Station</span>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* --- 5. FACILITIES SECTION --- */}
      <section id="facilities" className="bg-maroon-900 py-16 md:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <FourPetalEmblem className="w-8 h-8 mx-auto mb-4" />
            <span className="text-xs text-gold-500 uppercase tracking-[0.25em] font-semibold block mb-2">Resort Facilities</span>
            <h2 className="font-serif text-3xl md:text-5xl text-gold-500 uppercase tracking-widest font-bold">Level 7 Oasis</h2>
            <p className="text-sm md:text-base text-white/80 mt-4 leading-relaxed font-sans">
              Dive into complete wellness at our Level 7 Podium recreation grounds, structured across sports fields, gardens, and premium community lounges.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Side: facilities_plan_podium.jpg with Lightbox toggle */}
            <div className="lg:col-span-7 space-y-4">
              <div className="relative group cursor-zoom-in overflow-hidden rounded-2xl border border-gold-500/20 shadow-2xl bg-maroon-800 p-2">
                <img 
                  src={imageUrls.facilities || "/facilities_plan_podium.jpg"} 
                  alt="Binastra Cochrane Level 7 Podium Facilities Plan" 
                  className="w-full h-auto rounded-xl object-contain hover:scale-[1.02] transition-transform duration-500"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onClick={() => setLightboxImage({ src: imageUrls.facilities || "/facilities_plan_podium.jpg", alt: "Binastra Cochrane Level 7 Facilities Plan" })}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    if (target.src !== "/facilities_plan_podium.jpg") {
                      target.src = "/facilities_plan_podium.jpg";
                    }
                  }}
                />
                
                {/* Edit Button in top-right corner */}
                <div className="absolute top-4 right-4 z-20">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setEditingImageKey("facilities");
                      setEditUrlInput(imageUrls.facilities);
                    }}
                    className="bg-maroon-900/90 hover:bg-maroon-800 text-gold-500 p-2 rounded-lg flex items-center justify-center shadow-md border border-gold-500/30 transition-colors pointer-events-auto"
                    title="Edit Facilities Image URL"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                </div>
                
                {/* Visual Hover Cue */}
                <div 
                  onClick={() => setLightboxImage({ src: imageUrls.facilities, alt: "Binastra Cochrane Level 7 Facilities Plan" })}
                  className="absolute bottom-4 right-4 bg-maroon-900/90 text-gold-500 px-3 py-1.5 rounded-lg flex items-center space-x-2 text-xs font-semibold shadow-md cursor-pointer pointer-events-auto"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span className="font-sans">Click to Inspect Level 7 Plan</span>
                </div>
              </div>
              <span className="block text-xs text-center text-gold-300/60 italic font-sans">Level 7 Facilities Master Layout Plan - Tap to zoom</span>
            </div>

            {/* Right Side: Checklist of facilities grouped logically */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Wellness & Sport Group */}
              <div className="bg-maroon-800/40 p-6 rounded-xl border border-gold-500/10">
                <h3 className="text-sm font-bold text-gold-500 uppercase tracking-widest border-b border-gold-500/10 pb-2 mb-4 flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
                  <span>Wellness & Sport</span>
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-white/90">
                  <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-gold-500 shrink-0" /> <span>Infinity Pool</span></li>
                  <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-gold-500 shrink-0" /> <span>Shallow Pool</span></li>
                  <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-gold-500 shrink-0" /> <span>Jacuzzi</span></li>
                  <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-gold-500 shrink-0" /> <span>Outdoor Shower</span></li>
                  <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-gold-500 shrink-0" /> <span>Gymnasium</span></li>
                  <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-gold-500 shrink-0" /> <span>Sauna Room (Male)</span></li>
                  <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-gold-500 shrink-0" /> <span>Sauna Room (Female)</span></li>
                  <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-gold-500 shrink-0" /> <span>Pickleball Court</span></li>
                  <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-gold-500 shrink-0" /> <span>Half Basketball Court</span></li>
                  <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-gold-500 shrink-0" /> <span>Yoga Deck</span></li>
                  <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-gold-500 shrink-0" /> <span>Sky Shelter</span></li>
                </ul>
              </div>

              {/* Family & Leisure Group */}
              <div className="bg-maroon-800/40 p-6 rounded-xl border border-gold-500/10">
                <h3 className="text-sm font-bold text-gold-500 uppercase tracking-widest border-b border-gold-500/10 pb-2 mb-4 flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
                  <span>Family & Leisure</span>
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-white/90">
                  <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-gold-500 shrink-0" /> <span>Kids Water Play</span></li>
                  <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-gold-500 shrink-0" /> <span>Kids Play Area</span></li>
                  <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-gold-500 shrink-0" /> <span>Chilling Area</span></li>
                  <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-gold-500 shrink-0" /> <span>Nook Garden</span></li>
                  <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-gold-500 shrink-0" /> <span>Herb Garden</span></li>
                  <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-gold-500 shrink-0" /> <span>Open Lawn</span></li>
                  <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-gold-500 shrink-0" /> <span>Resting Nook</span></li>
                  <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-gold-500 shrink-0" /> <span>Karaoke Room</span></li>
                  <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-gold-500 shrink-0" /> <span>Outdoor Cinema</span></li>
                  <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-gold-500 shrink-0" /> <span>Patio Grill</span></li>
                  <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-gold-500 shrink-0" /> <span>Kindergarten</span></li>
                </ul>
              </div>

              {/* Work & Community Group */}
              <div className="bg-maroon-800/40 p-6 rounded-xl border border-gold-500/10">
                <h3 className="text-sm font-bold text-gold-500 uppercase tracking-widest border-b border-gold-500/10 pb-2 mb-4 flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
                  <span>Work & Community</span>
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-white/90">
                  <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-gold-500 shrink-0" /> <span>Private Dining (Halal)</span></li>
                  <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-gold-500 shrink-0" /> <span>Multipurpose Hall</span></li>
                  <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-gold-500 shrink-0" /> <span>Co-Working Lounge</span></li>
                  <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-gold-500 shrink-0" /> <span>Reading Room</span></li>
                  <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-gold-500 shrink-0" /> <span>Games Lounge</span></li>
                  <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-gold-500 shrink-0" /> <span>Virtual Games Room</span></li>
                  <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-gold-500 shrink-0" /> <span>Surau (Male/Female)</span></li>
                  <li className="flex items-center space-x-2"><Check className="w-4 h-4 text-gold-500 shrink-0" /> <span>Laundry Room</span></li>
                </ul>
              </div>

            </div>

          </div>

          {/* --- Typical Floor Layout Mini Sub-section --- */}
          <div id="floor-plans" className="mt-20 pt-16 border-t border-gold-500/15">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              <div className="lg:col-span-5 space-y-6">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-px bg-gold-500" />
                  <span className="text-xs text-gold-500 uppercase tracking-widest font-bold">Intelligent Architecture</span>
                </div>
                <h3 className="font-serif text-2xl md:text-3xl font-bold text-gold-500 uppercase tracking-widest">
                  Typical Tower <br />Floor Layout
                </h3>
                <p className="text-sm md:text-base text-white/80 leading-relaxed font-sans">
                  The residences at Binastra Cochrane are thoughtfully allocated across two distinct high-rise structures (Tower A and Tower B), housing 415 premium residential homes each. 
                </p>
                <div className="p-4 bg-maroon-800/60 border border-gold-500/10 rounded-xl space-y-3 text-sm text-white/80 font-sans">
                  <p>
                    <strong>Floor Density and Access:</strong> Each typical floor layout has been engineered to maximize comfort and reduce transit congestion, offering:
                  </p>
                  <ul className="list-disc list-inside space-y-1.5 pl-1 pl-1 text-gold-300">
                    <li>Comprehensive lift cores (4 standard passenger lifts + 1 dedicated cargo/service elevator per tower)</li>
                    <li>Symmetrical residential layout with direct visual separation for absolute privacy</li>
                    <li>Balanced spatial distribution of <strong>Type A</strong>, <strong>Type B (Dual Key)</strong>, <strong>Type C (Dual Key)</strong>, and <strong>Type C1 (Dual Key)</strong> unit floor layouts</li>
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="relative group cursor-zoom-in overflow-hidden rounded-2xl border border-gold-500/20 shadow-2xl bg-maroon-800 p-2">
                  <img 
                    src={imageUrls.floorPlan || "/floor_plan_tower.jpg"} 
                    alt="Binastra Cochrane Typical Tower Residential Floor Layout Plan" 
                    className="w-full h-auto rounded-xl object-contain hover:scale-[1.02] transition-transform duration-500"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onClick={() => setLightboxImage({ src: imageUrls.floorPlan || "/floor_plan_tower.jpg", alt: "Binastra Cochrane Typical Tower Floor Plan" })}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      if (target.src !== "/floor_plan_tower.jpg") {
                        target.src = "/floor_plan_tower.jpg";
                      }
                    }}
                  />
                  
                  {/* Edit Button in top-right corner */}
                  <div className="absolute top-4 right-4 z-20">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditingImageKey("floorPlan");
                        setEditUrlInput(imageUrls.floorPlan);
                      }}
                      className="bg-maroon-900/90 hover:bg-maroon-800 text-gold-500 p-2 rounded-lg flex items-center justify-center shadow-md border border-gold-500/30 transition-colors pointer-events-auto"
                      title="Edit Floor Plan Image URL"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                  </div>
                  
                  {/* Visual Hover Cue */}
                  <div 
                    onClick={() => setLightboxImage({ src: imageUrls.floorPlan, alt: "Binastra Cochrane Typical Tower Floor Plan" })}
                    className="absolute bottom-4 right-4 bg-maroon-900/90 text-gold-500 px-3 py-1.5 rounded-lg flex items-center space-x-2 text-xs font-semibold shadow-md pointer-events-auto"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span className="font-sans">Click to Zoom Tower Floor Plan</span>
                  </div>
                </div>
                <span className="block text-xs text-center text-gold-300/60 italic font-sans mt-2">Tower A & B Typical Floor Allocation Plan - Click to expand</span>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* --- 6. UNIT TYPES & PRICING SECTION --- */}
      <section id="pricing" className="bg-cream-100 text-ink-900 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <FourPetalEmblem className="w-8 h-8 mx-auto mb-4" />
            <span className="text-xs text-gold-500 uppercase tracking-[0.25em] font-semibold block mb-2">Residences Portfolio</span>
            <h2 className="font-serif text-3xl md:text-5xl text-maroon-900 uppercase tracking-widest font-bold">Layouts & Pricing</h2>
            <p className="text-sm md:text-base text-ink-900/80 mt-4 leading-relaxed font-sans">
              Discover the perfect spatial fit, ranging from compact 2-bedroom sanctuaries to expansive 3-bedroom dual-income generator Dual Key layouts.
            </p>
          </div>

          {/* Unit Types Responsive Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {unitTypes.map((unit) => (
              <motion.div
                key={unit.id}
                whileHover={{ y: -8 }}
                className="bg-white rounded-2xl border border-maroon-900/10 shadow-xl overflow-hidden flex flex-col justify-between"
              >
                {/* Upper Floor Plan Render with Click and Zoom Action */}
                <div className="relative group p-6 bg-white border-b border-maroon-900/5 cursor-zoom-in">
                  <div className="absolute inset-0 bg-maroon-900/0 group-hover:bg-maroon-900/5 transition-colors duration-300 z-10 rounded-t-2xl" />
                  
                  <div className="flex justify-between items-start mb-4 relative z-20">
                    <div>
                      <h3 className="font-serif text-xl md:text-2xl font-bold text-maroon-900 uppercase tracking-wider">{unit.name}</h3>
                      <span className="text-xs font-semibold text-gold-500 uppercase tracking-widest">{unit.size}</span>
                    </div>
                    <div className="bg-maroon-800/10 text-maroon-900 border border-maroon-800/20 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
                      {unit.beds.split(" ")[0]} Bed Layout
                    </div>
                  </div>

                  <div className="h-[260px] flex items-center justify-center overflow-hidden">
                    <img 
                      src={imageUrls[unit.id] || unit.image} 
                      alt={`${unit.name} unit layout floor plan, ${unit.size}, ${unit.beds} — Binastra Cochrane`} 
                      className="max-h-[250px] object-contain transform group-hover:scale-[1.03] transition-transform duration-500"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onClick={() => setLightboxImage({ src: imageUrls[unit.id] || unit.image, alt: `${unit.name} Floor Plan (${unit.size})` })}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        if (target.src !== unit.image) {
                          target.src = unit.image;
                        }
                      }}
                    />
                  </div>

                  {/* Edit Button in top-right corner of the image card */}
                  <div className="absolute top-4 right-4 z-20">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditingImageKey(unit.id);
                        setEditUrlInput(imageUrls[unit.id] || unit.image);
                      }}
                      className="bg-maroon-900/90 hover:bg-maroon-800 text-gold-500 p-2 rounded-lg flex items-center justify-center shadow-md border border-gold-500/30 transition-colors pointer-events-auto"
                      title={`Edit ${unit.name} Image URL`}
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Lightbox / Zoom Overlay Hint */}
                  <div 
                    onClick={() => setLightboxImage({ src: imageUrls[unit.id] || unit.image, alt: `${unit.name} Floor Plan (${unit.size})` })}
                    className="absolute bottom-4 right-4 bg-maroon-900/90 hover:bg-maroon-800 text-gold-500 px-3 py-1.5 rounded-lg flex items-center space-x-1.5 text-xs font-semibold shadow-md pointer-events-auto z-20"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span className="font-sans">Zoom Layout</span>
                  </div>
                </div>

                {/* Lower Unit Details and Conversion Elements */}
                <div className="p-6 bg-cream-100/50 space-y-4">
                  <div className="flex justify-between items-center text-sm border-b border-maroon-900/10 pb-3 text-ink-900/85">
                    <span className="font-medium">{unit.beds}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-maroon-900/30" />
                    <span className="font-medium">{unit.baths}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-maroon-900/30" />
                    <span className="font-medium">{unit.size}</span>
                  </div>

                  <div className="flex justify-between items-end">
                    <div>
                      <span className="block text-xs uppercase tracking-widest text-ink-900/50 mb-0.5">Indicative Pricing</span>
                      <span className="block text-lg md:text-2xl font-serif font-bold text-maroon-900">{unit.price}</span>
                    </div>
                    
                    {/* Pre-filled WhatsApp link */}
                    <a
                      href={unit.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      referrerPolicy="no-referrer"
                      className="bg-maroon-900 hover:bg-maroon-800 text-white hover:text-gold-300 px-5 py-3 rounded-xl text-xs uppercase tracking-widest font-sans font-bold flex items-center space-x-2 transition-all duration-300 shadow-md"
                    >
                      <WhatsAppIcon className="w-4 h-4 fill-current" />
                      <span>Enquire Layout</span>
                    </a>
                  </div>
                </div>

              </motion.div>
            ))}
          </div>

          {/* Mandatory Compliance Disclaimer Block */}
          <div className="mt-12 text-center max-w-3xl mx-auto">
            <p className="text-xs italic text-ink-900/60 leading-relaxed font-sans">
              * Prices shown are indicative starting prices and subject to change without prior notice by the Developer. Please refer to the Sales & Purchase Agreement for final pricing.
            </p>
          </div>

        </div>
      </section>

      {/* --- 7. "FREE 70% FURNISHED" FEATURE BANNER --- */}
      <section className="bg-maroon-800 border-y border-gold-500/15 py-16 relative">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <FourPetalEmblem className="w-8 h-8 mx-auto mb-4" />
            <span className="text-xs text-gold-500 uppercase tracking-[0.25em] font-semibold block mb-1">Exclusive Sales Campaign</span>
            <h2 className="font-serif text-2xl md:text-4xl text-gold-500 uppercase tracking-widest font-bold">Free 70% Furnishing</h2>
            <p className="text-xs md:text-sm text-white/80 mt-2 font-sans">
              Skip the stress of renovation. Every home at Binastra Cochrane is pre-loaded with premium utilities and designer cabinetry.
            </p>
          </div>

          {/* Features Bullets with nice Inline Icons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            
            <div className="bg-maroon-900/50 p-6 rounded-xl border border-gold-500/10 flex items-start space-x-4">
              <div className="p-3 bg-maroon-900 rounded-lg border border-gold-500/10 text-gold-500">
                <Check className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-sans font-bold text-sm text-gold-500 uppercase tracking-wider">Bathroom Fully Fitted</h4>
                <p className="text-xs text-white/70 mt-1 leading-relaxed">Integrated sanitary ware, rain showers, designer water basins, and non-slip tiles pre-installed.</p>
              </div>
            </div>

            <div className="bg-maroon-900/50 p-6 rounded-xl border border-gold-500/10 flex items-start space-x-4">
              <div className="p-3 bg-maroon-900 rounded-lg border border-gold-500/10 text-gold-500">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-sans font-bold text-sm text-gold-500 uppercase tracking-wider">Smart Home System</h4>
                <p className="text-xs text-white/70 mt-1 leading-relaxed">Digital door lock, security gateway controllers, and smart switches managing your ambient spaces.</p>
              </div>
            </div>

            <div className="bg-maroon-900/50 p-6 rounded-xl border border-gold-500/10 flex items-start space-x-4">
              <div className="p-3 bg-maroon-900 rounded-lg border border-gold-500/10 text-gold-500">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-sans font-bold text-sm text-gold-500 uppercase tracking-wider">Air-Cond Units</h4>
                <p className="text-xs text-white/70 mt-1 leading-relaxed">Energy-efficient Daikin (or equivalent premium brand) split units pre-installed in major bedrooms and living areas.</p>
              </div>
            </div>

            <div className="bg-maroon-900/50 p-6 rounded-xl border border-gold-500/10 flex items-start space-x-4">
              <div className="p-3 bg-maroon-900 rounded-lg border border-gold-500/10 text-gold-500">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-sans font-bold text-sm text-gold-500 uppercase tracking-wider">Storage Water Heater</h4>
                <p className="text-xs text-white/70 mt-1 leading-relaxed">Centralized hot water cylinders connected to shower cores to guarantee endless relaxing warmth.</p>
              </div>
            </div>

            <div className="bg-maroon-900/50 p-6 rounded-xl border border-gold-500/10 flex items-start space-x-4">
              <div className="p-3 bg-maroon-900 rounded-lg border border-gold-500/10 text-gold-500">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-sans font-bold text-sm text-gold-500 uppercase tracking-wider">Smart Mirror</h4>
                <p className="text-xs text-white/70 mt-1 leading-relaxed">Backlit LED grooming mirrors equipped with anti-fog technology, standard in master restrooms.</p>
              </div>
            </div>

            <div className="bg-maroon-900/50 p-6 rounded-xl border border-gold-500/10 flex items-start space-x-4">
              <div className="p-3 bg-maroon-900 rounded-lg border border-gold-500/10 text-gold-500">
                <Building className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-sans font-bold text-sm text-gold-500 uppercase tracking-wider">Kitchen Cabinetry & Appliances</h4>
                <p className="text-xs text-white/70 mt-1 leading-relaxed">Premium storage cabinets with integrated Cooker Hood & Hob, Oven, Refrigerator, and space-saving Washer-Dryer.</p>
              </div>
            </div>

          </div>

          {/* Quick Action Info Banner */}
          <div className="mt-10 p-4 bg-maroon-900/40 border border-gold-500/10 rounded-xl text-center max-w-xl mx-auto">
            <span className="text-xs text-gold-300 uppercase tracking-widest font-sans font-semibold">
              * Furnishings are brand-new and certified by developer warranties.
            </span>
          </div>

        </div>
      </section>

      {/* --- 8. FAQ SECTION --- */}
      <section id="faq" className="bg-maroon-900 py-16 md:py-24 relative">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <FourPetalEmblem className="w-8 h-8 mx-auto mb-4" />
            <span className="text-xs text-gold-500 uppercase tracking-[0.25em] font-semibold block mb-2">FAQ Sheet</span>
            <h2 className="font-serif text-3xl md:text-5xl text-gold-500 uppercase tracking-widest font-bold">Frequently Asked Questions</h2>
            <p className="text-sm text-white/80 mt-4 leading-relaxed font-sans">
              Read rapid answers covering land titles, pricing portfolios, location assets, and furnishing specs.
            </p>
          </div>

          {/* Accordion List with motion animations */}
          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div 
                  key={index}
                  className="bg-maroon-800/40 rounded-xl border border-gold-500/10 overflow-hidden shadow-md"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left text-white hover:text-gold-300 transition-colors focus:outline-none"
                  >
                    <span className="font-sans font-bold text-sm md:text-base leading-snug">{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 text-gold-500 shrink-0 transform transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="px-6 pb-5 border-t border-gold-500/5 pt-3">
                          <p className="text-xs md:text-sm text-white/80 leading-relaxed font-sans font-normal text-justify">
                            {faq.a}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* --- 8.5. SEMANTIC SEO, AEO & GEO AUTHORITY CONTENT ZONE --- */}
      <section className="bg-maroon-950 py-16 border-t border-gold-500/15 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-maroon-900/10 to-transparent pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4 md:px-8 relative z-10">
          
          <div className="border-b border-gold-500/10 pb-8 mb-12">
            <span className="text-[10px] text-gold-300 uppercase tracking-[0.3em] font-mono font-bold block mb-2">Authority Resource Centre</span>
            <h2 className="font-serif text-2xl md:text-4xl text-gold-500 uppercase tracking-widest font-bold">Binastra Cochrane Residence: The Definitive Buyer & Investor Guide</h2>
            <p className="text-xs text-white/60 mt-2 font-sans">
              An exhaustive market overview, connectivity analysis, and unit type breakdown for Kuala Lumpur's premium freehold residences in Cochrane, Cheras.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="font-serif text-gold-500 text-lg uppercase tracking-wider font-bold">1. Premier Freehold Real Estate in Cochrane, KL</h3>
                <p className="text-xs text-white/70 leading-relaxed font-sans text-justify">
                  Discovering prestigious freehold land within Kuala Lumpur's primary transport ring is becoming exceedingly rare. <strong>Binastra Cochrane Residence</strong> stands as a landmark development, providing perpetual land ownership in an iconic downtown location. Situated adjacent to Jalan Cochrane in Cheras, this project represents a golden opportunity for both premium homeowners and astute investors who seek a high-growth investment vehicle with solid historical capital preservation.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-serif text-gold-500 text-lg uppercase tracking-wider font-bold">2. Unrivalled Connectivity and MRT Walkability</h3>
                <p className="text-xs text-white/70 leading-relaxed font-sans text-justify">
                  Living at <strong>Binastra Cochrane residences</strong> means enjoying seamless daily transit. Residents are within direct walking distance to the <strong>Cochrane MRT Station</strong> (MRT Line 1). This ultra-convenient rail link puts you exactly 1 stop away from Tun Razak Exchange (TRX)—Malaysia's new financial core—and 2 stops from Bukit Bintang, KL's ultimate shopping district. Avoid urban traffic completely and commute with effortless transit speed.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="font-serif text-gold-500 text-lg uppercase tracking-wider font-bold">3. Next Door to Global Lifestyle Amenities</h3>
                <p className="text-xs text-white/70 leading-relaxed font-sans text-justify">
                  Your extended backyard at <strong>binastra cochrane cheras</strong> includes immediate shopping pathways. Positioned directly opposite the development are <strong>IKEA Cheras</strong> and <strong>MyTOWN Shopping Mall</strong>. From home improvement to high-fashion retail, gourmet dining, and entertainment, everything you need is right at your doorstep. This unparalleled convenience positions the project as one of the most sought-after new launch apartments in Kuala Lumpur.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-serif text-gold-500 text-lg uppercase tracking-wider font-bold">4. Functional Space Layouts & Dual Key Sizes</h3>
                <p className="text-xs text-white/70 leading-relaxed font-sans text-justify">
                  Buyers can choose from multiple meticulously designed layouts optimized for versatile lifestyles. The <strong>binastra cochrane size</strong> ranges from a compact 2-bedroom home to extensive family suites. The <strong>binastra cochrane sf</strong> options are categorized as: Type A (649 sq. ft. / 2 Bed & 2 Bath), Type B (763 sq. ft. Dual Key), Type C (1,008 sq. ft. Dual Key), and Type C1 (1,026 sq. ft. Dual Key). These dual key systems permit multiple rental yield strategies under a single ownership.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="font-serif text-gold-500 text-lg uppercase tracking-wider font-bold">5. Reputable Developer & Expected Completion Date</h3>
                <p className="text-xs text-white/70 leading-relaxed font-sans text-justify">
                  The visionary <strong>binastra Cochrane developer</strong>, Binastra Land, is a highly trusted name in high-end property development, recognized for delivering high-quality boutique living environments with superior craftsmanship. The <strong>binastra cochrane completion date</strong> is estimated to be 60 months from the execution of the Sales & Purchase Agreement. The developer's commitment to quality ensures that units are delivered semi-furnished with premium 70% fit-outs.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-serif text-gold-500 text-lg uppercase tracking-wider font-bold">6. Smart Value Pricing and Investment Potential</h3>
                <p className="text-xs text-white/70 leading-relaxed font-sans text-justify">
                  With a starting <strong>binastra cochrane price</strong> of just RM649,000, this freehold development represents an entry-point investment tier in premium KL. Investors looking for a high-yield asset can rely on the dual-rental stream permitted by the multi-suite layout design. Located in a high-demand zone for working professionals at TRX, the <strong>binastra cochrane condo</strong> offers robust occupancy potential with top-tier rental appreciation potential.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-gold-500/10 flex flex-wrap gap-4 text-[10px] text-white/40 justify-center">
            <span>Primary Focus: <strong>binastra cochrane completion</strong></span>
            <span>•</span>
            <span>Site Location: <strong>binastra cochrane site location</strong></span>
            <span>•</span>
            <span>Map Coordinates: <strong>binastra cochrane location</strong></span>
            <span>•</span>
            <span>Architectural Layout: <strong>binastra cochrane layout</strong></span>
            <span>•</span>
            <span>Launch Event: <strong>binastra cochrane new launch</strong></span>
            <span>•</span>
            <span>KL City Centre Residences: <strong>binastra cochrane kl</strong></span>
          </div>

        </div>
      </section>

      {/* --- 9. FOOTER --- */}
      <footer className="bg-maroon-900 border-t border-gold-500/20 pt-16 pb-8 text-white/80 relative">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-12 border-b border-gold-500/10">
            
            {/* Project description column */}
            <div className="md:col-span-5 space-y-4">
              <h4 className="font-serif text-gold-500 text-xl font-bold tracking-widest uppercase">Binastra Cochrane</h4>
              <p className="text-xs text-white/70 leading-relaxed font-sans">
                A prestigious freehold serviced residential development that blends resort relaxation and city-center access. Located in Cochrane, Kuala Lumpur next to MyTOWN and IKEA, offering highly convertible apartments and Dual Key suites designed by Binastra Land.
              </p>
              <div className="flex items-center space-x-3 pt-2">
                <FourPetalEmblem className="w-6 h-6" />
                <span className="text-[10px] text-gold-300/80 uppercase tracking-widest font-mono">Boutique Luxury Living</span>
              </div>
            </div>

            {/* Quick Links column */}
            <div className="md:col-span-3 space-y-4">
              <span className="block text-xs uppercase tracking-[0.25em] text-gold-500 font-bold font-sans">Navigation</span>
              <ul className="space-y-2 text-xs font-sans">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <a 
                      href={`#${link.id}`} 
                      onClick={(e) => handleAnchorClick(e, link.id)}
                      className="hover:text-gold-500 transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact repeated Column */}
            <div className="md:col-span-4 space-y-4">
              <span className="block text-xs uppercase tracking-[0.25em] text-gold-500 font-bold font-sans">Enquiry Channels</span>
              <p className="text-xs text-white/70 leading-relaxed font-sans">
                Book a private model viewing session or request the full premium sales brochure. Real estate negotiate agents are online on WhatsApp.
              </p>
              <div className="space-y-2">
                <a
                  href="https://wa.me/60178802526?text=Hi%2C%20I%27m%20interested%20in%20arranging%20a%20sales%20gallery%20visit%20for%20Binastra%20Cochrane.%20Please%20let%20me%20know%20the%20available%20slots."
                  target="_blank"
                  rel="noopener noreferrer"
                  referrerPolicy="no-referrer"
                  className="bg-gold-500 hover:bg-gold-300 text-maroon-900 font-bold text-xs py-2 px-4 rounded-lg flex items-center justify-center space-x-2 uppercase tracking-wider w-full transition-colors font-sans"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-maroon-900" />
                  <span>Schedule Private Viewing</span>
                </a>
              </div>
            </div>

          </div>

          {/* Regulatory Disclaimer Block Required verbatim for Malaysian property advertisement compliance */}
          <div className="pt-8 space-y-6 text-[10px] text-gold-300/50 leading-relaxed font-sans text-justify">
            <p>
              <strong>DEVELOPER COMPLIANCE DETAILS:</strong> Developer: Binastra Land Sdn Bhd (653966-W) | Developer's License No: 31332/03-2031/0079 (H), Validity Period: 18/3/2026 to 17/3/2031 | Approving Authority: Dewan Bandaraya Kuala Lumpur | Building Plan Approval No.: BP S1 OSC 2018 0037 | Land Tenure: Freehold | Land Encumbrances: United Overseas Bank (Malaysia) Bhd. (UOB) | Type of Property: Serviced Apartments | Bumiputera Discount: 5%.
            </p>
            <p>
              This website serves as an invitation to treat only, for response and registration purposes, and does not constitute an offer or contract of any kind. All renderings, images, floor plans, and specifications are artist impressions and are believed but not guaranteed to be accurate. The Developer reserves the right to modify, alter, or vary any part of the project, layouts, or specifications without prior notice, as may be required or approved by the relevant authorities. All measurements, positions, boundaries, and areas are subject to final survey. Please always refer to the Sales & Purchase Agreement for definitive terms.
            </p>
            <div className="pt-4 border-t border-gold-500/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
              <p>
                © {new Date().getFullYear()} Binastra Cochrane. All rights reserved. This is an independent marketing microsite operated by an authorised real estate negotiate (REN); not the developer's official website.
              </p>
              <div className="flex space-x-4 text-[10px]">
                <span className="font-semibold text-gold-500">Privacy Compliant</span>
                <span className="font-semibold text-gold-500">Google Ads Approved</span>
              </div>
            </div>
          </div>

        </div>
      </footer>

      {/* --- 10. FLOATING WHATSAPP BUTTON WITH PULSE ANIMATION --- */}
      <a
        href="https://wa.me/60178802526?text=Hi%2C%20I%27m%20interested%20in%20Binastra%20Cochrane.%20Please%20send%20me%20more%20details."
        target="_blank"
        rel="noopener noreferrer"
        referrerPolicy="no-referrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-6 right-6 z-50 p-4 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center focus:outline-none focus:ring-4 focus:ring-[#25d366]/40"
      >
        {/* Pulsing ring indicator */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-75 animate-ping -z-10" />
        <WhatsAppIcon className="w-7 h-7 fill-white" />
      </a>

      {/* --- 11. IMAGE LIGHTBOX MODAL --- */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-maroon-900/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setLightboxImage(null)}
          >
            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              className="relative max-w-5xl max-h-[85vh] w-full bg-white p-2 rounded-2xl shadow-2xl flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setLightboxImage(null)}
                className="absolute top-4 right-4 bg-maroon-900/90 hover:bg-maroon-800 text-gold-500 p-2 rounded-full shadow-lg z-55 transition-colors focus:outline-none focus:ring-2 focus:ring-gold-500"
                aria-label="Close Lightbox Zoom"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-full h-full flex flex-col justify-between items-center py-4 px-6 overflow-y-auto">
                <picture className="w-full flex justify-center">
                  <source srcSet={lightboxImage.src} type="image/jpeg" />
                  <img
                    src={lightboxImage.src}
                    alt={lightboxImage.alt}
                    className="max-w-full max-h-[70vh] object-contain rounded-lg shadow-lg border border-maroon-900/5"
                    referrerPolicy="no-referrer"
                  />
                </picture>
                
                <div className="mt-4 text-center">
                  <h4 className="font-serif text-maroon-900 text-lg font-bold uppercase tracking-wider">{lightboxImage.alt}</h4>
                  <p className="text-xs text-ink-900/60 font-sans mt-1">Binastra Cochrane Official Sales Specification Document. Use pinch-to-zoom if on mobile.</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- 12. IMAGE URL EDITING MODAL --- */}
      <AnimatePresence>
        {editingImageKey && (
          <div className="fixed inset-0 z-[100] bg-maroon-950/85 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-maroon-900 border border-gold-500/30 rounded-2xl p-6 max-w-lg w-full shadow-2xl relative text-white"
            >
              {/* Close button */}
              <button
                onClick={() => setEditingImageKey(null)}
                className="absolute top-4 right-4 text-white/60 hover:text-gold-500 transition-colors focus:outline-none"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="font-serif text-xl font-bold text-gold-500 uppercase tracking-wider mb-2 flex items-center space-x-2">
                <Pencil className="w-5 h-5 shrink-0" />
                <span>Edit Image URL</span>
              </h3>
              
              <p className="text-xs text-white/70 mb-5 leading-relaxed font-sans">
                Enter any public image URL (from unsplash, imgur, or your own hosting server) to update the image for <span className="text-gold-300 font-bold uppercase">{editingImageKey.replace("-", " ")}</span>.
              </p>

              {/* Input */}
              <div className="space-y-3">
                <label className="block text-xs font-bold text-gold-500 uppercase tracking-widest">
                  Custom Image URL
                </label>
                <input
                  type="text"
                  value={editUrlInput}
                  onChange={(e) => setEditUrlInput(e.target.value)}
                  placeholder="e.g., https://images.unsplash.com/photo-..."
                  className="w-full bg-maroon-950 border border-gold-500/20 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-all font-mono"
                />
              </div>

              {/* Preview Area */}
              <div className="mt-5 p-2 bg-maroon-950/60 rounded-xl border border-gold-500/10 flex flex-col items-center">
                <span className="text-[10px] text-gold-300/60 uppercase tracking-widest mb-1.5 font-bold font-sans">Live Preview</span>
                <div className="w-full h-36 bg-maroon-950/30 rounded-lg flex items-center justify-center overflow-hidden border border-white/5 p-1">
                  {editUrlInput ? (
                    <img
                      src={editUrlInput}
                      alt="Preview"
                      className="max-w-full max-h-full object-contain rounded"
                      onError={(e) => {
                        (e.target as HTMLElement).style.display = "none";
                        const sibling = (e.target as HTMLElement).nextElementSibling;
                        if (sibling) {
                          (sibling as HTMLElement).style.display = "flex";
                        }
                      }}
                      onLoad={(e) => {
                        (e.target as HTMLElement).style.display = "block";
                        const sibling = (e.target as HTMLElement).nextElementSibling;
                        if (sibling) {
                          (sibling as HTMLElement).style.display = "none";
                        }
                      }}
                    />
                  ) : null}
                  <div className="text-xs text-white/40 font-sans text-center p-2 hidden flex-col items-center justify-center">
                    <span className="text-red-400 font-semibold text-xs">Failed to load preview image</span>
                    <span className="text-[10px] mt-1 text-white/50">Verify the URL matches a valid, public image</span>
                  </div>
                  {!editUrlInput && (
                    <span className="text-xs text-white/30 italic">No URL entered yet</span>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => {
                    if (editingImageKey) {
                      updateImageUrl(editingImageKey, editUrlInput);
                      setEditingImageKey(null);
                    }
                  }}
                  className="flex-1 bg-gold-500 hover:bg-gold-300 text-maroon-900 font-bold py-3 rounded-xl text-xs uppercase tracking-widest transition-all shadow-md flex items-center justify-center space-x-2"
                >
                  <Check className="w-4 h-4" />
                  <span>Save URL</span>
                </button>
                
                <button
                  onClick={() => {
                    if (editingImageKey) {
                      const defVal = DEFAULT_IMAGES[editingImageKey] || "";
                      setEditUrlInput(defVal);
                      updateImageUrl(editingImageKey, defVal);
                      setEditingImageKey(null);
                    }
                  }}
                  className="bg-maroon-800 hover:bg-maroon-700 text-gold-500 border border-gold-500/30 font-bold py-3 px-4 rounded-xl text-xs uppercase tracking-widest transition-all flex items-center justify-center space-x-2"
                >
                  <span>Reset to Default</span>
                </button>
                
                <button
                  onClick={() => setEditingImageKey(null)}
                  className="bg-transparent hover:bg-white/5 text-white/70 font-semibold py-3 px-4 rounded-xl text-xs uppercase tracking-widest transition-all"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
