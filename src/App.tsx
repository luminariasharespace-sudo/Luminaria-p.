/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Zap, 
  Sparkles, 
  ArrowRight, 
  ChevronDown, 
  Instagram, 
  Twitter, 
  Linkedin, 
  Mail,
  Users,
  LockOpen,
  ChevronLeft,
  ChevronRight,
  X,
  Plus,
  Check,
  Loader2
} from 'lucide-react';
import React, { useState, useEffect, useRef, ReactNode } from 'react';

const FUNDRAISING_URL = "https://fundraising.fracturedatlas.org/the-luminaria-imagineerium/general_support";

// --- Custom Animation Wrapper ---

const FadeIn = ({ children, delay = 0, direction = 'up', distance = 20, duration = 0.8, className = "" }: { 
  children: ReactNode; 
  delay?: number; 
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  distance?: number;
  duration?: number;
  key?: React.Key;
  className?: string;
}) => {
  const variants = {
    hidden: {
      opacity: 0,
      x: direction === 'left' ? distance : direction === 'right' ? -distance : 0,
      y: direction === 'up' ? distance : direction === 'down' ? -distance : 0,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration,
        delay,
        ease: [0.21, 0.47, 0.32, 0.98]
      }
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// --- Components ---


const Navbar = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
      
      const sections = ['hero', 'vision', 'campaign', 'contact'];
      // Offset for sticky header
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'hero' },
    { name: 'Vision', id: 'vision' },
    { name: 'Donate', id: 'campaign' },
    { name: 'Contact', id: 'contact' },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; 
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsMenuOpen(false);
    }
  };

  useEffect(() => {
    // Add global scroll handler for internal links
    const handleInternalLinks = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest('a');
      if (link && link.getAttribute('href')?.startsWith('#')) {
        e.preventDefault();
        const id = link.getAttribute('href')?.substring(1);
        if (id) scrollToSection(id);
      }
    };

    document.addEventListener('click', handleInternalLinks);
    return () => document.removeEventListener('click', handleInternalLinks);
  }, []);

  return (
    <nav 
      className={`sticky top-0 z-[1000] transition-all duration-500 border-b ${
        isScrolled 
          ? 'bg-deep-space/90 backdrop-blur-xl border-white/5 py-3 shadow-2xl' 
          : 'bg-deep-space/40 backdrop-blur-md border-white/10 py-4 md:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => scrollToSection('hero')}
          className="flex items-center cursor-pointer group"
        >
          <div className="flex flex-col">
            <span className="text-xl font-display font-bold tracking-tight text-white leading-none">
              Luminaria
            </span>
            <span className="text-[11px] font-bold tracking-[0.3em] uppercase text-white/75 group-hover:text-luminaria-glow transition-colors duration-300">
              Imagineerium
            </span>
          </div>
        </div>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={`relative text-[11px] font-bold tracking-[0.2em] uppercase transition-all duration-300 ${
                activeSection === link.id ? 'text-luminaria-glow' : 'text-white/85 hover:text-white'
              }`}
            >
              {link.name}
              {activeSection === link.id && (
                <motion.div 
                  layoutId="activeNav"
                  className="absolute -bottom-2 left-0 right-0 h-0.5 bg-luminaria-glow shadow-[0_0_15px_rgba(239,159,39,0.8)]"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Mobile Nav Button */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-white hover:text-luminaria-glow transition-colors relative z-[110]"
        >
          <div className="w-6 h-5 flex flex-col justify-between">
            <motion.span 
              animate={isMenuOpen ? { rotate: 45, y: 9 } : { rotate: 0, y: 0 }}
              className="w-full h-0.5 bg-current rounded-full" 
            />
            <motion.span 
              animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
              className="w-full h-0.5 bg-current rounded-full" 
            />
            <motion.span 
              animate={isMenuOpen ? { rotate: -45, y: -9 } : { rotate: 0, y: 0 }}
              className="w-full h-0.5 bg-current rounded-full" 
            />
          </div>
        </button>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {isMenuOpen && (
            <>
              {/* Click-away backdrop */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsMenuOpen(false)}
                className="fixed inset-0 z-[90] md:hidden"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -10, transformOrigin: 'top right' }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="absolute top-full right-0 w-64 md:hidden z-[1001] mt-2"
              >
                <div className="bg-[#0A0F1F]/98 backdrop-blur-3xl border border-white/10 rounded-2xl p-2 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col gap-1">
                  {navLinks.map((link, idx) => (
                    <motion.button
                      key={link.id}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      onClick={() => scrollToSection(link.id)}
                      className={`text-[11px] font-bold tracking-[0.2em] uppercase transition-all duration-300 w-full px-5 py-4 text-left rounded-xl flex items-center justify-between ${
                        activeSection === link.id 
                          ? 'text-luminaria-glow bg-white/5' 
                          : 'text-white/60 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {link.name}
                      {activeSection === link.id && (
                        <div className="w-1.5 h-1.5 rounded-full bg-luminaria-glow shadow-[0_0_8px_rgba(239,159,39,1)]" />
                      )}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};


const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const heroContent = {
    src: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=2000&auto=format&fit=crop",
    title: (
      <>
        You dream of a<br /> 
        better world. <br /> 
        This is where it <span className="font-serif italic text-luminaria-glow font-normal">becomes real.</span>
      </>
    ),
    description: (
      <div className="space-y-4">
        <p>Luminaria Imagineerium is an interactive online gallery for the visions, ideas, and dreams of people who believe the future can be better.</p>
        <div className="space-y-2">
          <p className="font-medium text-white">Here, you:</p>
          <ul className="space-y-1.5 ml-4">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-luminaria-glow shrink-0" />
              <span>share your vision,</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-luminaria-glow shrink-0" />
              <span>find the people and momentum it needs to grow,</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-luminaria-glow shrink-0" />
              <span>and get inspired by others.</span>
            </li>
          </ul>
        </div>
      </div>
    ),
    footnote: (
      <>
        Don’t just hope for a better future.
        <br /> Donate to build the gallery where it begins.
      </>
    )
  };

  const visions = [
    "“I want a world where no one goes to bed hungry.” — Tida, Conakry",
    "“I just wish our air and oceans were cleaner than this….” — Daniel, London",
    "“Every child should have somewhere they feel safe enough to learn.” — Sofia, Manila",
    "“I want energy that doesn’t cost the earth its future.” — Lucas, São Paulo",
    "“A world where people don’t have to live through war.” — Mariam, Muscat",
    "“I want cities that actually work for people and the earth, not just systems..” — Lisa, New York",
    "“Healthcare that reaches you when you need it most. ” — Priya, Delhi",
    "“I just want a place I can call home and not worry about losing it.” — Aisha, Gaza",
    "“Stories that connect us more than the news about everything going wrong..” — Kenji, Osaka",
    "“I want forests to come back faster than we’re losing them.” — Noah, Sydney"
  ];

  useEffect(() => {
    if (!containerRef.current) return;

    /* WIND FIELD SETTINGS */
    const config = {
      speedBase: 1.1,
      amplitude: 35,
      frequency: 0.008,
      batchSize: 3,
      batchGapMs: 4000, 
    };

    const cardStates = visions.map((text, i) => ({
      x: -500, 
      y: 80,
      phase: Math.random() * 1000,
      speed: config.speedBase + Math.random() * 0.5,
      size: 0.7 + Math.random() * 0.35,
      active: false
    }));

    let animationId: number;
    let currentBatchIndex = 0;
    let lastBatchStartTime = 0;
    let isWaveLiving = false;

    const animate = () => {
      const now = Date.now();
      const winW = window.innerWidth;
      const winH = window.innerHeight;

      // STARTING A NEW WAVE
      if (!isWaveLiving) {
        if (now - lastBatchStartTime > config.batchGapMs) {
          isWaveLiving = true;
          
          const startIdx = currentBatchIndex * config.batchSize;
          const endIdx = startIdx + config.batchSize;
          
          for (let i = startIdx; i < endIdx && i < cardStates.length; i++) {
            const state = cardStates[i];
            state.active = true;
            // Stagger horizontal entry so they don't stack
            state.x = -400 - (i - startIdx) * 450; 
            // Avoid UI zone (bottom-left) by staying in upper atmospheric bands
            // We give each card in the wave a dedicated lane to prevent overlaps
            state.y = 80 + ((i - startIdx) * (winH * 0.12)) + (Math.random() * (winH * 0.05));
          }
        }
      }

      let stillActiveCount = 0;

      cardStates.forEach((state, i) => {
        const el = cardRefs.current[i];
        if (!el) return;

        if (state.active) {
          stillActiveCount++;
          state.x += state.speed;

          /* CURVED WIND FLOW */
          const wave = Math.sin((state.x + state.phase) * config.frequency) * config.amplitude;
          const drift = Math.sin((state.phase + now * 0.0003)) * 8;

          const x = state.x;
          const y = state.y + wave + drift;

          // Check if exited screen
          if (state.x > winW + 500) {
            state.active = false;
          }

          el.style.opacity = "1";
          el.style.display = "block";
          el.style.transform = `translate(${x}px, ${y}px) scale(${state.size})`;
        } else {
          el.style.opacity = "0";
          el.style.display = "none";
          el.style.transform = `translate(-1000px, 0px)`; 
        }
      });

      // WAVE COMPLETED?
      if (isWaveLiving && stillActiveCount === 0) {
        isWaveLiving = false;
        lastBatchStartTime = now;
        currentBatchIndex++;
        
        // Loop back to beginning
        if (currentBatchIndex * config.batchSize >= cardStates.length) {
          currentBatchIndex = 0;
        }
      }

      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationId);
  }, []);

  const scrollToVision = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('problem');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative h-screen min-h-[750px] md:min-h-[850px] overflow-hidden">
      {/* Artistic Background Static */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0">
          <img 
            src={heroContent.src} 
            alt="Luminaria Vision" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          
          <div className="absolute inset-0 bg-black/40 z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent z-10" />
        </div>
      </div>

      {/* Wind-Driven Imagination Clouds (JS Layer) */}
      <div ref={containerRef} className="absolute inset-0 z-20 pointer-events-none">
        {visions.map((text, i) => (
          <div 
            key={i}
            ref={el => cardRefs.current[i] = el}
            className="vision-glow-card absolute w-[240px] sm:w-[280px] will-change-transform"
          >
            <span className="text-[12px] md:text-[14px] leading-snug text-white font-medium">{text}</span>
          </div>
        ))}
      </div>

      {/* Main UI Overlay */}
      <div className="absolute left-0 right-0 px-6 md:px-0 md:left-[8%] top-[10%] sm:top-[12%] md:top-[15%] lg:top-[20%] z-30 max-w-7xl md:max-w-[700px] pointer-events-none flex flex-col items-center md:items-start text-center md:text-left">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="pointer-events-auto"
        >
          <h1 className="mb-4 md:mb-6 text-white text-[32px] sm:text-[42px] md:text-[54px] lg:text-[62px] font-extrabold leading-[1.1] md:leading-[1.15] tracking-tight">
            {heroContent.title}
          </h1>
          
          <div className="text-[17px] sm:text-[18px] md:text-[20px] font-normal leading-relaxed tracking-tight mb-6 md:mb-10 max-w-[540px] text-white/90 drop-shadow-md">
            {heroContent.description}
          </div>

          <div className="mb-8 md:mb-12">
            <a 
              href={FUNDRAISING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex bg-luminaria-glow text-white font-bold py-3 md:py-3.5 px-6 md:px-8 rounded-xl text-sm md:text-base shadow-[0_15px_45px_rgba(239,159,39,0.4)] hover:shadow-[0_20px_60px_rgba(239,159,39,0.6)] hover:scale-105 active:scale-95 transition-all duration-300 pointer-events-auto items-center justify-center text-center"
            >
              Donate to bring the gallery to life
            </a>
          </div>
          
          <div className="text-white/50 text-[11px] md:text-xs font-bold tracking-[0.25em] uppercase border-l-[3px] border-luminaria-glow/40 pl-6 py-1.5">
            {heroContent.footnote}
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 hidden md:block"
      >
        <button 
          onClick={scrollToVision}
          className="flex flex-col items-center gap-2 text-white/40 hover:text-white transition-colors duration-500 group"
        >
          <div className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent group-hover:from-white group-hover:h-12 transition-all duration-700" />
        </button>
      </motion.div>
    </section>
  );
};

const ProblemSection = () => {
  return (
    <section id="problem" className="bg-[#F8F7F4] text-slate-900 relative overflow-hidden">
      {/* Artistic Dynamic Background - Keeping requester's style background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1615799998603-7c6270a45196?w=2000&auto=format&fit=crop&q=80"
          alt="Artistic background"
          className="w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-[#F8F7F4]/40" />
      </div>
      
      <div className="max-w-4xl mx-auto relative z-10 px-6 py-12 md:py-20">
        <div className="flex flex-col gap-4">
          {/* Header Part: The Vision Question */}
          <FadeIn direction="up">
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="space-y-4">
                  <h2 className="text-deep-space text-3xl md:text-5xl font-display font-bold leading-tight">
                    You care about this world.
                  </h2>
                </div>
              </div>
              
              <div className="space-y-8 max-w-3xl">
                <div className="space-y-6 text-slate-800 text-lg leading-relaxed">
                  <div>
                    You’ve watched. You've hoped. <br />
                    Maybe you’ve donated. <br />
                    Maybe you’ve spoken out.
                  </div>
                  <div className="text-slate-800 font-medium">
                    And still, the headlines keep coming.
                  </div>
                  <div>
                    At some point, caring starts to feel powerless.
                  </div>
                  <p>
                    You’re not alone in that.
                  </p>
                  <p>
                    The problem is the gap between what we imagine and what we can do to change it.
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Details Part: A Gallery for Dreams */}
          <FadeIn direction="up">
            <div className="space-y-8 border-t border-slate-200 pt-4 max-w-3xl">
              <div className="space-y-6">
                <p className="text-deep-space font-bold text-lg leading-tight">
                  The Imagineerium is an interactive online gallery for dreams, visions, and imaginations of a better world.
                </p>
                <p className="text-slate-700 font-medium text-lg leading-tight">
                  A place where ideas can be shared—and shaped by the people who care.
                </p>

                <p className="text-slate-800 text-lg leading-relaxed">
                  We’re building a gallery where you don’t just get inspired, <br />
                  You imagine, share, and help shape what comes next.
                </p>
              </div>

              <div className="space-y-8 bg-white/50 backdrop-blur-sm p-8 rounded-3xl border border-slate-100 shadow-sm">
                <h4 className="text-luminaria-glow font-bold tracking-[0.2em] uppercase text-xs">Inside the gallery:</h4>
                <div className="space-y-6 text-slate-800 text-lg leading-relaxed">
                  <p className="flex gap-4">
                    <span className="w-2 h-2 rounded-full bg-luminaria-glow mt-2.5 shrink-0" />
                    <span>You share a simple vision of a better world—a thought, idea, image, or expression.</span>
                  </p>
                  <p className="flex gap-4">
                    <span className="w-2 h-2 rounded-full bg-luminaria-glow mt-2.5 shrink-0" />
                    <span>Someone else discovers it and engages with it.</span>
                  </p>
                  <p className="flex gap-4">
                    <span className="w-2 h-2 rounded-full bg-luminaria-glow mt-2.5 shrink-0" />
                    <span>Another person brings the skills it needs to grow.</span>
                  </p>
                  <p className="text-slate-900 font-bold ml-6">For the first time, those vital pieces  that turn fantasy into reality actually find each other.</p>
                </div>
              </div>

              <div className="space-y-6">
                <p className="text-slate-900 font-bold text-xl">
                  This is how we fix the Imagination Gap.
                </p>
                <p className="italic text-slate-500 text-lg leading-relaxed border-l-2 border-luminaria-glow/30 pl-6">
                  This is not something you scroll through. It is something you become part of.
                </p>
                <p className="pt-2">
                  <a 
                    href={FUNDRAISING_URL}
                    className="text-luminaria-glow font-bold hover:underline inline-flex items-center gap-2"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    You can start by donating to help build it <ArrowRight className="w-4 h-4" />
                  </a>
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};


const CollectiveVisionSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const sections = [
    {
      id: "who-we-are",
      label: "The Origins",
      title: "Who We Are",
      content: (
        <div className="space-y-16">
          {[
            {
              label: "The Ecosystem",
              title: "Our Ecosystem: The Luminaria",
              content: "The Imagineerium is the creative heart of The Luminaria—a broader changemaker ecosystem dedicated to a single, uncompromising vision: A Thriving World For All with Exploitation of None. We believe that a future where humanity lives in sustainable and just balance with the planet is not just a dream, but a necessity. The Luminaria serves this vision by building the social and creative \"scaffolding\" that makes these futures thinkable, reachable, and real.",
              image: "https://res.cloudinary.com/dm7szzkwo/image/upload/v1777861427/the_luminaria_ecosystem_bla5hw.png",
              alt: "The Luminaria Ecosystem"
            },
            {
              label: "The Foundation",
              title: "Our Foundation: Arts & Innovation",
              content: "We operate as a nonprofit arts and innovation project. To ensure our mission is supported by the highest standards of transparency and accountability, the Luminaria Imagineerium is a fiscally sponsored project of Fractured Atlas, a registered 501(c)(3) nonprofit organization. This allows us to bridge the gap between radical imagination and professional excellence.",
              image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&auto=format&fit=crop&q=60",
              alt: "Diverse creative group working on art"
            },
            {
              label: "The Spark",
              title: "The Spark: Meet the Founder",
              content: (
                <div className="space-y-4">
                  <p>The Luminaria Imagineerium was founded by Amber Jade—an artist, musician, applied human behavior design specialist, and social innovator.</p>
                  <p>Amber’s Jade's work is rooted in a simple but powerful truth found in neuroscience, psychology and history: the world doesn't change until people can imagine it differently.</p>
                  <p>By combining her background in behavior science with her passion for the arts, she created the Imagineerium to be a \"sanctuary for the imagination\"—a place where we move from being victims of the current world to being the architects of the next one.</p>
                </div>
              ),
              image: "https://res.cloudinary.com/dm7szzkwo/image/upload/v1777861425/amber_jade__founder_of_luminaria_c6roib.jpg",
              alt: "Amber Jade, Founder of Luminaria",
              reverse: true
            },
            {
              label: "The Collective",
              title: "The Luminaria Collective: Our Team",
              content: (
                <div className="space-y-6">
                  <p>Great visions are never built in isolation. The Imagineerium is a living project currently powered by the energy and expertise of:</p>
                  <ul className="space-y-4 border-l border-luminaria-glow/20 pl-4">
                    <li><strong className="text-slate-900 block">The Luminaria Collective</strong> Core team members who provide strategic and creative direction.</li>
                    <li><strong className="text-slate-900 block">Our Volunteers</strong> A global community of \"Imagineers\"—tinkerers, thinkers, and doers—who contribute their skills to help the gallery grow.</li>
                    <li><strong className="text-slate-900 block">You</strong> Because this is a collaborative space, every visitor who shares a vision or supports the mission becomes a foundational part of our origin story.</li>
                  </ul>
                  <div className="pt-4 italic text-slate-900 font-medium font-serif border-t border-slate-100">
                    \"Before anything changes in the world, it is imagined. And imagination is not private—it is built together. That’s what we’re building here. And you’re part of how it begins.\"
                  </div>
                </div>
              ),
              image: "https://res.cloudinary.com/dm7szzkwo/image/upload/v1777861427/the_luminaria_collective_wokozz.png",
              alt: "The Luminaria Collective"
            }
          ].map((subsection, idx) => (
            <div key={idx} className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className={`lg:col-span-5 relative ${subsection.reverse ? 'lg:order-2' : ''}`}>
                <div className="relative group/img">
                  <div className="relative aspect-[4/3] rounded-[24px] overflow-hidden shadow-xl border border-black/5 bg-slate-50 transition-transform duration-500 group-hover/img:-translate-y-2">
                     <img 
                       src={subsection.image} 
                       alt={subsection.alt} 
                       className="w-full h-full object-cover transition-transform duration-2000 group-hover/img:scale-105"
                       referrerPolicy="no-referrer"
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent opacity-40 group-hover/img:opacity-10 transition-opacity duration-1000" />
                  </div>
                  <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-luminaria-glow/20 rounded-tl-[20px]" />
                </div>
              </div>

              <div className={`lg:col-span-7 space-y-4 ${subsection.reverse ? 'lg:order-1' : ''}`}>
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-4 h-[1px] bg-luminaria-glow/40" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-luminaria-glow">{subsection.label}</span>
                </div>
                <h3 className="text-xl font-display font-bold text-slate-900">{subsection.title}</h3>
                <div className="text-slate-700 leading-relaxed font-sans body-md">
                  {subsection.content}
                </div>
              </div>
            </div>
          ))}
        </div>
      )
    },
    {
      id: "mission-vision",
      label: "Core Intent",
      title: "Mission & Vision",
      content: (
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="w-1 h-auto border-l-2 border-luminaria-glow/30 rounded-full" />
              <p className="text-[16px] text-slate-900 font-medium">Our mission is to help bring a more sustainable, just, and thriving world to life — through art, creativity, and collective imagination.</p>
            </div>
            <div className="flex gap-4">
              <div className="w-1 h-auto border-l-2 border-luminaria-glow/30 rounded-full" />
              <p className="text-[16px] text-slate-900 font-medium">Our vision is A Thriving World For All, With Exploitation of None: Living in sustainable and just balance with people and planet. A world where people and the planet thrive together — not in opposition, but in collaboration, care, and shared responsibility.</p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100">
            <p className="text-slate-900 font-normal mb-4">To us, thriving means living well in balance with each other and with the Earth.</p>
            <div className="space-y-2 border-l-2 border-slate-100 ml-1 pl-5">
              <p className="italic text-slate-700">Not as sacrifice.</p>
              <p className="italic text-slate-700">Not as something distant or out of reach.</p>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-slate-900 font-normal">But as a shift in how we live and relate to the world around us —</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { from: "extraction", to: "care" },
                { from: "consumption", to: "creation" },
                { from: "isolation", to: "connection" }
              ].map((shift, i) => (
                <div key={i} className="bg-slate-50 p-4 rounded-2xl border border-slate-100 group hover:border-luminaria-glow/30 transition-colors">
                  <span className="block text-[10px] uppercase tracking-widest text-slate-400 line-through mb-1">{shift.from}</span>
                  <span className="block text-lg font-bold text-slate-900 group-hover:text-luminaria-glow transition-colors">{shift.to}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-6 mt-8 bg-slate-900 rounded-[32px] p-8 text-white border border-white/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-luminaria-glow/10 blur-3xl rounded-full" />
            <p className="text-luminaria-glow font-bold tracking-widest uppercase text-[10px] mb-4">This is what we’re building:</p>
            <p className="text-2xl font-bold mb-6 tracking-tight">A global gallery of visions —</p>
            <div className="space-y-3 text-slate-300">
              {[
                "a space where people can share their ideas for a better world,",
                "find others who believe in them,",
                "and begin bringing those visions to life together."
              ].map((text, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-luminaria-glow mt-2.5 shrink-0" />
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <section id="collective-vision" className="pt-2 pb-0 px-6 bg-white relative overflow-hidden text-slate-900">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1615799998603-7c6270a45196?w=2000&auto=format&fit=crop&q=80"
          alt="White texture background"
          className="w-full h-full object-cover opacity-60"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-white/40" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10 space-y-4">
        <div className="text-center mb-6">
        </div>

        {sections.map((section, idx) => (
          <div 
            key={section.id}
            id={section.id}
            className={`overflow-hidden transition-all duration-700 rounded-2xl border relative ${
              openIndex === idx 
                ? 'bg-white border-transparent shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] scale-[1.01]' 
                : 'bg-white/80 backdrop-blur-md border-black/5 hover:border-black/10 hover:shadow-lg'
            }`}
          >
            {/* Background Texture Card */}
            <div className="absolute inset-0 z-0 h-full w-full pointer-events-none">
              <img 
                src="https://images.unsplash.com/photo-1615799998603-7c6270a45196?w=2000&auto=format&fit=crop&q=80"
                alt="Card background"
                className="w-full h-full object-cover opacity-60"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-white/40" />
            </div>

            <button 
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              className="w-full px-4 md:px-6 py-2.5 md:py-3.5 flex items-center justify-between text-left group gap-4 relative z-10"
            >
              <div className="flex flex-col gap-0.5">
                <div className="flex items-center gap-2">
                  <span className="w-4 h-[1px] bg-luminaria-glow/40" />
                  <span className="text-[8px] md:text-[9px] font-bold uppercase tracking-[0.2em] text-luminaria-glow">{section.label}</span>
                </div>
                <span className="text-sm md:text-base font-display font-bold tracking-tight text-slate-900">
                  {section.title}
                </span>
              </div>
              <div className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-700 shadow-sm border ${
                openIndex === idx 
                  ? 'bg-luminaria-glow text-white border-transparent' 
                  : 'bg-slate-50 text-slate-400 group-hover:bg-luminaria-glow group-hover:text-white border-black/5'
              }`}>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-500 ${openIndex === idx ? 'rotate-180' : ''}`} />
              </div>
            </button>
            
            <AnimatePresence>
              {openIndex === idx && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                  className="overflow-hidden relative z-10"
                >
                  <div className="px-4 md:px-6 pb-4 md:pb-6 text-slate-700 text-xs md:text-sm leading-relaxed">
                    {section.content}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
};

const GuideSection = () => {
  const [activeItem, setActiveItem] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isInside, setIsInside] = useState(false);

  const guideItems = [
    {
      title: "WHO",
      subtitle: "You are the \"Imagineers\"",
      content: "This is a home for the dreamers, tinkerers, and do-ers who refuse to believe that the world’s problems are \"just the way it is.\"\n\nYou aren’t here as a consumer; you are here as a creator and a steward. Here you can join a global collective of people - from artists to engineers - who are all bringing their piece of the thriving world puzzle to the table.",
      color: "from-purple-600 via-pink-500 to-red-500",
    },
    {
      title: "WHAT",
      subtitle: "A Blueprint for Thriving",
      content: "The Imagineerium is a living digital gallery of possibilities. It’s where we bridge the \"imagination gap\" by giving form to the future. You’ll find tangible visions - art, models, and ideas - that show exactly what a world in sustainable, just balance looks like, giving us all the language and examples we need to make that future real.",
      color: "from-blue-600 via-teal-400 to-green-500",
    },
    {
      title: "WHY",
      subtitle: "To Reclaim Your Agency",
      content: "You care about the world, but \"scrolling through headlines\" leaves you feeling powerless. This space exists to turn that quiet despair into creative energy. You should care because your imagination is the most powerful tool for change; by participating, you stop surviving the future and start designing it.",
      color: "from-amber-400 via-orange-500 to-rose-600",
    },
    {
      title: "WHERE",
      subtitle: "A Digital Sanctuary",
      content: "This is global, open-access hub—a \"sanctuary for the imagination\" reachable from anywhere. It is a centralized space designed to gather the disparate sparks of hope from across the planet and connect them, creating a massive, shared landscape of what is possible.",
      color: "from-indigo-600 via-blue-700 to-cyan-500",
    },
    {
      title: "WHEN",
      subtitle: "Starting Right Now",
      content: "Transformation doesn’t wait. The gallery is already beginning to take shape, and we are now in the critical founding phase — the moment where early supporters help build the space, tools, and community that will carry these visions forward for years to come.",
      color: "from-red-600 via-luminaria-glow to-yellow-500",
    },
    {
      title: "HOW",
      subtitle: "Explore, Share, and Build",
      content: "You use this space by following your curiosity.\n\nExplore the gallery to find inspiration that resonates;\nVote on the visions you want to see come to life; and\nShare your own thoughts or expressions to add to the map.\n\nIf you’re ready to lay the foundation, you can Donate during our campaign to help us build the digital infrastructure that makes this collaboration possible.",
      color: "from-emerald-600 via-luminaria-glow to-lime-400",
    }
  ];

  const handleMouseMove = (e: React.MouseEvent) => {
    if (sectionRef.current) {
      const rect = sectionRef.current.getBoundingClientRect();
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  };

  return (
    <section 
      id="vision"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsInside(true)}
      onMouseLeave={() => { setIsInside(false); setActiveItem(null); }}
      className="relative py-2 md:py-3 overflow-hidden bg-[#05050f] border-b border-white/5"
    >
      {/* Hero-matched Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=2000&auto=format&fit=crop" 
          alt="" 
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Magic Cursor Glow */}
      <AnimatePresence>
        {isInside && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute z-10 pointer-events-none w-[260px] h-[260px] rounded-full"
            style={{
              background: `radial-gradient(circle at center, rgba(239, 159, 39, 0.08) 0%, transparent 70%)`,
              left: mousePos.x - 130,
              top: mousePos.y - 130,
            }}
          />
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-6 relative z-20">
        <div className="flex flex-wrap justify-center gap-1.5 md:gap-3">
          {guideItems.map((item, idx) => (
            <div key={idx} className="relative">
              <button
                onClick={() => setActiveItem(activeItem === idx ? null : idx)}
                className={`px-3 py-1 md:px-4 md:py-1 rounded-full border transition-all duration-300 flex items-center gap-2 ${
                  activeItem === idx 
                    ? 'bg-luminaria-glow border-luminaria-glow text-deep-space scale-102 shadow-[0_0_15px_rgba(239,159,39,0.3)]' 
                    : 'bg-white/5 border-white/5 text-luminaria-glow hover:border-luminaria-glow/40 hover:bg-white/10'
                }`}
              >
                <span className="text-[8px] md:text-[9px] font-black tracking-[0.2em]">{item.title}</span>
                <ChevronDown className={`w-2.5 h-2.5 transition-transform duration-500 ${activeItem === idx ? 'rotate-180' : ''}`} />
              </button>
            </div>
          ))}
        </div>

        <AnimatePresence>
          {activeItem !== null && (
            <motion.div
              key="content"
              initial={{ height: 0, opacity: 0, y: -5 }}
              animate={{ height: 'auto', opacity: 1, y: 0 }}
              exit={{ height: 0, opacity: 0, y: -5 }}
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
              className="mt-6 overflow-hidden"
            >
              <div className="bg-white/5 backdrop-blur-3xl border border-white/5 rounded-[2rem] p-6 md:p-10 shadow-2xl relative overflow-hidden text-center max-w-4xl mx-auto">
                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${guideItems[activeItem].color}`} />
                <div className="flex flex-col items-center gap-3 mb-4">
                   <div className={`w-2.5 h-2.5 rounded-full bg-gradient-to-r ${guideItems[activeItem].color}`} />
                   <h3 className="text-luminaria-glow text-lg md:text-xl font-display font-medium tracking-tight">
                     {guideItems[activeItem].subtitle}
                   </h3>
                </div>
                <p className="text-white/80 text-sm md:text-base leading-relaxed font-sans whitespace-pre-line">
                  {guideItems[activeItem].content}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

const GallerySection = () => {
  const images = [
    { src: "https://i.imgur.com/KT8VPOG.jpg", title: "Visionary Modeling", x: "12%", y: "15%", rotate: -6, size: "w-56 h-40" },
    { src: "https://res.cloudinary.com/dm7szzkwo/image/upload/v1777861427/the_luminaria_ecosystem_bla5hw.png", title: "The Imagineerium Hub", x: "78%", y: "10%", rotate: 8, size: "w-48 h-48" },
    { src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1000", title: "Mechanical Integrity", x: "45%", y: "22%", rotate: -3, size: "w-60 h-60" },
    { src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1000", title: "Walnut Sanctuary", x: "10%", y: "55%", rotate: 5, size: "w-44 h-64" },
    { src: "https://i.imgur.com/82w50Gk.jpg", title: "Humble Beginnings", x: "85%", y: "45%", rotate: -10, size: "w-52 h-36" },
    { src: "https://i.imgur.com/W5X7gg3.jpg", title: "Harmonious Urbanism", x: "42%", y: "60%", rotate: 4, size: "w-72 h-48" },
    { src: "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&q=80&w=1000", title: "Collective Spirit", x: "20%", y: "82%", rotate: -12, size: "w-56 h-36" },
    { src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1000", title: "The Long View", x: "65%", y: "78%", rotate: 10, size: "w-64 h-36" },
    { src: "https://i.imgur.com/DLF26Qy.jpg", title: "Imagineerium Concept", x: "5%", y: "8%", rotate: 7, size: "w-52 h-52" },
    { src: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1000", title: "Cosmic Connection", x: "88%", y: "80%", rotate: -5, size: "w-56 h-56" },
  ];

  return (
    <section id="gallery" className="relative min-h-[100vh] bg-black overflow-hidden flex items-center justify-center py-24">
      {/* Background Layer */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1632988954597-e5a89837ed5b?q=80&w=1332&auto=format&fit=crop"
          className="w-full h-full object-cover opacity-20 scale-110"
          alt="Space background"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
      </div>

      {/* Text Container - HIGHER Z-INDEX */}
      <div className="container mx-auto px-6 relative z-30 text-center pointer-events-none">
        <FadeIn>
          <h2 className="text-white text-5xl md:text-8xl font-display font-black tracking-tighter mb-6 leading-none">
            visions of a <br /> 
            <span className="text-luminaria-glow italic font-serif font-normal text-6xl md:text-9xl">better world</span>
          </h2>
          <p className="text-white/60 text-lg md:text-xl font-medium mb-12 max-w-2xl mx-auto drop-shadow-sm">
            We’re building a place where these dreams can live and grow.
          </p>
          <a 
            href={FUNDRAISING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/40 max-w-lg mx-auto text-xs md:text-sm tracking-[0.3em] uppercase font-bold bg-black/40 backdrop-blur-md py-4 rounded-full border border-white/5 inline-block px-10 pointer-events-auto shadow-2xl transition-all"
          >
            Donate to bring the gallery to life
          </a>
        </FadeIn>
      </div>

      {/* Floating Images Container - REAR LAYER */}
      <div className="absolute inset-0 z-10">
        {images.map((item, idx) => (
          <motion.div
            key={idx}
            className="absolute"
            style={{
              left: item.x,
              top: item.y,
              zIndex: 10,
            }}
            initial={{ opacity: 0, scale: 0.9, rotate: item.rotate }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            animate={{
              x: [0, 15, -15, 0],
              y: [0, -20, 20, 0],
              rotate: [item.rotate, item.rotate + 1.5, item.rotate - 1.5, item.rotate]
            }}
            transition={{
              duration: 10 + Math.random() * 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <div 
              className={`relative ${item.size} shadow-[0_30px_60px_-12px_rgba(0,0,0,0.5)]`}
            >
              <img 
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover rounded-lg border border-white/10 grayscale-[0.2]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 rounded-lg bg-gradient-to-tr from-black/20 via-transparent to-white/5 opacity-40" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* FIXED Lightbox Modal */}
      {/* Interactive modal logic removed */}
    </section>
  );
};

const VisionGallery = () => {
  const visions = [
    {
      title: "Atmospheric Restoration",
      category: "Environment",
      image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
      size: "large"
    },
    {
      title: "Collective Dreaming",
      category: "Art & Culture",
      image: "/images/vision_action.png",
      size: "small"
    },
    {
      title: "Solar Kinetic Sculptures",
      category: "Energy",
      image: "https://images.unsplash.com/photo-1509391366360-fe58f9df77e5?auto=format&fit=crop&w=800&q=80",
      size: "small"
    },
    {
      title: "Bioluminescent Cities",
      category: "Urban Future",
      image: "https://images.unsplash.com/photo-1444703686981-a3abb997c7e8?auto=format&fit=crop&w=1200&q=80",
      size: "wide"
    }
  ];

  return (
    <section className="py-12 md:py-20 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <FadeIn direction="left">
            <h2 className="text-deep-space">
              What changes because of <br />
              <span className="font-serif italic text-luminaria-glow font-normal">your support.</span>
            </h2>
          </FadeIn>

          <div className="space-y-12">
            {[
              { emoji: '✨', text: 'Visions that once had nowhere to go finally have a place to grow' },
              { emoji: '🌍', text: 'People who carry the same dream find each other and start building together' },
              { emoji: '💡', text: 'Ideas that would have faded begin to take shape in the real world' }
            ].map((item, idx) => (
              <FadeIn key={idx} direction="up" delay={idx * 0.2}>
                <div className="flex gap-6 group">
                  <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-warm-light flex items-center justify-center text-2xl shadow-sm border border-black/5 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                    {item.emoji}
                  </div>
                  <p className="body-xl text-slate-800 pt-1">
                    {item.text}
                  </p>
                </div>
              </FadeIn>
            ))}

            <FadeIn delay={0.8} direction="up">
              <div className="pt-6">
                <a 
                  href={FUNDRAISING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary text-xs md:text-base px-5 md:px-7 py-2 md:py-3 inline-block"
                >
                  Donate to bring the gallery to life
                </a>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
};

const SupportBuildingSection = () => {
  const items = [
    {
      title: "The Thriving World Gallery",
      description: "A digital space where visions of a better future can be shared, explored, and celebrated, making visible what's possible when imagination has room to breathe.",
      image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=800"
    },
    {
      title: "A Hub for Visionaries",
      description: "A place where people and creators can find each other, collaborate across borders and disciplines, and shape ideas into something real.",
      image: "/images/hub.png"
    },
    {
      title: "A Stepping Stone to Reality",
      description: "A bridge from isolated sparks of imagination to a shared, living blueprint for a more sustainable, just, and thriving world.",
      image: "https://images.unsplash.com/photo-1449156001931-158bb26162e7?auto=format&fit=crop&w=800"
    }
  ];

  return (
    <section id="support" className="py-12 md:py-20 px-6 bg-warm-light text-slate-800 overflow-hidden relative">
      <div className="max-w-7xl mx-auto relative z-10">
        <FadeIn direction="up">
          <div className="mb-10">
            <h2 className="text-slate-900">What your support <br /><span className="font-serif italic text-luminaria-glow font-normal">is building.</span></h2>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-12 mb-16">
          {items.map((item, idx) => (
            <FadeIn key={idx} direction="up" delay={idx * 0.2} className="h-full">
              <div className="group h-full flex flex-col">
                {/* Image Container */}
                <div className="aspect-video w-full bg-black/5 rounded-2xl border border-black/10 mb-8 overflow-hidden relative group-hover:border-luminaria-glow/30 transition-colors duration-500">
                  <div className="absolute inset-0 bg-gradient-to-br from-luminaria-glow/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10 pointer-events-none" />
                  
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      if (target.nextElementSibling) {
                        (target.nextElementSibling as HTMLElement).style.display = 'flex';
                      }
                    }}
                  />
                  
                  {/* Fallback Placeholder UI */}
                  <div className="hidden absolute inset-0 flex items-center justify-center text-center p-8 bg-black/5">
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-8 h-8 rounded-full border border-black/10 flex items-center justify-center">
                        <Sparkles className="w-4 h-4 text-black/20" />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-black/10">Upload {item.image.split('/').pop()}</span>
                    </div>
                  </div>
                </div>

                <div className="w-12 h-[1px] bg-luminaria-glow mb-8 group-hover:w-24 transition-all duration-500" />
                <h3 className="text-2xl font-display font-bold mb-6 text-slate-900 group-hover:text-luminaria-glow transition-colors">{item.title}</h3>
                <p className="text-slate-800 font-normal leading-relaxed">
                  {item.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn direction="none" distance={0}>
          <div className="pt-12 border-t border-black/10 flex flex-col md:flex-row items-center justify-between gap-6 opacity-60">
            <p className="text-sm italic font-light max-w-2xl text-slate-600">
              Luminaria Imagineerium is fiscally sponsored by Fractured Atlas, a registered 501(c)(3) nonprofit, ensuring your donation is secure and tax-deductible.
            </p>
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-luminaria-glow">
              <Heart className="w-3 h-3 fill-current" /> Verified Non-Profit Project
            </div>
          </div>
        </FadeIn>
      </div>

      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-luminaria-glow/5 rounded-full blur-[120px] pointer-events-none" />
    </section>
  );
};

const CountdownTimer = ({ targetDate }: { targetDate: string }) => {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  }>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(targetDate) - +new Date();
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    const timer = setInterval(calculateTimeLeft, 1000);
    calculateTimeLeft();

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="flex items-center gap-3 text-luminaria-glow">
      {[
        { label: 'days', value: timeLeft.days },
        { label: 'hrs', value: timeLeft.hours },
        { label: 'min', value: timeLeft.minutes },
        { label: 'sec', value: timeLeft.seconds }
      ].map((item, idx) => (
        <div key={idx} className="flex flex-col items-center">
          <div className="flex items-baseline gap-0.5">
            <span className="text-xl md:text-2xl font-display font-bold tabular-nums">
              {item.value.toString().padStart(2, '0')}
            </span>
            <span className="text-[10px] uppercase font-bold text-luminaria-glow/60">
              {item.label[0]}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

const SpringMatchSection = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [status, setStatus] = useState<'upcoming' | 'active' | 'ended'>('upcoming');

  useEffect(() => {
    // Campaign dates in New York City Time (EDT, UTC-4)
    // Start: May 4, 2026, 00:00:00 NYC Time -> May 4, 04:00:00 UTC
    // End: May 8, 2026, 23:59:59 NYC Time -> May 9, 04:00:00 UTC
    const startDate = new Date('2026-05-04T04:00:00Z').getTime();
    const endDate = new Date('2026-05-09T04:00:00Z').getTime();

    const timer = setInterval(() => {
      const now = new Date().getTime();
      let targetDate = startDate;
      let currentStatus: 'upcoming' | 'active' | 'ended' = 'upcoming';

      if (now < startDate) {
        targetDate = startDate;
        currentStatus = 'upcoming';
      } else if (now < endDate) {
        targetDate = endDate;
        currentStatus = 'active';
      } else {
        currentStatus = 'ended';
      }

      setStatus(currentStatus);

      if (currentStatus === 'ended') {
        clearInterval(timer);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const distance = targetDate - now;

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="campaign" className="pt-8 pb-16 md:pt-12 md:pb-24 px-6 relative overflow-hidden bg-white text-slate-900 border-t border-slate-100">
      {/* Light Texture Background - Swapped from ConnectionSection */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1615799998603-7c6270a45196?w=2000&auto=format&fit=crop&q=80"
          alt="White texture background"
          className="w-full h-full object-cover opacity-60"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-white/40" />
      </div>

      <FadeIn direction="up">
        <div className="max-w-4xl mx-auto text-center border border-black/5 rounded-2xl p-8 sm:p-12 md:p-20 bg-white/95 backdrop-blur-md shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] relative z-10">
          <h2 className="mb-8 md:mb-12 text-slate-900 text-3xl md:text-5xl font-display font-medium leading-tight">
            Help bring <span className="font-serif italic text-luminaria-glow font-normal">the gallery to life.</span>
          </h2>

          <div className="space-y-8 max-w-3xl mx-auto text-lg text-slate-800 font-sans">
            <div className="space-y-6">
              <p className="leading-relaxed">
                The Luminaria Imagineerium is just getting started. Every donation — at any amount — goes directly toward building a space where visions of a better world finally have somewhere to go.
              </p>
              <p className="text-slate-700 font-medium">
                This is the founding moment. The people who give now are the ones who make everything that comes next possible.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row justify-center gap-6 md:gap-12 py-6 border-y border-slate-100">
              {['$5 counts.', '$25 counts.', '$100 counts.'].map((text, idx) => (
                <p key={idx} className="text-2xl md:text-3xl font-bold text-slate-900">{text}</p>
              ))}
            </div>

            <p className="text-slate-700 font-medium">
              And sharing with one person who cares counts too.
            </p>

            <div className="py-6">
              <a 
                href={FUNDRAISING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto bg-luminaria-glow text-white font-bold py-4 px-8 md:px-12 rounded-xl text-base shadow-[0_20px_48px_rgba(239,159,39,0.3)] hover:shadow-[0_24px_60_rgba(239,159,39,0.45)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-500 items-center justify-center gap-3"
              >
                Donate to Bring the Gallery to Life <ArrowRight className="w-5 h-5" />
              </a>
            </div>

            <p className="pt-8 text-slate-500 text-sm font-light border-t border-slate-100">
              All donations are securely managed through Fractured Atlas, a registered 501(c)(3) fiscal sponsor. Tax deductible.
            </p>
          </div>
        </div>
      </FadeIn>

      {/* Accents */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-luminaria-glow/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-64 h-64 bg-luminaria-glow/5 blur-[100px] rounded-full pointer-events-none" />
    </section>
  );
};

const GiftImpactSection = () => {
  return (
    <section id="gift-impact" className="py-10 md:py-12 px-6 relative overflow-hidden bg-[#0a0a1a] text-white border-t border-white/5">
      {/* Dark Texture Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1550684848-86a5d8727436?w=2000&auto=format&fit=crop&q=80" 
          alt="Dark painterly background" 
          className="w-full h-full object-cover opacity-30 mix-blend-screen"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a1a] via-transparent to-[#0a0a1a]" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <FadeIn direction="up">
          <div className="space-y-12 md:space-y-16">
            <div className="space-y-6">
              <h2 className="text-white mx-auto text-3xl md:text-5xl font-display font-bold">
                Where your <span className="font-serif italic text-luminaria-glow font-normal">donation goes.</span>
              </h2>
              <p className="text-white/80 max-w-2xl mx-auto text-lg md:text-xl font-light leading-relaxed">
                Every contribution directly funds the tools, spaces, and support that turn imagination into action.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              {[
                { title: 'Platform Development', progress: 35, desc: 'Creative digital scaffolding' },
                { title: 'Creative Support', progress: 25, desc: 'Mentorship & resources' },
                { title: 'Community Outreach', progress: 25, desc: 'Events & partnerships' },
                { title: 'Operations', progress: 15, desc: 'Sustainable project care' },
              ].map((cat, i) => (
                <div key={i} className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/[0.08] transition-colors">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-bold text-white/90">{cat.title}</span>
                    <span className="text-[10px] font-mono text-luminaria-glow">{cat.progress}%</span>
                  </div>
                  <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden mb-2">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${cat.progress}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: i * 0.1 }}
                      className="h-full bg-luminaria-glow"
                    />
                  </div>
                  <p className="text-white/40 text-[11px] leading-tight">{cat.desc}</p>
                </div>
              ))}
            </div>

            <p className="pt-8 text-white/60 font-normal leading-relaxed text-base max-w-2xl mx-auto border-t border-white/5">
              Your support builds a home for the visions that become a better tomorrow.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};



const FinalCTA = () => {
  return (
    <section id="donate" className="pt-0 pb-6 md:pt-0 md:pb-10 px-6 relative overflow-hidden bg-white text-slate-900">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1615799998603-7c6270a45196?w=2000&auto=format&fit=crop&q=80" 
          alt="White texture background" 
          className="w-full h-full object-cover opacity-60"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-white/30" />
      </div>
      
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center">
          <FadeIn direction="up">
            <div className="flex flex-col items-center">
                <h2 className="mb-8 md:mb-12 text-slate-900">
                  <span className="text-luminaria-glow">The mission is beginning.</span> <br />
                  <span className="font-serif italic text-slate-900 font-normal">The vision is ready.</span>
                </h2>
              
              <div className="space-y-6 md:space-y-8 mb-8 md:mb-12 flex flex-col items-center">
                <p className="text-xl md:text-3xl font-serif font-light text-slate-800 italic border-t border-luminaria-glow/20 pt-8 md:pt-10 px-4 md:px-6 leading-snug">
                  A better world doesn't wait to be imagined —<br />
                  it waits for the people willing to help build it.
                </p>

                <div className="space-y-8">
                  <p className="text-slate-800 font-normal">
                    Join as a founding supporter. <br />
                    Help create the space where:
                  </p>
                  
                  <div className="space-y-4 flex flex-col items-center">
                    <p className="text-2xl font-medium text-slate-900 group cursor-default hover:text-luminaria-glow transition-colors duration-500">visions become action</p>
                    <p className="text-2xl font-medium text-slate-900 group cursor-default hover:text-luminaria-glow transition-colors duration-500">ideas become connection</p>
                    <p className="text-2xl font-medium text-slate-900 group cursor-default hover:text-luminaria-glow transition-colors duration-500">the future begins to take shape</p>
                  </div>
                </div>
              </div>

              <div className="space-y-6 flex flex-col items-center w-full max-w-xl">
                <a 
                  href={FUNDRAISING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full md:w-auto bg-luminaria-glow text-white font-bold py-2.5 md:py-4 px-6 md:px-8 rounded-xl text-xs md:text-base shadow-[0_20px_48px_rgba(239,159,39,0.3)] hover:shadow-[0_24px_60px_rgba(239,159,39,0.45)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-500 group flex items-center justify-center gap-4"
                >
                  Donate to bring the gallery to life <ArrowRight className="w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-1 transition-transform" />
                </a>

                <p className="text-sm text-slate-500 font-medium">
                  Your support helps us build the Thriving World Gallery · Secure · Tax-deductible via Fractured Atlas
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};


const WaitlistForm = () => {
  const [submitted, setSubmitted] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const successRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (submitted && successRef.current) {
      successRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [submitted]);

  const handleIFrameLoad = () => {
    if (isSubmitting) {
      setSubmitted(true);
      setIsSubmitting(false);
    }
  };

  const handleFormSubmit = () => {
    setIsSubmitting(true);
  };

  if (submitted) {
    return (
      <motion.div 
        ref={successRef}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center text-center p-2 space-y-2 w-full h-[135px]"
      >
        <div className="w-9 h-9 bg-luminaria-glow/20 rounded-full flex items-center justify-center relative">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", damping: 12, stiffness: 200, delay: 0.1 }}
          >
            <Check className="w-4.5 h-4.5 text-luminaria-glow" />
          </motion.div>
          <div className="absolute inset-0 rounded-full animate-ping-slow bg-luminaria-glow/5" />
        </div>
        
        <div className="space-y-0.5">
          <h3 className="text-sm font-display font-bold text-[#0a0a1a] tracking-tight leading-none mb-1">Thank you!</h3>
          <p className="text-slate-600 text-[11px] leading-snug max-w-[280px] mx-auto">
            You are officially on the list. Keep an eye on your inbox for updates.
          </p>
        </div>

        <button 
          onClick={() => {
            setSubmitted(false);
            setFirstName('');
            setEmail('');
            setIsSubmitting(false);
          }}
          className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400 hover:text-luminaria-glow transition-colors pt-1"
        >
          Resubmit form
        </button>
      </motion.div>
    );
  }

  return (
    <div className="w-full text-slate-800 font-sans p-1">
      <iframe 
        name="gh-submit-iframe" 
        ref={iframeRef}
        style={{ display: 'none' }} 
        onLoad={handleIFrameLoad}
        title="hidden-submit"
      />
      <form 
        action="https://theluminaria.org/gh/forms/86-luminaria-imagineerium/submit/" 
        method="POST" 
        target="gh-submit-iframe"
        onSubmit={handleFormSubmit}
        className="space-y-3 text-left w-full"
      >
        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-1">
            <label htmlFor="first_name_input" className="text-[10px] font-bold text-slate-500 tracking-wide uppercase">
              First Name
            </label>
            <input 
              type="text" 
              name="first_name" 
              id="first_name_input" 
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="First name"
              className="w-full px-2.5 py-1.5 rounded-xl border border-slate-250 bg-white/70 backdrop-blur-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-luminaria-glow/45 focus:border-luminaria-glow transition-all duration-300 text-xs text-ellipsis overflow-hidden"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="email_input" className="text-[10px] font-bold text-slate-500 tracking-wide uppercase">
              Email <span className="text-luminaria-glow">*</span>
            </label>
            <input 
              type="email" 
              name="email" 
              id="email_input" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              required
              className="w-full px-2.5 py-1.5 rounded-xl border border-slate-250 bg-white/70 backdrop-blur-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-luminaria-glow/45 focus:border-luminaria-glow transition-all duration-300 text-xs text-ellipsis overflow-hidden"
            />
          </div>
        </div>

        <button 
          type="submit" 
          disabled={isSubmitting}
          className="w-full bg-luminaria-glow hover:bg-luminaria-glow/95 text-white font-bold py-2 px-4 rounded-xl text-xs transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-55 disabled:cursor-not-allowed flex items-center justify-center gap-1.5 shadow-[0_12px_24px_-8px_rgba(239,159,39,0.35)]"
        >
          {isSubmitting ? 'Joining...' : 'Join the waitlist'} <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
};

const FAQSection = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  useEffect(() => {
    const handleOpenFAQ = (e: any) => {
      const idx = e.detail;
      setIsOpen(true);
      setOpenIdx(idx);
      
      const el = document.getElementById('faq');
      if (el) {
        const offset = 80;
        const elementPosition = el.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    };

    window.addEventListener('open-faq', handleOpenFAQ);
    
    return () => {
      window.removeEventListener('open-faq', handleOpenFAQ);
    };
  }, []);

  const faqs = [
    {
      question: "How do I use it?",
      answer: "It’s simple: Start by entering the Thriving World Gallery to explore visions that resonate with you. You can vote on ideas to show what matters, share your own simple thoughts or expressions of a better world to add to the collective map, and connect with others to help their ideas grow."
    },
    {
      question: "What’s it for?",
      answer: "The Imagineerium is designed to bridge the \"imagination gap\" - the distance between seeing the world we have and visualizing the world we want well enough to actually BUILD it. It is a dedicated space where the \"art of imagineering a thriving world” is practiced by many people like you, providing you with visual models, language, and social scaffolding to help support your natural creativity, and connecting you with others who you can be inspired by, support, and collaborate with."
    },
    {
      question: "Who needs it?",
      answer: "This is for the people who are tired of just \"scrolling through the headlines\" and feeling a quiet despair. If you have ever felt that your hope for a better world has nowhere to grow, or if you’re a \"tinkerer, creative, or do-er\" working on a piece of the puzzle but feeling isolated, this space is built specifically to give your energy a home."
    },
    {
      question: "Why should I care?",
      answer: "Your imagination is the most powerful \"infrastructure\" you possess for change. By participating, you move from being a victim of happenstance to becoming an architect of global solutions; you aren’t just looking at art - you are helping to create the blueprints for a world where you and the people you love can actually thrive in balance with the planet."
    },
    {
      question: "What kind of people are here?",
      answer: "You will find a global collective of \"Imagineers\"—artists, engineers, architects, and everyday visionaries who refuse to accept \"the way it is\" as the only way. This is a community that sees your \"childish\" hope as a sophisticated tool for a better tomorrow, and offers a diverse, inclusive sanctuary for people from all walks of life to collaborate without the weight of entrenched systems holding them back."
    },
    {
      question: "Where does my donation go?",
      answer: (
        <div className="space-y-4">
          <p>Every donation supports building the first version of the Thriving World Gallery — the platform, design, tools, and early community.</p>
          <p>We’re in the foundation phase. Your support shapes what this becomes.</p>
        </div>
      )
    },

    {
      question: "Do I need to be an artist or have credentials to contribute my vision to the gallery?",
      answer: "Nope! Your credentials are your hopes and dreams and willingness to share them in whatever format works for you, subject to our Terms and Conditions."
    },
    {
      question: "Is this project legitimate?",
      answer: "Yes. We are fiscally sponsored by Fractured Atlas, a registered 501(c)(3) nonprofit. Donations are secure and tax-deductible."
    },
    {
      question: "Can I participate without donating?",
      answer: "Yes. When the gallery launches, anyone can share a vision — for free. Donating now helps us build the space where that becomes possible. Want to thelp us build it by volunteering or donating skills? Email us at imagineerium@theluminaria.com."
    },
    {
      question: "How long until the gallery is finished?",
      answer: "Once we reach our financial goal, we will be able to launch the gallery within 2-3 months. All funds donated will go toward making that vision a reality."
    }
  ];

  return (
    <section id="faq" className="pt-1 pb-6 md:pt-2 md:pb-10 px-6 bg-[#0a0a1a] relative overflow-hidden">
      {/* Texture Background - Replicated from Section 3 (ThrivingSection) */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1550684848-86a5d8727436?w=2000&auto=format&fit=crop&q=80" 
          alt="Dark painterly abstract background" 
          className="w-full h-full object-cover opacity-40 mix-blend-screen"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a1a] via-transparent to-[#0a0a1a]" />
        <div className="absolute inset-0 bg-[#0a0a1a]/40" />
      </div>

      <div className="max-w-md mx-auto relative z-10">
        {/* Groundhogg invitation form */}
        <FadeIn direction="up" className="mb-4 text-center max-w-md mx-auto px-4">
          <div className="mb-4">
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="w-6 h-[1px] bg-luminaria-glow/40" />
              <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-luminaria-glow">Join the Waitlist</span>
              <span className="w-6 h-[1px] bg-luminaria-glow/40" />
            </div>
            <h2 className="text-white text-lg font-display font-medium leading-tight mb-3">
              The gallery is <span className="font-serif italic text-luminaria-glow font-normal">being born.</span>
              <span className="text-xs md:text-sm font-sans font-normal text-white/85 block mt-2 leading-relaxed max-w-md mx-auto">
                Sign up to be part of the founding community — the people who help shape what this becomes from the very beginning.
              </span>
            </h2>
            <div className="relative group p-[1px] rounded-[1rem] bg-white/10 shadow-[0_15px_30px_-10px_rgba(0,0,0,0.3)] border border-white/20 overflow-hidden max-w-md mx-auto">
              <div className="relative rounded-[calc(1rem-1px)] bg-white/95 backdrop-blur-md p-2.5 md:p-3 flex items-center justify-center overflow-hidden h-[155px]">
                {/* Background Texture for form card - following FAQ style */}
                <div className="absolute inset-0 z-0 pointer-events-none">
                  <img 
                    src="https://images.unsplash.com/photo-1615799998603-7c6270a45196?w=2000&auto=format&fit=crop&q=80"
                    alt="Waitlist form background"
                    className="w-full h-full object-cover opacity-60"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-white/40" />
                </div>

                <div className="relative z-10 w-full">
                  <WaitlistForm />
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

        <div 
          className={`overflow-hidden transition-all duration-700 rounded-2xl border relative ${
            isOpen 
              ? 'bg-white border-luminaria-glow/20 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] scale-[1.01]' 
              : 'bg-white/95 backdrop-blur-md border-black/5 hover:border-black/10 hover:shadow-lg'
          }`}
        >
          {/* Background Texture for Main FAQ Card */}
          <div className="absolute inset-0 z-0 h-full w-full pointer-events-none">
            <img 
              src="https://images.unsplash.com/photo-1615799998603-7c6270a45196?w=2000&auto=format&fit=crop&q=80"
              alt="FAQ card background"
              className="w-full h-full object-cover opacity-60"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-white/40" />
          </div>

          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="w-full px-4 md:px-6 py-3 md:py-4 flex items-center justify-between text-left group gap-4 relative z-10"
          >
            <div className="flex flex-col gap-0.5">
              <div className="flex items-center gap-2">
                <span className="w-4 h-[1px] bg-luminaria-glow/40" />
                <span className="text-[8px] md:text-[9px] font-bold uppercase tracking-[0.2em] text-luminaria-glow">Answers & Inquiries</span>
              </div>
              <span className={`text-base md:text-lg font-bold tracking-tight transition-colors duration-500 text-slate-900`}>
                FAQ
              </span>
            </div>
            <div className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-700 ${
              isOpen 
                ? 'bg-luminaria-glow text-white shadow-md shadow-luminaria-glow/20' 
                : 'bg-white text-slate-400 group-hover:bg-luminaria-glow group-hover:text-white group-hover:shadow-md shadow-sm border border-black/5'
            }`}>
              {isOpen ? (
                <motion.div animate={{ rotate: 180 }} transition={{ duration: 0.5, ease: "circOut" }}>
                  <ChevronDown className="w-3.5 h-3.5" />
                </motion.div>
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </div>
          </button>
          
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="overflow-hidden relative z-10"
              >
                <div className="px-4 md:px-6 pb-6 md:pb-8">
                  <div className="space-y-3">
                    {faqs.map((faq, idx) => (
                      <div 
                        key={idx}
                        className={`overflow-hidden transition-all duration-500 rounded-xl border relative ${
                          openIdx === idx 
                            ? 'bg-white border-luminaria-glow/10 shadow-sm' 
                            : 'bg-white border-slate-100 hover:border-slate-200'
                        }`}
                      >
                        {/* Background Texture for individual FAQ item */}
                        <div className="absolute inset-0 z-0 h-full w-full pointer-events-none">
                          <img 
                            src="https://images.unsplash.com/photo-1615799998603-7c6270a45196?w=2000&auto=format&fit=crop&q=80"
                            alt="FAQ item background"
                            className="w-full h-full object-cover opacity-40"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-white/20" />
                        </div>

                        <button 
                          onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                          className="w-full px-4 md:px-5 py-3 flex items-center justify-between text-left group relative z-10"
                        >
                          <span 
                            className={`text-[13px] md:text-[14px] font-bold tracking-tight transition-colors duration-300 ${
                              openIdx === idx ? 'text-luminaria-glow' : 'text-slate-900'
                            }`}
                          >
                            {faq.question}
                          </span>
                          <div className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-500 ${
                            openIdx === idx 
                              ? 'bg-luminaria-glow text-white rotate-180' 
                              : 'bg-white text-slate-400 border border-black/5'
                          }`}>
                            <ChevronDown className="w-3.5 h-3.5" />
                          </div>
                        </button>
                        
                        <AnimatePresence>
                          {openIdx === idx && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.4, ease: "circOut" }}
                              className="overflow-hidden relative z-10"
                            >
                              <div 
                                className="px-4 md:px-5 pb-4 md:pb-5 text-slate-600 leading-relaxed pt-1"
                              >
                                {faq.answer}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="bg-[#1A2A3A] py-12 px-6 text-white relative overflow-hidden">
      {/* Structural Paper Depth Shadow - Subtle Vignette only */}
      <div className="absolute inset-0 pointer-events-none" 
        style={{ 
          background: `radial-gradient(circle at 70% 30%, transparent 60%, rgba(200, 190, 170, 0.05) 100%)`,
        }} 
      />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center mb-6 group cursor-pointer">
              <div className="flex flex-col">
                <span className="text-2xl font-display font-bold tracking-tight text-white leading-none">
                  Luminaria
                </span>
                <span className="text-[11px] font-bold tracking-[0.3em] uppercase text-white/40">
                  Imagineerium
                </span>
              </div>
            </div>
            <p className="text-white/70 text-base font-normal leading-relaxed max-w-sm mb-6">
              Luminaria Imagineerium is an arts and innovation project building an interactive online gallery for collective imagination and creative action.
            </p>
            <div className="flex items-center gap-4">
              {[Mail, Linkedin].map((Icon, idx) => (
                <a 
                  key={idx} 
                  href={idx === 0 ? "mailto:Imagineerium@theluminaria.com" : "https://www.linkedin.com/company/the-luminaria/"} 
                  target={idx === 1 ? "_blank" : undefined}
                  rel={idx === 1 ? "noopener noreferrer" : undefined}
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-luminaria-glow text-white transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
 
          <div>
            <h4 className="font-display font-bold text-base mb-6 uppercase tracking-widest text-white/60">Contact</h4>
            <div className="space-y-4 text-white/60 text-sm">
              <p>Questions? Contact us at <a href="mailto:Imagineerium@theluminaria.com" className="hover:text-luminaria-glow transition-colors">Imagineerium@theluminaria.com</a></p>
              <ul className="space-y-2 pt-2 border-t border-white/10">
                <li><a href="https://theluminariacollective.com/" target="_blank" rel="noopener noreferrer" className="hover:text-luminaria-glow transition-colors">theluminariacollective.com</a></li>
                <li><a href="https://www.linkedin.com/company/the-luminaria/" target="_blank" rel="noopener noreferrer" className="hover:text-luminaria-glow transition-colors">LinkedIn: The Luminaria</a></li>
                <li><a href="https://www.theluminaria.org" target="_blank" rel="noopener noreferrer" className="hover:text-luminaria-glow transition-colors">theluminaria.org</a></li>
              </ul>
            </div>
          </div>
        </div>
 
        <div className="pt-8 border-t border-white/10 space-y-6">
          <div className="max-w-4xl">
            <p className="text-white/50 text-xs font-medium leading-relaxed mb-4">
              Luminaria Imagineerium is a sponsored project of Fractured Atlas, a non-profit arts service organization. Contributions for the charitable purposes of Luminaria Imagineerium must be made payable to “Fractured Atlas” only and are tax-deductible to the extent permitted by law.
            </p>
            <p className="text-white/50 text-xs font-medium">
              You can view the <a href="https://identity.fracturedatlas.org/privacy" target="_blank" rel="noopener noreferrer" className="underline hover:text-white transition-colors">Fractured Atlas Privacy Policy</a> to learn how your donor data is protected.
            </p>
          </div>
          <p className="text-white/40 text-[11px] tracking-widest uppercase py-4 font-bold">
            &copy; 2026 Luminaria Imagineerium. Built with wonder.
          </p>
        </div>
      </div>
    </footer>
  );
};

const Banner = () => {
  return (
    <div className="bg-[#0A0F1F] text-white border-b border-white/10 text-center py-3 px-4 text-xs md:text-sm font-sans flex items-center justify-center relative z-[1100]">
      <span className="flex items-center gap-1.5 md:gap-2 justify-center flex-wrap">
        <span>🙏</span>
        <span className="font-medium text-white/90">
          Thank you to everyone who donated and shared. The campaign has closed — but donations to the gallery are still open.
        </span>
        <a 
          href={FUNDRAISING_URL} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-luminaria-glow font-bold hover:underline inline-flex items-center gap-1 transition-colors hover:text-white ml-1 shrink-0"
        >
          Donate <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </span>
    </div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-luminaria-glow selection:text-white bg-warm-light">
      <Banner />
      <Navbar />
      <main>
        {/* 1 */} <Hero />
        {/* 2 */} <GuideSection />
        {/* 3 */} <ProblemSection />
        {/* 4 */} <GallerySection />
        {/* 5 */} <SpringMatchSection />
        {/* 6 */} <GiftImpactSection />
        {/* 7 */} <CollectiveVisionSection />
        {/* 8 */} <FinalCTA />
        {/* 9 */} <FAQSection />
      </main>
      <Footer />
    </div>
  );
}
