"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  Menu, X, MapPin, Phone, Mail, Clock, Instagram, ChevronDown,
  Palette, Heart, Star, Sparkles, Users, Calendar, ArrowRight,
  PartyPopper, Crown, Music, Gem, Wand2, Scissors, Quote, Play,
} from "lucide-react";
import { DoodleFrame, WobblyFrame, ScallopFrame, GalleryFrame, WavyUnderline } from "./HandDrawnFrames";

gsap.registerPlugin(ScrollTrigger);

/* ─── DATA ─── */
const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Events", href: "#events" },
  { label: "Camps", href: "#camps" },
  { label: "Classes", href: "#classes" },
  { label: "Studio", href: "#studio" },
  { label: "Contact", href: "#contact" },
];

const camps = [
  { name: "Ponies & Unicornies", price: "₹41,999", orig: "₹47,999", ages: "4-8", dates: "June 15-18", color: "bg-pink", icon: <Crown className="w-5 h-5" />, img: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&h=400&fit=crop" },
  { name: "Puppet Playhouse", price: "₹41,999", orig: "₹47,999", ages: "4-8", dates: "June 22-25", color: "bg-blue-sky", icon: <Music className="w-5 h-5" />, img: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=600&h=400&fit=crop" },
  { name: "Trinket Treehouse", price: "₹41,999", orig: "₹47,999", ages: "4-8", dates: "June 29-Jul 2", color: "bg-mint", icon: <Gem className="w-5 h-5" />, img: "https://images.unsplash.com/photo-1560421683-6856ea585c78?w=600&h=400&fit=crop" },
  { name: "Dolls, Witches & Wands", price: "₹41,999", orig: "₹47,999", ages: "4-8", dates: "July 6-9", color: "bg-lavender", icon: <Wand2 className="w-5 h-5" />, img: "https://images.unsplash.com/photo-1607457561901-e6ec3a6d16cf?w=600&h=400&fit=crop" },
  { name: "Wonderland Camp", price: "₹41,999", orig: "₹47,999", ages: "4-8", dates: "July 13-16", color: "bg-coral", icon: <PartyPopper className="w-5 h-5" />, img: "https://images.unsplash.com/photo-1551966775-a4ddc8df052b?w=600&h=400&fit=crop" },
  { name: "Tween Camp", price: "₹41,999", orig: "₹47,999", ages: "9-12", dates: "Aug 17-20", color: "bg-golden", icon: <Scissors className="w-5 h-5" />, img: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=600&h=400&fit=crop" },
];

const testimonials = [
  { name: "Kavitha R.", text: "My daughter absolutely LOVES coming here. The projects are so creative and the instructors are wonderful!", rating: 5, accent: "border-pink" },
  { name: "Arjun & Priya M.", text: "Both our kids attend camps every summer. The mess, the creativity, the joy — it's everything we wanted.", rating: 5, accent: "border-blue-sky" },
  { name: "Sneha D.", text: "The tween nights are a HIT. My 11-year-old talks about it for weeks. Such a safe, fun, creative space.", rating: 5, accent: "border-golden" },
  { name: "Rahul K.", text: "We tried the open studio on a whim and now we're regulars. The whole family loves creating together.", rating: 5, accent: "border-lavender" },
];

const studioImgs = [
  "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=500&h=400&fit=crop",
  "https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=500&h=400&fit=crop",
  "https://images.unsplash.com/photo-1560421683-6856ea585c78?w=500&h=400&fit=crop",
  "https://images.unsplash.com/photo-1607457561901-e6ec3a6d16cf?w=500&h=400&fit=crop",
];

/* ─── SVG SECTION DIVIDERS ─── */
function WaveDivider({ fill = "#FFF9F0", flip = false }: { fill?: string; flip?: boolean }) {
  return (
    <div className={`w-full overflow-hidden leading-[0] ${flip ? "rotate-180" : ""}`} style={{ marginTop: "-1px", marginBottom: "-1px" }}>
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-12 md:h-16 lg:h-20 block">
        <path d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z" fill={fill} />
      </svg>
    </div>
  );
}

function PaintDripDivider({ fill = "#FFF9F0", bg = "transparent" }: { fill?: string; bg?: string }) {
  return (
    <div className="w-full overflow-hidden leading-[0] relative" style={{ marginTop: "-2px" }}>
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-20 md:h-28 lg:h-32 block">
        <rect width="1440" height="120" fill={bg} />
        <path d="M0,0 L1440,0 L1440,50 Q1400,50 1380,65 Q1360,80 1340,80 Q1320,80 1300,65 Q1280,50 1240,50 Q1200,50 1180,65 Q1160,80 1140,80 Q1120,80 1100,65 Q1080,50 1040,50 Q1000,50 980,65 Q960,80 940,80 Q920,80 900,65 Q880,50 840,50 Q800,50 780,65 Q760,80 740,80 Q720,80 700,65 Q680,50 640,50 Q600,50 580,65 Q560,80 540,80 Q520,80 500,65 Q480,50 440,50 Q400,50 380,65 Q360,80 340,80 Q320,80 300,65 Q280,50 240,50 Q200,50 180,65 Q160,80 140,80 Q120,80 100,65 Q80,50 40,50 Q20,50 0,50 Z" fill={fill} />
      </svg>
    </div>
  );
}

/* ─── PAINT BLOB ─── */
function Blob({ className = "", color = "#F5B731" }: { className?: string; color?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 200" fill={color}>
      <path d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,79.6,-45.8C87.4,-32.5,90,-16.3,88.5,-0.9C87,14.5,81.4,29,73.1,41.8C64.8,54.6,53.8,65.7,40.8,73.2C27.8,80.7,12.9,84.6,-1.4,87C-15.7,89.4,-31.4,90.3,-44.3,83.8C-57.2,77.3,-67.3,63.4,-74.8,48.5C-82.3,33.6,-87.2,17.8,-86.8,0.2C-86.4,-17.3,-80.7,-34.7,-71.3,-48.3C-61.9,-61.9,-48.8,-71.7,-34.8,-78.9C-20.8,-86.1,-5.9,-90.7,5.3,-99.8C16.5,-108.9,30.6,-83.6,44.7,-76.4Z" transform="translate(100 100)" />
    </svg>
  );
}

function StarBurst({ className = "", color = "#5BC4F1" }: { className?: string; color?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill={color}>
      <polygon points="50,2 63,38 100,38 70,60 80,95 50,74 20,95 30,60 0,38 37,38" />
    </svg>
  );
}

/* ═══════════════════════════════════════════
   MAIN HOMEPAGE COMPONENT
   ═══════════════════════════════════════════ */
export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useGSAP(() => {
    /* Hero parallax */
    gsap.to(".hero-content", {
      yPercent: -30, opacity: 0, ease: "none",
      scrollTrigger: { trigger: "#home", start: "top top", end: "bottom top", scrub: 1.2 },
    });
    gsap.to(".hero-bg", {
      yPercent: 18, ease: "none",
      scrollTrigger: { trigger: "#home", start: "top top", end: "bottom top", scrub: 1.2 },
    });

    /* Generic reveal for headings */
    gsap.utils.toArray<HTMLElement>(".g-reveal").forEach((el) => {
      gsap.fromTo(el,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1, ease: "power4.out",
          scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none reverse" } }
      );
    });

    /* 3D card pop */
    gsap.utils.toArray<HTMLElement>(".g-card").forEach((card, i) => {
      gsap.fromTo(card,
        { opacity: 0, y: 80, rotateX: 12, scale: 0.88 },
        { opacity: 1, y: 0, rotateX: 0, scale: 1,
          duration: 0.85, delay: i * 0.08, ease: "back.out(1.4)",
          scrollTrigger: { trigger: card, start: "top 90%", toggleActions: "play none none reverse" } }
      );
    });

    /* Camp cards flip */
    gsap.utils.toArray<HTMLElement>(".g-camp").forEach((card, i) => {
      gsap.fromTo(card,
        { opacity: 0, y: 90, rotateY: -12, scale: 0.85 },
        { opacity: 1, y: 0, rotateY: 0, scale: 1,
          duration: 0.9, delay: i * 0.1, ease: "back.out(1.2)",
          scrollTrigger: { trigger: card, start: "top 90%", toggleActions: "play none none reverse" } }
      );
    });

    /* Testimonials tilt-in */
    gsap.utils.toArray<HTMLElement>(".g-testi").forEach((card, i) => {
      gsap.fromTo(card,
        { opacity: 0, y: 50, rotateZ: i % 2 === 0 ? -4 : 4, scale: 0.9 },
        { opacity: 1, y: 0, rotateZ: 0, scale: 1,
          duration: 0.7, delay: i * 0.1, ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 90%", toggleActions: "play none none reverse" } }
      );
    });

    /* Studio images */
    gsap.utils.toArray<HTMLElement>(".g-studio").forEach((img, i) => {
      gsap.fromTo(img,
        { opacity: 0, scale: 0.8, rotateZ: i % 2 === 0 ? -4 : 4 },
        { opacity: 1, scale: 1, rotateZ: 0,
          duration: 0.8, delay: i * 0.1, ease: "power3.out",
          scrollTrigger: { trigger: img, start: "top 90%", toggleActions: "play none none reverse" } }
      );
    });

    /* Why cards */
    gsap.utils.toArray<HTMLElement>(".g-why").forEach((card, i) => {
      gsap.fromTo(card,
        { opacity: 0, y: 50, scale: 0.85 },
        { opacity: 1, y: 0, scale: 1,
          duration: 0.6, delay: i * 0.08, ease: "power2.out",
          scrollTrigger: { trigger: card, start: "top 90%", toggleActions: "play none none reverse" } }
      );
    });

    /* Marquees */
    gsap.utils.toArray<HTMLElement>(".g-marquee-inner").forEach((inner) => {
      gsap.to(inner, { xPercent: -50, ease: "none", duration: 30, repeat: -1 });
    });

    /* Rotating badge */
    gsap.to(".g-rotate-badge", { rotation: 360, duration: 14, repeat: -1, ease: "none" });

  }, { scope: mainRef });

  return (
    <div ref={mainRef} className="relative w-full overflow-x-hidden bg-warm-white">

      {/* ─── PROGRESS BAR ─── */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-golden z-[60] origin-left" style={{ scaleX: scrollYProgress }} />

      {/* ═══════════════════════════════════════
          NAVIGATION
         ═══════════════════════════════════════ */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-warm-white/95 backdrop-blur-xl shadow-lg shadow-charcoal/5 py-0" : "bg-transparent py-1"}`}>
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <a href="#home" className="flex items-center gap-3">
              <Image src="/logo.png" alt="The Messy Art House" width={44} height={44} className="rounded-lg" />
              <div className="hidden sm:block leading-tight">
                <span className="font-[var(--font-fredoka)] font-bold text-base text-charcoal block">THE MESSY</span>
                <span className="font-[var(--font-fredoka)] font-bold text-[10px] text-charcoal/50 tracking-[0.25em] block">ART HOUSE</span>
              </div>
            </a>
            <div className="hidden lg:flex items-center gap-7">
              {navLinks.map((l) => (
                <a key={l.href} href={l.href} className="text-charcoal/60 hover:text-charcoal font-medium text-sm transition-colors relative group">
                  {l.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-golden rounded-full group-hover:w-full transition-all duration-300" />
                </a>
              ))}
              <Link href="/enroll" className="bg-golden hover:bg-golden-dark text-charcoal font-[var(--font-fredoka)] font-bold px-7 py-2.5 rounded-full text-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">
                Enroll Now
              </Link>
            </div>
            <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden p-2 rounded-xl hover:bg-golden/10 transition-colors">
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {menuOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="lg:hidden bg-warm-white/95 backdrop-blur-xl border-t border-golden/10 overflow-hidden">
              <div className="px-6 py-6 space-y-3">
                {navLinks.map((l) => (
                  <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className="block text-charcoal font-medium text-lg hover:text-golden transition-colors">{l.label}</a>
                ))}
                <Link href="/enroll" onClick={() => setMenuOpen(false)} className="block bg-golden text-charcoal font-bold px-6 py-3 rounded-full text-center mt-3">Enroll Now</Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ═══════════════════════════════════════
          SECTION 1 — HERO
          Golden bg, big type, paint blobs, floating images
         ═══════════════════════════════════════ */}
      <section id="home" className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-golden via-golden to-golden-dark w-full">
        <div className="hero-bg absolute inset-0 overflow-hidden pointer-events-none">
          <Blob className="absolute -top-24 -left-24 w-72 h-72 md:w-[28rem] md:h-[28rem] opacity-25" color="#E8729A" />
          <Blob className="absolute -bottom-20 -right-20 w-64 h-64 md:w-96 md:h-96 opacity-20" color="#5BC4F1" />
          <Blob className="absolute top-[20%] right-[8%] w-40 h-40 opacity-15" color="#C9A4D4" />
          <StarBurst className="absolute top-[12%] right-[18%] w-10 h-10 md:w-14 md:h-14 opacity-50" color="#EF6F6C" />
          <StarBurst className="absolute bottom-[22%] left-[12%] w-8 h-8 md:w-12 md:h-12 opacity-40" color="#A8D8C8" />
          <motion.div className="absolute top-[18%] left-[6%] w-14 h-14 md:w-20 md:h-20 bg-coral/15 rounded-2xl border-2 border-coral/20" animate={{ rotateZ: [0, 90, 180, 270, 360] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} />
          <motion.div className="absolute bottom-[28%] right-[6%] w-10 h-10 md:w-16 md:h-16 bg-mint/20 rounded-full" animate={{ y: [0, -25, 0] }} transition={{ duration: 5, repeat: Infinity }} />
          {/* Floating images */}
          <div className="absolute top-16 right-[4%] w-44 h-32 md:w-64 md:h-44 rounded-2xl overflow-hidden opacity-50 rotate-3 shadow-2xl hidden md:block">
            <Image src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&h=300&fit=crop" alt="" fill className="object-cover" />
          </div>
          <div className="absolute bottom-20 left-[3%] w-36 h-28 md:w-56 md:h-40 rounded-2xl overflow-hidden opacity-40 -rotate-3 shadow-2xl hidden md:block">
            <Image src="https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=400&h=300&fit=crop" alt="" fill className="object-cover" />
          </div>
        </div>

        <div className="hero-content relative z-10 text-center px-6 max-w-5xl mx-auto pt-24 w-full">
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }}>
            <Image src="/logo.png" alt="The Messy Art House" width={180} height={90} className="mx-auto mb-4 drop-shadow-xl" priority />
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 }} className="font-[var(--font-fredoka)] text-[3.5rem] sm:text-7xl md:text-8xl lg:text-9xl font-bold text-charcoal leading-[0.88] mb-3">
            <span className="block">THE MESSY</span>
            <span className="block text-stroke">ART HOUSE</span>
          </motion.h1>

          <motion.div initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4, type: "spring", stiffness: 180 }} className="relative inline-block my-3">
            <Blob className="w-72 h-20 md:w-[26rem] md:h-24" color="#E8729A" />
            <span className="absolute inset-0 flex items-center justify-center font-[var(--font-caveat)] text-xl md:text-2xl lg:text-3xl text-white font-bold">
              Art Meets Play, Play Meets Art
            </span>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-6">
            <Link href="/enroll" className="bg-charcoal text-golden font-[var(--font-fredoka)] font-bold px-10 py-4 rounded-full text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex items-center gap-2">
              Enroll Now <ArrowRight className="w-5 h-5" />
            </Link>
            <a href="#camps" className="bg-white/30 backdrop-blur-sm text-charcoal font-[var(--font-fredoka)] font-semibold px-8 py-4 rounded-full text-lg hover:bg-white/50 hover:-translate-y-1 transition-all duration-300">
              Explore Camps
            </a>
          </motion.div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10">
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2.5, repeat: Infinity }}>
            <ChevronDown className="w-7 h-7 text-charcoal/30" />
          </motion.div>
        </div>
      </section>

      {/* ─── MARQUEE 1 ─── */}
      <div className="bg-charcoal py-3.5 overflow-hidden">
        <div className="g-marquee-inner flex whitespace-nowrap">
          {[...Array(2)].map((_, idx) => (
            <div key={idx} className="flex items-center gap-8 px-4">
              {["PAINT THE WORLD", "GET MESSY", "CREATE MAGIC", "ART IS FUN", "PLAY & CREATE", "IMAGINE MORE", "SPLASH & DASH"].map((t, i) => (
                <span key={i} className="flex items-center gap-5">
                  <span className="font-[var(--font-fredoka)] text-lg md:text-xl font-bold text-golden tracking-wider">{t}</span>
                  <StarBurst className="w-4 h-4 shrink-0" color="#E8729A" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════════════
          SECTION 2 — ABOUT / PROCESS ART
          Deep blue with grid overlay
         ═══════════════════════════════════════ */}
      <section id="about" className="relative py-28 md:py-36 overflow-hidden" style={{ background: "linear-gradient(145deg, #1a3a8f 0%, #2952c8 60%, #1a3a8f 100%)" }}>
        <div className="absolute inset-0 opacity-[0.12]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)", backgroundSize: "50px 50px" }} />

        <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="relative inline-block g-reveal">
              <Blob className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 md:w-36 md:h-36 opacity-90 z-0" color="#F5B731" />
              <h2 className="relative z-10 font-[var(--font-fredoka)] text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
                WHAT IS<br />PROCESS ART?
              </h2>
            </div>
          </div>

          <div className="g-card max-w-3xl mx-auto" style={{ perspective: "800px" }}>
            <div className="relative">
              <WobblyFrame className="bg-white rounded-3xl p-10 md:p-14 shadow-2xl" stroke="#2D2D2D" strokeWidth={4.5}>
                <p className="text-charcoal/65 text-base md:text-lg leading-relaxed text-center mb-6">
                  Process art is all about the <strong className="text-charcoal">experience</strong> of creating, not the final product.
                  At The Messy Art House, kids explore materials, textures, and colors freely — building confidence,
                  creativity, and a lifelong love for art.
                </p>
                <p className="font-[var(--font-caveat)] text-2xl md:text-3xl text-center text-pink font-bold mb-6">
                  &quot;The process IS the masterpiece.&quot;
                </p>
                <div className="flex justify-center">
                  <Link href="/about" className="bg-golden text-charcoal font-[var(--font-fredoka)] font-bold px-9 py-3.5 rounded-full hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center gap-2 text-base">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </WobblyFrame>
            </div>
          </div>

          {/* Star-burst event links */}
          <div className="mt-24 text-center">
            <h3 className="font-[var(--font-fredoka)] text-3xl md:text-4xl font-bold text-white mb-3 g-reveal">OUR STUDIO EVENTS</h3>
            <p className="font-[var(--font-caveat)] text-xl text-white/60 mb-12 g-reveal">Check out what&apos;s happening at our Bangalore studio</p>
            <div className="flex flex-wrap justify-center gap-6 md:gap-8 lg:gap-10">
              {[
                { label: "Camps", href: "/camps", color: "#EF6F6C", icon: <PartyPopper className="w-6 h-6" /> },
                { label: "Classes", href: "#classes", color: "#5BC4F1", icon: <Palette className="w-6 h-6" /> },
                { label: "Open Studio", href: "#studio", color: "#A8D8C8", icon: <Sparkles className="w-6 h-6" /> },
                { label: "Tween Night", href: "#events", color: "#C9A4D4", icon: <Star className="w-6 h-6" /> },
                { label: "Parties", href: "/events", color: "#E8729A", icon: <PartyPopper className="w-6 h-6" /> },
              ].map((tab, i) => (
                <Link key={i} href={tab.href} className="g-card group">
                  <div className="relative hover:-translate-y-3 hover:scale-105 transition-all duration-400">
                    <StarBurst className="w-32 h-32 md:w-36 md:h-36 lg:w-40 lg:h-40 drop-shadow-lg group-hover:drop-shadow-2xl transition-all" color={tab.color} />
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                      {tab.icon}
                      <span className="font-[var(--font-fredoka)] text-sm md:text-base font-bold mt-1.5">{tab.label}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── WAVE → PINK ─── */}
      <WaveDivider fill="#E8729A" />

      {/* ═══════════════════════════════════════
          SECTION 3 — EVENTS (Pink)
         ═══════════════════════════════════════ */}
      <section id="events" className="relative py-28 md:py-36 bg-pink overflow-hidden w-full">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="font-[var(--font-fredoka)] text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 g-reveal">PLAN AN EVENT</h2>
            <p className="text-white/80 text-lg max-w-2xl mx-auto g-reveal">Birthday parties, team events, and private workshops — let us create a messy,<br className="hidden md:block" /> magical experience!</p>
          </div>

          {/* Big event image */}
          <div className="g-card max-w-4xl mx-auto mb-16" style={{ perspective: "800px" }}>
            <div className="bg-white/10 backdrop-blur-sm rounded-[2rem] p-2 shadow-2xl">
              <div className="relative h-60 md:h-[22rem] rounded-[1.5rem] overflow-hidden">
                <Image src="https://images.unsplash.com/photo-1560421683-6856ea585c78?w=1200&h=600&fit=crop" alt="Plan an event" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/30 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10">
                  <h3 className="font-[var(--font-fredoka)] text-2xl md:text-4xl font-bold text-white mb-2">Art Parties & Events</h3>
                  <p className="text-white/75 mb-5 max-w-md hidden md:block">From messy birthday bashes to creative team-building — we handle everything.</p>
                  <div className="flex flex-wrap gap-3">
                    <Link href="/events" className="bg-teal text-white font-[var(--font-fredoka)] font-bold px-8 py-3 rounded-full hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center gap-2 text-sm">
                      Plan Your Event <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link href="/contact" className="bg-white/20 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-full hover:bg-white/30 transition-all text-sm">
                      Contact Us
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Open Studio + Tween Night */}
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: "Open Studio", icon: <Palette className="w-6 h-6" />, time: "Mon & Tue 3-5pm · Sat 1-5pm", desc: "Stay with your child while they create. Choose a making base and enjoy the variety of embellishments!", price: "₹2,099", unit: "/ pass", color: "bg-teal" },
              { title: "Tween Night", icon: <Star className="w-6 h-6" />, time: "Every 3rd Friday · 6-8pm", desc: "Crafting, friends, and pizza! Each night features a unique project plus jewelry and sticker-making tables.", price: "₹4,599", unit: "/ pass", color: "bg-lavender" },
            ].map((item, i) => (
              <div key={i} className="g-card" style={{ perspective: "600px" }}>
                <ScallopFrame className="bg-white/95 rounded-3xl p-7 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-500" stroke="rgba(255,255,255,0.9)" strokeWidth={3}>
                  <div className={`${item.color} w-12 h-12 rounded-2xl flex items-center justify-center text-white mb-4`}>{item.icon}</div>
                  <h3 className="font-[var(--font-fredoka)] text-2xl font-bold text-charcoal mb-1">{item.title}</h3>
                  <p className="text-charcoal/50 text-sm font-medium mb-4 flex items-center gap-2"><Clock className="w-4 h-4" /> {item.time}</p>
                  <p className="text-charcoal/60 leading-relaxed mb-6 text-sm">{item.desc}</p>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <span className="font-[var(--font-fredoka)] text-2xl font-bold text-charcoal">{item.price}<span className="text-charcoal/35 text-sm font-normal ml-1">{item.unit}</span></span>
                    <Link href="/enroll" className={`${item.color} text-white font-[var(--font-fredoka)] font-bold px-6 py-2.5 rounded-full text-sm hover:brightness-110 hover:shadow-lg transition-all flex items-center gap-1 shrink-0`}>
                      Buy Pass <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </ScallopFrame>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── MARQUEE 2 ─── */}
      <div className="bg-golden py-3.5 overflow-hidden">
        <div className="g-marquee-inner flex whitespace-nowrap">
          {[...Array(2)].map((_, idx) => (
            <div key={idx} className="flex items-center gap-8 px-4">
              {["SUMMER CAMPS 2026", "ENROLL NOW", "LIMITED SPOTS", "AGES 4-12", "4 DAYS OF FUN", "BOOK TODAY", "CREATE MEMORIES"].map((t, i) => (
                <span key={i} className="flex items-center gap-5">
                  <span className="font-[var(--font-fredoka)] text-lg md:text-xl font-bold text-charcoal tracking-wider">{t}</span>
                  <span className="w-2.5 h-2.5 rounded-full bg-pink shrink-0" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════════════
          SECTION 4 — SUMMER CAMPS
         ═══════════════════════════════════════ */}
      <section id="camps" className="relative py-28 md:py-36 bg-warm-white w-full">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="font-[var(--font-caveat)] text-2xl text-coral block mb-1 g-reveal">Summer 2026</span>
            <h2 className="font-[var(--font-fredoka)] text-4xl md:text-6xl font-bold text-charcoal mb-2 g-reveal">
              SUMMER <span className="text-coral">CAMPS</span>
            </h2>
            <WavyUnderline className="mx-auto mb-4" color="#EF6F6C" width={180} />
            <p className="text-charcoal/55 text-lg max-w-xl mx-auto g-reveal">4 hours a day, 4 consecutive days of pure creative magic. Drop-off only, ages 4+.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7" style={{ perspective: "1000px" }}>
            {camps.map((c, i) => (
              <div key={i} className="g-camp" style={{ transformStyle: "preserve-3d" }}>
                <div className="group bg-white rounded-[1.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-charcoal/[0.04]">
                  <div className="relative h-48 overflow-hidden">
                    <Image src={c.img} alt={c.name} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className={`absolute inset-0 ${c.color} opacity-[0.12] group-hover:opacity-[0.06] transition-opacity`} />
                    <div className="absolute top-3 left-3">
                      <span className={`${c.color} text-white px-3 py-1 rounded-full text-[11px] font-bold flex items-center gap-1 shadow-lg`}>{c.icon} Ages {c.ages}</span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-[var(--font-fredoka)] text-lg font-bold text-charcoal mb-0.5">{c.name}</h3>
                    <p className="font-[var(--font-caveat)] text-base text-charcoal/45 mb-3 flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {c.dates}</p>
                    <div className="flex items-baseline gap-2 mb-4">
                      <span className="font-[var(--font-fredoka)] text-xl font-bold text-charcoal">{c.price}</span>
                      <span className="text-charcoal/35 text-xs line-through">{c.orig}</span>
                    </div>
                    <Link href="/enroll" className={`w-full ${c.color} text-white font-[var(--font-fredoka)] font-bold py-2.5 rounded-full text-sm hover:shadow-lg hover:brightness-110 transition-all flex items-center justify-center gap-2`}>
                      Book Now <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10 g-reveal">
            <Link href="/camps" className="inline-flex items-center gap-2 bg-charcoal text-golden font-[var(--font-fredoka)] font-bold px-10 py-4 rounded-full text-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
              View All Camp Details <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── WAVE → BLUE-LIGHT ─── */}
      <WaveDivider fill="#C8E8F5" />

      {/* ═══════════════════════════════════════
          SECTION 5 — CLASSES
         ═══════════════════════════════════════ */}
      <section id="classes" className="relative py-28 md:py-36 overflow-hidden" style={{ background: "linear-gradient(180deg, #C8E8F5 0%, #ddf0fa 100%)" }}>
        <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "linear-gradient(#2D2D2D 1px, transparent 1px), linear-gradient(90deg, #2D2D2D 1px, transparent 1px)", backgroundSize: "36px 36px" }} />
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-14">
            <span className="font-[var(--font-caveat)] text-2xl text-blue-sky block mb-1 g-reveal">Weekly Sessions</span>
            <h2 className="font-[var(--font-fredoka)] text-4xl md:text-6xl font-bold text-charcoal mb-2 g-reveal">WEEKLY <span className="text-blue-sky">CLASSES</span></h2>
            <WavyUnderline className="mx-auto mb-4" color="#5BC4F1" width={160} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {[
              { name: "Mini Makers", ages: "Walking-3", price: "₹26,499", sessions: "12 classes · 45 min", desc: "Art-based sensory class for toddlers. The best messy playdate!", color: "bg-salmon", img: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=500&h=350&fit=crop" },
              { name: "Little Makers", ages: "3-5", price: "₹29,999", sessions: "12 classes · 1 hour", desc: "Process art lessons and thoughtfully-designed projects for little ones.", color: "bg-blue-sky", img: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=500&h=350&fit=crop" },
              { name: "Studio Makers", ages: "6-8", price: "₹29,999", sessions: "12 classes · 1 hour", desc: "Inspired process art lessons and projects for growing artists.", color: "bg-lavender", img: "https://images.unsplash.com/photo-1560421683-6856ea585c78?w=500&h=350&fit=crop" },
            ].map((cls, i) => (
              <div key={i} className="g-card" style={{ perspective: "600px" }}>
                <div className="group bg-white rounded-[1.5rem] overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 border border-charcoal/[0.04]">
                  <div className="relative h-52 overflow-hidden">
                    <Image src={cls.img} alt={cls.name} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute bottom-3 left-3">
                      <span className={`${cls.color} text-white px-3.5 py-1.5 rounded-full text-xs font-bold shadow-lg`}>Ages {cls.ages}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-[var(--font-fredoka)] text-xl font-bold text-charcoal mb-0.5">{cls.name}</h3>
                    <p className="font-[var(--font-caveat)] text-lg text-charcoal/45 mb-2">{cls.sessions}</p>
                    <p className="text-charcoal/55 text-sm leading-relaxed mb-5">{cls.desc}</p>
                    <div className="flex items-center justify-between">
                      <span className="font-[var(--font-fredoka)] text-2xl font-bold text-charcoal">{cls.price}</span>
                      <Link href="/enroll" className={`${cls.color} text-white font-[var(--font-fredoka)] font-bold px-6 py-2.5 rounded-full text-sm hover:brightness-110 hover:shadow-lg transition-all flex items-center gap-1`}>
                        Enroll <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WAVE → WARM-WHITE ─── */}
      <WaveDivider fill="#FFF9F0" />

      {/* ═══════════════════════════════════════
          SECTION 6 — TESTIMONIALS
         ═══════════════════════════════════════ */}
      <section className="py-28 md:py-36 bg-warm-white w-full">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="font-[var(--font-fredoka)] text-4xl md:text-6xl font-bold text-charcoal g-reveal">TESTIMONIALS</h2>
            <WavyUnderline className="mx-auto mt-2 mb-2" color="#F5B731" width={200} />
            <p className="font-[var(--font-caveat)] text-xl text-charcoal/45 g-reveal">What families are saying</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {testimonials.map((t, i) => (
              <div key={i} className="g-testi">
                <DoodleFrame className={`bg-white rounded-2xl p-6 shadow-md hover:shadow-2xl transition-all duration-500 border-b-4 ${t.accent}`} stroke="#2D2D2D" strokeWidth={3}>
                  <div className="text-center">
                    <Quote className="w-8 h-8 text-golden mx-auto mb-3" />
                    <p className="text-charcoal/60 text-sm leading-relaxed mb-5 italic">&quot;{t.text}&quot;</p>
                    <div className="flex justify-center gap-0.5 mb-2.5">
                      {[...Array(t.rating)].map((_, j) => <Star key={j} className="w-4 h-4 text-golden fill-golden" />)}
                    </div>
                    <p className="font-[var(--font-fredoka)] font-bold text-charcoal">{t.name}</p>
                  </div>
                </DoodleFrame>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WAVE → LIME ─── */}
      <WaveDivider fill="#D4E157" />

      {/* ═══════════════════════════════════════
          SECTION 7 — STUDIO SPACE (Lime)
         ═══════════════════════════════════════ */}
      <section id="studio" className="relative py-28 md:py-36 overflow-hidden" style={{ background: "#D4E157" }}>
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="font-[var(--font-fredoka)] text-4xl md:text-6xl lg:text-7xl font-bold text-charcoal g-reveal">
              CHECK OUT OUR <span className="text-stroke">STUDIO</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-6 mb-16">
            {studioImgs.map((src, i) => (
              <div key={i} className="g-studio">
                <div className="bg-white rounded-xl p-2.5 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                  <GalleryFrame>
                    <div className="relative h-36 md:h-48 rounded-lg overflow-hidden">
                      <Image src={src} alt={`Studio ${i + 1}`} fill className="object-cover" />
                    </div>
                  </GalleryFrame>
                </div>
              </div>
            ))}
          </div>

          <div className="g-card max-w-4xl mx-auto" style={{ perspective: "800px" }}>
            <div className="bg-white rounded-3xl p-5 md:p-8 shadow-2xl">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="relative h-56 md:h-72 rounded-2xl overflow-hidden">
                  <Image src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&h=400&fit=crop" alt="Studio" fill className="object-cover" />
                </div>
                <div>
                  <h3 className="font-[var(--font-fredoka)] text-2xl md:text-3xl font-bold text-charcoal mb-1">THE MESSY ART HOUSE</h3>
                  <p className="font-[var(--font-caveat)] text-xl text-pink mb-4">Creative Studio & Academy</p>
                  <p className="text-charcoal/55 leading-relaxed mb-5 text-sm">Our Bangalore studio is a vibrant, welcoming space designed for maximum creativity and minimum worry about the mess. We handle the clean-up!</p>
                  <Link href="/about" className="bg-charcoal text-golden font-[var(--font-fredoka)] font-bold px-8 py-3 rounded-full hover:shadow-lg hover:-translate-y-0.5 transition-all inline-flex items-center gap-2 text-sm">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SCALLOP DRIP → DARK ─── */}
      <PaintDripDivider fill="#D4E157" bg="#2D2D2D" />

      {/* ═══════════════════════════════════════
          SECTION 8 — WHY CHOOSE US (Dark)
         ═══════════════════════════════════════ */}
      <section className="relative py-28 md:py-36 bg-charcoal text-white overflow-hidden w-full">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-10 w-72 h-72 bg-golden/5 rounded-full blur-[100px]" />
          <div className="absolute bottom-10 right-10 w-72 h-72 bg-pink/5 rounded-full blur-[100px]" />
        </div>
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-14">
            <h2 className="font-[var(--font-fredoka)] text-4xl md:text-6xl font-bold mb-2 g-reveal">WHY FAMILIES <span className="text-golden">LOVE</span> US</h2>
            <WavyUnderline className="mx-auto" color="#F5B731" width={160} />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: <Palette className="w-6 h-6" />, title: "Process Over Product", desc: "We celebrate the creative journey. Every splatter tells a story.", color: "bg-pink" },
              { icon: <Heart className="w-6 h-6" />, title: "All Ages Welcome", desc: "Toddlers to tweens to adults — creativity for everyone.", color: "bg-blue-sky" },
              { icon: <Sparkles className="w-6 h-6" />, title: "Thoughtfully Designed", desc: "Every project inspires wonder and builds confidence.", color: "bg-golden" },
              { icon: <Users className="w-6 h-6" />, title: "Community Driven", desc: "Families connect and friendships bloom over art.", color: "bg-lavender" },
              { icon: <Star className="w-6 h-6" />, title: "Expert Instructors", desc: "Passion, patience, and artistry in every session.", color: "bg-coral" },
              { icon: <Calendar className="w-6 h-6" />, title: "Flexible Options", desc: "Classes, camps, open studio — find your fit.", color: "bg-mint" },
            ].map((item, i) => (
              <div key={i} className="g-why bg-white/[0.04] backdrop-blur-sm rounded-2xl p-6 border border-white/[0.08] hover:border-white/20 hover:-translate-y-1 transition-all duration-300">
                <div className={`${item.color} w-11 h-11 rounded-xl flex items-center justify-center text-white mb-4`}>{item.icon}</div>
                <h3 className="font-[var(--font-fredoka)] text-base font-bold mb-1.5">{item.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          SECTION 9 — CTA with rotating badge
         ═══════════════════════════════════════ */}
      <section className="relative py-24 md:py-32 bg-blue-sky overflow-hidden w-full">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="max-w-xl">
              <h2 className="font-[var(--font-fredoka)] text-4xl md:text-5xl font-bold text-white mb-4 g-reveal">JOIN THE PROCESS</h2>
              <p className="text-white/75 text-lg mb-6 g-reveal">Don&apos;t miss out on a season of creativity, friendship, and messy art adventures. Spots fill up fast!</p>
              <div className="flex flex-wrap gap-4 g-reveal">
                <Link href="/enroll" className="bg-charcoal text-golden font-[var(--font-fredoka)] font-bold px-10 py-4 rounded-full text-lg hover:shadow-xl hover:-translate-y-1 transition-all flex items-center gap-2">
                  Enroll Now <ArrowRight className="w-5 h-5" />
                </Link>
                <Link href="/contact" className="bg-white/20 text-white font-[var(--font-fredoka)] font-semibold px-8 py-4 rounded-full text-lg hover:bg-white/30 transition-all">
                  Contact Us
                </Link>
              </div>
            </div>

            {/* Rotating badge */}
            <div className="relative w-44 h-44 md:w-56 md:h-56 shrink-0">
              <div className="g-rotate-badge absolute inset-0">
                <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-xl">
                  <defs><path id="cp" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
                  <circle cx="100" cy="100" r="92" fill="#2D2D2D" />
                  <text className="font-[var(--font-fredoka)]" fill="#F5B731" fontSize="14.5" fontWeight="bold" letterSpacing="5.5">
                    <textPath href="#cp">ENJOY THE PROCESS · ENJOY THE PROCESS · </textPath>
                  </text>
                </svg>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <Play className="w-9 h-9 text-golden mx-auto mb-0.5" />
                  <span className="font-[var(--font-fredoka)] text-golden text-xs font-bold tracking-wider">CREATE</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── WAVE → WARM-WHITE ─── */}
      <WaveDivider fill="#FFF9F0" />

      {/* ═══════════════════════════════════════
          SECTION 10 — CONTACT / FOOTER
         ═══════════════════════════════════════ */}
      <section id="contact" className="py-24 md:py-32 bg-warm-white w-full">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-10">
            <div>
              <Image src="/logo.png" alt="The Messy Art House" width={140} height={70} className="mb-5" />
              <h3 className="font-[var(--font-fredoka)] text-lg font-bold text-charcoal mb-3">ADDRESS</h3>
              <a href="https://maps.google.com/?q=Indiranagar+Bangalore" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-charcoal/60 hover:text-charcoal transition-colors text-sm">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>The Messy Art House Studio<br />123, 12th Main Road, Indiranagar<br />Bangalore, Karnataka 560038</span>
              </a>
            </div>
            <div>
              <h3 className="font-[var(--font-fredoka)] text-lg font-bold text-charcoal mb-3">PAGES</h3>
              <div className="space-y-2">
                {[{ l: "Home", h: "/" }, { l: "About Us", h: "/about" }, { l: "Summer Camps", h: "/camps" }, { l: "Events & Parties", h: "/events" }, { l: "Enroll Now", h: "/enroll" }, { l: "Contact", h: "/contact" }, { l: "Gallery", h: "/gallery" }].map((link, i) => (
                  <Link key={i} href={link.h} className="block text-charcoal/50 hover:text-golden transition-colors font-medium text-sm">{link.l}</Link>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-[var(--font-fredoka)] text-lg font-bold text-charcoal mb-3">CONTACT</h3>
              <div className="space-y-2.5 text-sm">
                <a href="tel:+919999999999" className="flex items-center gap-3 text-charcoal/60 hover:text-charcoal transition-colors"><Phone className="w-4 h-4 shrink-0" /> +91 99999 99999</a>
                <a href="mailto:info@messyarthouse.com" className="flex items-center gap-3 text-charcoal/60 hover:text-charcoal transition-colors"><Mail className="w-4 h-4 shrink-0" /> info@messyarthouse.com</a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-charcoal/60 hover:text-charcoal transition-colors"><Instagram className="w-4 h-4 shrink-0" /> @themessyarthouse</a>
              </div>
              <div className="mt-5">
                <Link href="/contact" className="bg-golden text-charcoal font-[var(--font-fredoka)] font-bold px-7 py-2.5 rounded-full hover:shadow-lg hover:-translate-y-0.5 transition-all inline-flex items-center gap-2 text-sm">
                  Get In Touch <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="bg-charcoal text-white/35 py-5">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Image src="/logo.png" alt="The Messy Art House" width={24} height={24} className="rounded" />
              <span className="text-xs">© 2026 The Messy Art House. All rights reserved.</span>
            </div>
            <div className="flex items-center gap-5 text-xs">
              <a href="#" className="hover:text-golden transition-colors">Privacy</a>
              <a href="#" className="hover:text-golden transition-colors">Terms</a>
              <a href="#" className="hover:text-golden transition-colors">FAQs</a>
              <Link href="/enroll" className="hover:text-golden transition-colors">Enroll</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
