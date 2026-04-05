"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  X,
  ExternalLink,
  ArrowRight,
  MapPin,
  Menu,
  CheckCircle2,
} from "lucide-react";

// ============================================================================
// BRAND ICONS (Inline SVGs to guarantee they never break or go missing)
// ============================================================================
const BrandIcons = {
  Github: (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  ),
  Twitter: (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  Linkedin: (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  Dribbble: (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0s12 5.385 12 12-5.385 12-12 12zm10.12-10.358c-.35-.11-3.17-.953-6.384-.438 1.34 3.684 1.887 6.684 1.992 7.308 2.3-1.555 3.936-4.02 4.395-6.87zm-6.115 7.808c-.153-.9-.75-4.032-2.19-7.77l-.066.02c-5.79 2.015-7.86 6.025-8.04 6.4 1.73 1.358 3.967 2.166 6.38 2.166 1.406 0 2.75-.24 3.916-.816zm-9.112-2.04c.16-.365 2.4-4.305 7.937-6.299l.38-.138c-.356-1.006-.774-2.062-1.26-3.113-4.652 1.372-8.905 1.442-9.252 1.445-.04 1.12.183 2.213.627 3.22.42 1.706 1.625 3.328 1.568 4.885zm-1.557-6.257c.394-.005 4.516-.11 8.948-1.545C13.255 4.975 11.83 3.19 11.66 2.99 8.784 3.82 6.38 5.8 4.9 8.44c1.077.014 2.628.01 4.436.713zm9.646-6.62c.166.19 1.568 1.95 2.686 4.606 2.872-.72 4.654-2.203 4.81-2.34-1.263-1.66-3.056-2.906-5.11-3.48-1.407.037-3.125.438-5.068 1.25l2.682-.036zm5.835 3.738c-.15.13-1.848 1.55-4.57 2.247.456 1.054.876 2.14 1.246 3.224 2.946-.425 5.485.346 5.864.475-.125-2.182-1.026-4.17-2.54-5.946z" />
    </svg>
  ),
};

// ============================================================================
// DATA CONFIGURATION (Ideal for a separate data.ts file in Next.js)
// ============================================================================
const PORTFOLIO_DATA = {
  personalInfo: {
    name: "Alexia Vance",
    role: "Senior Visual Designer",
    tagline: "Distilling complexity into elegant visual experiences.",
    bio: "I partner with forward-thinking brands and startups to create digital products that are not only highly functional but visually unforgettable. My approach bridges the gap between deep user psychology and refined aesthetic minimalism.",
    location: "New York, NY",
    contactEmail: "hello@alexiavance.design",
  },
  socialLinks: [
    { name: "Dribbble", url: "#", icon: BrandIcons.Dribbble },
    { name: "LinkedIn", url: "#", icon: BrandIcons.Linkedin },
    { name: "Twitter", url: "#", icon: BrandIcons.Twitter },
    { name: "GitHub", url: "#", icon: BrandIcons.Github },
  ],
  services: [
    {
      title: "UI/UX Design",
      desc: "Creating intuitive, accessible, and highly engaging user interfaces for web and mobile applications.",
    },
    {
      title: "Brand Identity",
      desc: "Developing cohesive visual systems, from typography and color palettes to full brand guidelines.",
    },
    {
      title: "Design Systems",
      desc: "Architecting scalable, reusable component libraries to streamline product development.",
    },
    {
      title: "Art Direction",
      desc: "Leading the visual narrative for campaigns, digital platforms, and editorial content.",
    },
  ],
  experience: [
    {
      role: "Lead Product Designer",
      company: "Stripe",
      period: "2021 - Present",
      desc: "Leading a core design team focused on financial dashboards and merchant experiences.",
    },
    {
      role: "Senior UX Designer",
      company: "Airbnb",
      period: "2018 - 2021",
      desc: "Redesigned the host onboarding flow, increasing completion rates by 24%.",
    },
    {
      role: "Visual Designer",
      company: "Pentagram",
      period: "2015 - 2018",
      desc: "Worked alongside partners on global brand identities and editorial layouts.",
    },
  ],
  gallery: [
    {
      id: "p1",
      title: "Lumina Identity",
      category: "Branding",
      image:
        "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?q=80&w=2400&auto=format&fit=crop",
      shortDesc:
        "A stark, minimalist brand identity for an architectural lighting firm.",
      longDesc:
        "Lumina approached me to redesign their entire visual identity. The goal was to capture the essence of light manipulation without relying on cliché bulb motifs. Through stark contrast, pure geometric forms, and a muted monochromatic palette, the new identity reflects the architectural precision of their work.",
      tools: ["Illustrator", "Figma", "Photoshop"],
      link: "https://example.com",
    },
    {
      id: "p2",
      title: "Aura Fintech App",
      category: "Product Design",
      image:
        "https://images.unsplash.com/photo-1618761714954-0b8cd0026356?q=80&w=2370&auto=format&fit=crop",
      shortDesc:
        "Mobile banking experience stripped down to its absolute essentials.",
      longDesc:
        "Aura is a conceptual fintech application aimed at reducing the anxiety associated with personal finance management. By utilizing generous whitespace, soothing gradients, and highly legible typography, the app transforms banking from a chore into a calming daily ritual.",
      tools: ["Figma", "Framer", "Protopie"],
    },
    {
      id: "p3",
      title: "Abstract Explorations 04",
      category: "Digital Art",
      image:
        "https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=2370&auto=format&fit=crop",
      shortDesc: "A series of generative landscapes exploring color theory.",
      longDesc:
        "This series was created using custom algorithms to generate fluid, flowing landscapes. It serves as an exploration of color theory and algorithmic constraints, resulting in organic forms that feel simultaneously alien and familiar.",
      tools: ["Processing", "p5.js", "WebGL"],
    },
    {
      id: "p4",
      title: "Nové Editorial Grid",
      category: "Web Design",
      image:
        "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=2370&auto=format&fit=crop",
      shortDesc:
        "A brutalist, grid-centric editorial layout for a fashion magazine.",
      longDesc:
        "Designed for a boutique fashion publication, the Nové editorial template breaks traditional web layout rules. It embraces raw structure, exposing the underlying grid to create a brutalist yet sophisticated reading experience.",
      tools: ["Next.js", "Tailwind CSS", "Figma"],
      link: "https://example.com",
    },
    {
      id: "p5",
      title: "Kinetic Typography",
      category: "Motion Design",
      image:
        "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2370&auto=format&fit=crop",
      shortDesc: "Experimental motion posters exploring rhythm and pacing.",
      longDesc:
        "A personal project dedicated to mastering kinetic typography. Each poster in this series takes a simple word or phrase and transforms it into a living, breathing composition through precise keyframing and easing curves.",
      tools: ["After Effects", "Cinema 4D"],
    },
    {
      id: "p6",
      title: "Vesper Chair Concept",
      category: "Industrial Design",
      image:
        "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?q=80&w=2400&auto=format&fit=crop",
      shortDesc:
        "Minimalist furniture concept focusing on sustainable materials.",
      longDesc:
        "The Vesper Chair is an exploration of form and sustainability. Designed to be flat-packed and assembled without hardware, it uses tension and precision-cut joints to maintain structural integrity.",
      tools: ["Blender", "AutoCAD", "Keyshot"],
    },
  ],
};

// ============================================================================
// REUSABLE UI COMPONENTS (Design System)
// ============================================================================

const Button = ({
  children,
  variant = "primary",
  className = "",
  ...props
}) => {
  const baseStyle =
    "inline-flex items-center justify-center rounded-full text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 disabled:pointer-events-none disabled:opacity-50";
  const variants = {
    primary:
      "bg-neutral-950 text-white hover:bg-neutral-800 hover:shadow-lg hover:-translate-y-0.5 px-8 py-3.5",
    secondary:
      "bg-neutral-100 text-neutral-900 hover:bg-neutral-200 px-8 py-3.5",
    outline:
      "border border-neutral-200 bg-transparent hover:bg-neutral-50 text-neutral-900 px-8 py-3.5",
    ghost: "hover:bg-neutral-100 text-neutral-900 px-4 py-2",
  };

  return (
    <button
      className={`${baseStyle} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

const Input = ({ label, id, type = "text", ...props }) => (
  <div className="space-y-2 w-full">
    <label htmlFor={id} className="text-sm font-medium text-neutral-900">
      {label}
    </label>
    <input
      id={id}
      type={type}
      className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-sm transition-colors focus:outline-none focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950"
      {...props}
    />
  </div>
);

const Textarea = ({ label, id, ...props }) => (
  <div className="space-y-2 w-full">
    <label htmlFor={id} className="text-sm font-medium text-neutral-900">
      {label}
    </label>
    <textarea
      id={id}
      rows={4}
      className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-sm transition-colors focus:outline-none focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950 resize-none"
      {...props}
    />
  </div>
);

const SectionHeading = ({ children, subtitle }) => (
  <div className="mb-12 md:mb-16">
    {subtitle && (
      <p className="text-sm font-semibold uppercase tracking-widest text-neutral-400 mb-3">
        {subtitle}
      </p>
    )}
    <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-neutral-950">
      {children}
    </h2>
  </div>
);

// ============================================================================
// PAGE SECTIONS
// ============================================================================

const HeroSection = () => (
  <section
    id="home"
    className="pt-32 pb-20 md:pt-48 md:pb-32 px-6 md:px-12 container mx-auto"
  >
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-5xl"
    >
      <div className="flex items-center gap-2 mb-8">
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
        </span>
        <span className="text-sm font-medium text-neutral-500 uppercase tracking-wider">
          Available for freelance
        </span>
      </div>

      <h1 className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-tighter leading-[1.05] mb-8 text-neutral-950">
        {PORTFOLIO_DATA.personalInfo.tagline}
      </h1>
      <p className="text-xl md:text-2xl text-neutral-500 leading-relaxed max-w-3xl mb-12 font-light">
        {PORTFOLIO_DATA.personalInfo.bio}
      </p>
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
        <Button
          onClick={() =>
            document
              .getElementById("work")
              .scrollIntoView({ behavior: "smooth" })
          }
        >
          View Selected Work <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
        <div className="flex items-center gap-3">
          {PORTFOLIO_DATA.socialLinks.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 w-12 flex items-center justify-center rounded-full border border-neutral-200 text-neutral-600 hover:bg-neutral-950 hover:text-white hover:border-neutral-950 transition-all duration-300"
                aria-label={social.name}
              >
                <Icon className="w-5 h-5" />
              </a>
            );
          })}
        </div>
      </div>
    </motion.div>
  </section>
);

const ServicesSection = () => (
  <section
    id="services"
    className="py-20 md:py-32 px-6 md:px-12 bg-neutral-50 border-y border-neutral-100"
  >
    <div className="container mx-auto">
      <SectionHeading subtitle="Expertise">Services & Focus</SectionHeading>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {PORTFOLIO_DATA.services.map((service, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="p-8 rounded-3xl bg-white border border-neutral-100 hover:shadow-xl hover:shadow-neutral-200/50 transition-shadow duration-300"
          >
            <div className="w-12 h-12 rounded-full bg-neutral-100 flex items-center justify-center mb-6 text-neutral-950">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-semibold mb-3 text-neutral-950">
              {service.title}
            </h3>
            <p className="text-neutral-500 leading-relaxed text-sm">
              {service.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const ExperienceSection = () => (
  <section
    id="experience"
    className="py-20 md:py-32 px-6 md:px-12 container mx-auto max-w-5xl"
  >
    <SectionHeading subtitle="Resume">Work Experience</SectionHeading>
    <div className="space-y-12">
      {PORTFOLIO_DATA.experience.map((exp, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: idx * 0.1 }}
          className="flex flex-col md:flex-row md:items-start gap-4 md:gap-12 group"
        >
          <div className="md:w-1/4 pt-1">
            <span className="text-sm font-semibold tracking-wider text-neutral-400 uppercase">
              {exp.period}
            </span>
          </div>
          <div className="md:w-3/4 relative pb-12 md:pb-0 md:border-l md:border-neutral-200 md:pl-12">
            {/* Timeline Dot */}
            <div className="hidden md:block absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-neutral-200 group-hover:bg-neutral-950 transition-colors duration-300" />
            <h3 className="text-2xl font-semibold text-neutral-950 mb-1">
              {exp.role}
            </h3>
            <h4 className="text-lg text-neutral-500 mb-4">{exp.company}</h4>
            <p className="text-neutral-600 leading-relaxed max-w-2xl">
              {exp.desc}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

const ContactSection = () => (
  <section
    id="contact"
    className="py-20 md:py-32 px-6 md:px-12 bg-neutral-950 text-white rounded-t-[3rem] mt-20"
  >
    <div className="container mx-auto max-w-6xl">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        {/* Contact Info */}
        <div>
          <h2 className="text-4xl md:text-6xl font-medium tracking-tight mb-6">
            Let's build something remarkable.
          </h2>
          <p className="text-neutral-400 text-lg mb-12 max-w-md">
            Whether you have a specific project in mind or just want to explore
            possibilities, I'm always open to discussing new opportunities.
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4 text-neutral-300">
              <div className="w-12 h-12 rounded-full bg-neutral-900 flex items-center justify-center border border-neutral-800">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-neutral-500 font-medium uppercase tracking-wider mb-1">
                  Email
                </p>
                <a
                  href={`mailto:${PORTFOLIO_DATA.personalInfo.contactEmail}`}
                  className="text-lg hover:text-white transition-colors"
                >
                  {PORTFOLIO_DATA.personalInfo.contactEmail}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4 text-neutral-300">
              <div className="w-12 h-12 rounded-full bg-neutral-900 flex items-center justify-center border border-neutral-800">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-neutral-500 font-medium uppercase tracking-wider mb-1">
                  Location
                </p>
                <p className="text-lg">
                  {PORTFOLIO_DATA.personalInfo.location}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form UI */}
        <div className="bg-white text-neutral-950 p-8 md:p-10 rounded-3xl">
          <h3 className="text-2xl font-semibold mb-8">Send a message</h3>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input label="Your Name" id="name" placeholder="John Doe" />
              <Input
                label="Email Address"
                id="email"
                type="email"
                placeholder="john@example.com"
              />
            </div>
            <Input label="Subject" id="subject" placeholder="Project Inquiry" />
            <Textarea
              label="Message"
              id="message"
              placeholder="Tell me about your project..."
            />
            <Button variant="primary" className="w-full mt-4">
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </div>
  </section>
);

// ============================================================================
// MAIN APPLICATION ROOT
// ============================================================================

export default function App() {
  const [activeProject, setActiveProject] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (activeProject || mobileMenuOpen)
      document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [activeProject, mobileMenuOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-white text-neutral-950 font-sans selection:bg-neutral-900 selection:text-white">
      {/* --- NAVIGATION --- */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? "bg-white/80 backdrop-blur-xl border-b border-neutral-100 py-4" : "bg-transparent py-6"}`}
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          <a
            href="#home"
            className="text-xl font-bold tracking-tighter hover:opacity-70 transition-opacity flex items-center gap-2"
          >
            <div className="w-8 h-8 bg-neutral-950 rounded-lg flex items-center justify-center text-white">
              {PORTFOLIO_DATA.personalInfo.name.charAt(0)}
            </div>
            {PORTFOLIO_DATA.personalInfo.name.split(" ")[0]}
            <span className="text-neutral-400">.</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-600">
            <a
              href="#work"
              className="hover:text-neutral-950 transition-colors"
            >
              Work
            </a>
            <a
              href="#services"
              className="hover:text-neutral-950 transition-colors"
            >
              Services
            </a>
            <a
              href="#experience"
              className="hover:text-neutral-950 transition-colors"
            >
              Experience
            </a>
            <Button
              variant="primary"
              className="ml-4"
              onClick={() =>
                document
                  .getElementById("contact")
                  .scrollIntoView({ behavior: "smooth" })
              }
            >
              Get in Touch
            </Button>
          </nav>

          {/* Mobile Nav Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 -mr-2 text-neutral-900"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-30 bg-white pt-24 px-6 flex flex-col gap-6 md:hidden"
          >
            {["work", "services", "experience", "contact"].map((item) => (
              <a
                key={item}
                href={`#${item}`}
                onClick={() => setMobileMenuOpen(false)}
                className="text-3xl font-medium text-neutral-900 capitalize border-b border-neutral-100 pb-4"
              >
                {item}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        <HeroSection />

        {/* --- GALLERY SECTION --- */}
        <section
          id="work"
          className="px-4 md:px-8 pb-20 md:pb-32 max-w-[1600px] mx-auto"
        >
          <div className="px-2 md:px-4 mb-12">
            <SectionHeading subtitle="Portfolio">Selected Works</SectionHeading>
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {PORTFOLIO_DATA.gallery.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: index * 0.1 }}
                className="break-inside-avoid relative group cursor-pointer overflow-hidden rounded-2xl bg-neutral-100"
                onClick={() => setActiveProject(item)}
              >
                {/* Image standard for preview. Use next/image in production. */}
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-auto object-cover transform transition-transform duration-1000 ease-out group-hover:scale-105"
                />

                {/* Premium Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500"
                  >
                    <span className="text-white/80 text-xs font-semibold uppercase tracking-widest mb-2 block">
                      {item.category}
                    </span>
                    <h3 className="text-white text-2xl font-medium">
                      {item.title}
                    </h3>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <ServicesSection />
        <ExperienceSection />
        <ContactSection />
      </main>

      {/* --- FOOTER --- */}
      <footer className="bg-neutral-950 text-neutral-400 py-12 px-6 md:px-12">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-white rounded flex items-center justify-center text-neutral-950 text-xs font-bold">
              {PORTFOLIO_DATA.personalInfo.name.charAt(0)}
            </div>
            <span className="text-sm text-neutral-300">
              © {new Date().getFullYear()} {PORTFOLIO_DATA.personalInfo.name}.
            </span>
          </div>
          <div className="flex gap-6">
            {PORTFOLIO_DATA.socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                className="text-sm font-medium hover:text-white transition-colors"
              >
                {social.name}
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* --- LIGHTBOX / MODAL --- */}
      <AnimatePresence>
        {activeProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-neutral-950/60 backdrop-blur-md"
              onClick={() => setActiveProject(null)}
            />

            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full max-w-7xl max-h-[90vh] bg-white rounded-3xl overflow-hidden flex flex-col lg:flex-row shadow-2xl"
            >
              <button
                onClick={() => setActiveProject(null)}
                className="absolute top-6 right-6 z-10 p-2.5 bg-white/80 hover:bg-white backdrop-blur-md rounded-full text-neutral-900 transition-colors shadow-sm"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-full lg:w-3/5 h-[40vh] lg:h-auto bg-neutral-100 relative">
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="w-full lg:w-2/5 p-8 lg:p-12 overflow-y-auto flex flex-col">
                <span className="text-neutral-400 text-xs font-bold uppercase tracking-widest mb-3 block">
                  {activeProject.category}
                </span>
                <h2 className="text-3xl lg:text-4xl font-semibold mb-4 tracking-tight">
                  {activeProject.title}
                </h2>
                <p className="text-xl text-neutral-500 font-light mb-10 leading-snug">
                  {activeProject.shortDesc}
                </p>

                <div className="space-y-8 text-neutral-600 mb-12">
                  <div>
                    <h4 className="text-sm font-semibold text-neutral-950 uppercase tracking-widest mb-3">
                      The Challenge
                    </h4>
                    <p className="leading-relaxed">{activeProject.longDesc}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-neutral-950 uppercase tracking-widest mb-4">
                      Technologies
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {activeProject.tools.map((tool, i) => (
                        <span
                          key={i}
                          className="px-4 py-2 bg-neutral-100 border border-neutral-200 text-neutral-700 text-xs rounded-full font-medium"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-auto pt-8 border-t border-neutral-100">
                  {activeProject.link ? (
                    <Button
                      variant="primary"
                      className="w-full"
                      onClick={() => window.open(activeProject.link, "_blank")}
                    >
                      Visit Live Site <ExternalLink className="ml-2 w-4 h-4" />
                    </Button>
                  ) : (
                    <div className="w-full text-center py-4 bg-neutral-50 rounded-xl text-sm text-neutral-500 italic">
                      Private / Confidential Work
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
