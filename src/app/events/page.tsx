"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowLeft,
  ArrowRight,
  PartyPopper,
  Users,
  Clock,
  Cake,
  Building2,
  Palette,
  Star,
  CheckCircle,
  Sparkles,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const eventTypes = [
  {
    title: "Birthday Parties",
    subtitle: "Ages 2-12",
    desc: "The messiest, most creative birthday party your child will ever have! We handle everything — setup, activities, and clean-up. You just bring the cake and the kids.",
    features: ["2-hour private studio session", "Dedicated art instructor", "Custom themed projects", "All materials included", "Setup & clean-up handled", "Up to 15 kids"],
    price: "Starting at ₹24,999",
    image: "https://images.unsplash.com/photo-1551966775-a4ddc8df052b?w=800&h=500&fit=crop",
    color: "bg-pink",
    textColor: "text-pink",
    icon: <Cake className="w-8 h-8" />,
  },
  {
    title: "Corporate Team Building",
    subtitle: "Adults",
    desc: "Break out of the boardroom and into the art studio! Our team-building workshops are designed to spark creativity, collaboration, and a whole lot of fun.",
    features: ["Customizable duration", "Guided creative activities", "All materials provided", "Catering options available", "Team of 10-50 people", "Certificate of participation"],
    price: "Starting at ₹49,999",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&h=500&fit=crop",
    color: "bg-blue-sky",
    textColor: "text-blue-sky",
    icon: <Building2 className="w-8 h-8" />,
  },
  {
    title: "Private Workshops",
    subtitle: "All Ages",
    desc: "Want a custom art experience? We create bespoke workshops for any occasion — baby showers, bridal parties, family reunions, or just a fun night out with friends.",
    features: ["Fully customizable theme", "Professional art guidance", "Premium materials", "Flexible scheduling", "Groups of 5-30", "Take home your creations"],
    price: "Starting at ₹14,999",
    image: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=800&h=500&fit=crop",
    color: "bg-lavender",
    textColor: "text-lavender",
    icon: <Palette className="w-8 h-8" />,
  },
];

const partyThemes = [
  { name: "Rainbow Splash", color: "bg-coral" },
  { name: "Under the Sea", color: "bg-blue-sky" },
  { name: "Enchanted Forest", color: "bg-mint" },
  { name: "Space Adventure", color: "bg-lavender" },
  { name: "Dinosaur Dig", color: "bg-golden" },
  { name: "Unicorn Magic", color: "bg-pink" },
  { name: "Superhero Studio", color: "bg-salmon" },
  { name: "Custom Theme", color: "bg-charcoal" },
];

export default function EventsPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const heroImg = document.querySelector(".events-hero-img");
    if (heroImg) {
      gsap.to(heroImg, {
        yPercent: 20,
        ease: "none",
        scrollTrigger: { trigger: ".events-hero", start: "top top", end: "bottom top", scrub: 1 },
      });
    }

    gsap.utils.toArray<HTMLElement>(".event-card").forEach((card, i) => {
      gsap.fromTo(card,
        { opacity: 0, x: i % 2 === 0 ? -80 : 80, rotateY: i % 2 === 0 ? 8 : -8 },
        {
          opacity: 1, x: 0, rotateY: 0,
          duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 85%", toggleActions: "play none none reverse" },
        }
      );
    });

    gsap.utils.toArray<HTMLElement>(".theme-pill").forEach((pill, i) => {
      gsap.fromTo(pill,
        { opacity: 0, scale: 0, rotateZ: -10 },
        {
          opacity: 1, scale: 1, rotateZ: 0,
          duration: 0.5, delay: i * 0.06, ease: "back.out(2)",
          scrollTrigger: { trigger: ".themes-section", start: "top 85%", toggleActions: "play none none reverse" },
        }
      );
    });

    gsap.utils.toArray<HTMLElement>(".gsap-reveal").forEach((el) => {
      gsap.fromTo(el,
        { opacity: 0, y: 50, clipPath: "inset(100% 0 0 0)" },
        {
          opacity: 1, y: 0, clipPath: "inset(0% 0 0 0)",
          duration: 1, ease: "power4.out",
          scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none reverse" },
        }
      );
    });
  }, { scope: pageRef });

  return (
    <div ref={pageRef} className="min-h-screen bg-warm-white overflow-x-hidden">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-warm-white/90 backdrop-blur-xl shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link href="/" className="flex items-center gap-3 group">
              <ArrowLeft className="w-5 h-5 text-charcoal group-hover:-translate-x-1 transition-transform" />
              <Image src="/logo.png" alt="The Messy Art House" width={40} height={40} className="rounded-lg" />
              <span className="font-[var(--font-fredoka)] font-bold text-lg text-charcoal hidden sm:block">The Messy Art House</span>
            </Link>
            <Link href="/contact" className="bg-golden hover:bg-golden-dark text-charcoal font-semibold px-6 py-2.5 rounded-full text-sm transition-all duration-300 hover:shadow-lg">
              Contact Us
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="events-hero relative h-[65vh] min-h-[480px] overflow-hidden pt-20">
        <div className="events-hero-img absolute inset-0">
          <Image src="https://images.unsplash.com/photo-1551966775-a4ddc8df052b?w=1600&h=900&fit=crop" alt="Events" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-b from-pink/40 via-pink/20 to-warm-white" />
        </div>
        <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
          <div>
            <motion.div initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", stiffness: 200 }} className="w-20 h-20 bg-pink rounded-full flex items-center justify-center mx-auto mb-6">
              <PartyPopper className="w-10 h-10 text-white" />
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="font-[var(--font-fredoka)] text-5xl md:text-7xl font-bold text-white mb-4">
              Parties & <span className="text-golden">Events</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="text-white/90 text-xl max-w-2xl mx-auto">
              Let us create a messy, magical, unforgettable experience for your group!
            </motion.p>
          </div>
        </div>
      </section>

      {/* Event Types */}
      <section className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {eventTypes.map((event, i) => (
              <div key={i} className={`event-card grid md:grid-cols-2 gap-10 items-center`}>
                <div className={`${i % 2 === 1 ? "md:order-2" : ""}`}>
                  <div className={`${event.color}/10 rounded-3xl p-3`}>
                    <div className="relative h-72 md:h-96 rounded-2xl overflow-hidden">
                      <Image src={event.image} alt={event.title} fill className="object-cover" />
                      <div className={`absolute inset-0 ${event.color} opacity-10`} />
                    </div>
                  </div>
                </div>
                <div className={`${i % 2 === 1 ? "md:order-1" : ""}`}>
                  <div className={`${event.color} w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-5`}>
                    {event.icon}
                  </div>
                  <h2 className="font-[var(--font-fredoka)] text-3xl md:text-4xl font-bold text-charcoal mb-1">{event.title}</h2>
                  <p className="font-[var(--font-caveat)] text-xl text-charcoal/50 mb-4">{event.subtitle}</p>
                  <p className="text-charcoal/60 leading-relaxed mb-6">{event.desc}</p>

                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {event.features.map((f, j) => (
                      <div key={j} className="flex items-center gap-2 text-sm text-charcoal/60">
                        <CheckCircle className={`w-4 h-4 ${event.textColor} shrink-0`} />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 flex-wrap">
                    <span className="font-[var(--font-fredoka)] text-2xl font-bold text-charcoal">{event.price}</span>
                    <Link href="/contact" className={`${event.color} text-white font-[var(--font-fredoka)] font-bold px-8 py-3 rounded-full transition-all hover:shadow-lg hover:-translate-y-0.5 hover:brightness-110 flex items-center gap-2`}>
                      Inquire Now <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Party Themes */}
      <section className="themes-section py-20 bg-pink/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-[var(--font-fredoka)] text-3xl md:text-5xl font-bold text-charcoal mb-3 gsap-reveal">
            Party <span className="text-pink">Themes</span>
          </h2>
          <p className="text-charcoal/60 mb-10 gsap-reveal">Choose a theme or create your own — we make it happen!</p>
          <div className="flex flex-wrap justify-center gap-3">
            {partyThemes.map((theme, i) => (
              <span key={i} className={`theme-pill ${theme.color} text-white font-[var(--font-fredoka)] font-bold px-6 py-3 rounded-full text-sm shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer`}>
                {theme.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 md:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-[var(--font-fredoka)] text-3xl md:text-5xl font-bold text-charcoal text-center mb-16 gsap-reveal">
            How It <span className="text-golden">Works</span>
          </h2>
          <div className="space-y-0">
            {[
              { step: "01", title: "Get in Touch", desc: "Tell us about your event — date, group size, and any special requests.", icon: <Users className="w-6 h-6" />, color: "bg-golden" },
              { step: "02", title: "We Plan Everything", desc: "Our team designs the perfect creative experience tailored to your group.", icon: <Sparkles className="w-6 h-6" />, color: "bg-pink" },
              { step: "03", title: "Show Up & Create", desc: "Arrive at the studio and let the messy magic happen. We handle the rest!", icon: <Palette className="w-6 h-6" />, color: "bg-blue-sky" },
              { step: "04", title: "Take Home Memories", desc: "Everyone leaves with their creations, big smiles, and paint-stained clothes.", icon: <Star className="w-6 h-6" />, color: "bg-coral" },
            ].map((item, i) => (
              <div key={i} className="flex gap-6 items-start event-card">
                <div className="flex flex-col items-center shrink-0">
                  <div className={`${item.color} w-14 h-14 rounded-full flex items-center justify-center text-white`}>
                    {item.icon}
                  </div>
                  {i < 3 && <div className="w-0.5 h-16 bg-charcoal/10" />}
                </div>
                <div className="pb-10">
                  <span className="font-[var(--font-caveat)] text-lg text-charcoal/40">Step {item.step}</span>
                  <h3 className="font-[var(--font-fredoka)] text-2xl font-bold text-charcoal mb-2">{item.title}</h3>
                  <p className="text-charcoal/60 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-charcoal text-center">
        <div className="max-w-3xl mx-auto px-4">
          <span className="font-[var(--font-caveat)] text-2xl text-golden block mb-2">Ready to party?</span>
          <h2 className="font-[var(--font-fredoka)] text-4xl md:text-5xl font-bold text-white mb-6">
            Let&apos;s Plan Your Event!
          </h2>
          <p className="text-white/50 text-lg mb-8">
            Contact us today and we&apos;ll create a custom experience your group will never forget.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact" className="bg-golden text-charcoal font-[var(--font-fredoka)] font-bold px-10 py-4 rounded-full text-lg transition-all hover:shadow-xl hover:-translate-y-1 hover:bg-golden-dark flex items-center gap-2">
              Contact Us <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/" className="bg-white/10 text-white font-semibold px-8 py-4 rounded-full text-lg transition-all hover:bg-white/20 flex items-center gap-2">
              <ArrowLeft className="w-5 h-5" /> Back Home
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-charcoal text-white/40 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Image src="/logo.png" alt="The Messy Art House" width={32} height={32} className="rounded" />
              <span className="text-sm">© 2026 The Messy Art House. All rights reserved.</span>
            </div>
            <div className="flex items-center gap-6 text-sm">
              <Link href="/" className="hover:text-golden transition-colors">Home</Link>
              <Link href="/about" className="hover:text-golden transition-colors">About</Link>
              <Link href="/camps" className="hover:text-golden transition-colors">Camps</Link>
              <Link href="/enroll" className="hover:text-golden transition-colors">Enroll</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
