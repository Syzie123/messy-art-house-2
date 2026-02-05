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
  Heart,
  Palette,
  Star,
  Sparkles,
  Users,
  MapPin,
  Phone,
  Mail,
  Instagram,
} from "lucide-react";
import { ScallopFrame, WobblyFrame } from "@/components/HandDrawnFrames";

gsap.registerPlugin(ScrollTrigger);

const team = [
  {
    name: "Priya Sharma",
    role: "Founder & Lead Artist",
    bio: "With 15+ years in art education, Priya believes every child is an artist waiting to bloom.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face",
    color: "bg-golden",
  },
  {
    name: "Ananya Reddy",
    role: "Camp Director",
    bio: "A theatre artist turned educator who brings storytelling magic to every camp session.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&crop=face",
    color: "bg-pink",
  },
  {
    name: "Rohan Mehta",
    role: "Studio Manager",
    bio: "Keeps the studio running smoothly while sneaking in his own art projects on the side.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
    color: "bg-blue-sky",
  },
  {
    name: "Meera Iyer",
    role: "Art Instructor",
    bio: "Specializes in sensory art for toddlers and believes mess is the best teacher.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
    color: "bg-lavender",
  },
];

const values = [
  {
    icon: <Heart className="w-8 h-8" />,
    title: "Process Over Product",
    desc: "We celebrate the journey of creation, not just the final piece. Every splatter, smudge, and scribble is a step in the creative process.",
    color: "text-pink",
    bg: "bg-pink/10",
  },
  {
    icon: <Sparkles className="w-8 h-8" />,
    title: "Joy Over Perfection",
    desc: "Art should be fun, freeing, and full of wonder. We create a space where mistakes become happy accidents.",
    color: "text-golden",
    bg: "bg-golden/10",
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Community First",
    desc: "We're more than a studio — we're a family. Parents, kids, and artists come together to create and connect.",
    color: "text-blue-sky",
    bg: "bg-blue-sky/10",
  },
  {
    icon: <Palette className="w-8 h-8" />,
    title: "Gloriously Messy",
    desc: "We embrace the mess! Paint on the walls, glitter on the floor, and smiles on every face. Clean-up is on us.",
    color: "text-coral",
    bg: "bg-coral/10",
  },
];

export default function AboutPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Parallax hero image
    const heroImg = document.querySelector(".about-hero-img");
    if (heroImg) {
      gsap.to(heroImg, {
        yPercent: 20,
        ease: "none",
        scrollTrigger: {
          trigger: ".about-hero",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }

    // Team cards 3D entrance
    const teamCards = document.querySelectorAll(".team-card");
    teamCards.forEach((card, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 80, rotateY: -20, scale: 0.85 },
        {
          opacity: 1,
          y: 0,
          rotateY: 0,
          scale: 1,
          duration: 0.9,
          delay: i * 0.15,
          ease: "back.out(1.2)",
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    // Values stagger
    const valueCards = document.querySelectorAll(".value-card");
    gsap.fromTo(
      valueCards,
      { opacity: 0, x: -60, rotateZ: -3 },
      {
        opacity: 1,
        x: 0,
        rotateZ: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".values-section",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );

    // Section headings
    const headings = document.querySelectorAll(".gsap-heading");
    headings.forEach((heading) => {
      gsap.fromTo(
        heading,
        { opacity: 0, y: 50, clipPath: "inset(100% 0 0 0)" },
        {
          opacity: 1,
          y: 0,
          clipPath: "inset(0% 0 0 0)",
          duration: 1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: heading,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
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
              <span className="font-[var(--font-fredoka)] font-bold text-lg text-charcoal hidden sm:block">
                The Messy Art House
              </span>
            </Link>
            <Link
              href="/enroll"
              className="bg-golden hover:bg-golden-dark text-charcoal font-semibold px-6 py-2.5 rounded-full text-sm transition-all duration-300 hover:shadow-lg"
            >
              Enroll Now
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="about-hero relative h-[70vh] min-h-[500px] overflow-hidden pt-20">
        <div className="about-hero-img absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1600&h=900&fit=crop"
            alt="Art Studio"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/40 via-charcoal/20 to-warm-white" />
        </div>
        <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="font-[var(--font-caveat)] text-3xl text-golden block mb-4"
            >
              Our Story
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="font-[var(--font-fredoka)] text-5xl md:text-7xl font-bold text-white mb-4"
            >
              About <span className="text-golden">Us</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-white/80 text-xl max-w-2xl mx-auto"
            >
              Where art meets play, and every child discovers the joy of creating.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="font-[var(--font-caveat)] text-2xl text-pink block mb-2 gsap-heading">How it started</span>
              <h2 className="font-[var(--font-fredoka)] text-4xl md:text-5xl font-bold text-charcoal mb-6 gsap-heading">
                Born From a <span className="text-pink">Messy</span> Idea
              </h2>
              <div className="space-y-4 text-charcoal/60 leading-relaxed gsap-heading">
                <p>
                  The Messy Art House started with a simple belief: that creativity shouldn&apos;t be confined
                  to neat lines and perfect outcomes. Founded in Bangalore in 2023, we set out to create
                  a space where kids could explore, experiment, and get gloriously messy.
                </p>
                <p>
                  What began as weekend art sessions for toddlers has grown into a full creative studio
                  offering camps, classes, open studio sessions, tween nights, and adult workshops. We&apos;ve
                  welcomed over 500 families through our doors, and every single one has left with paint
                  on their clothes and smiles on their faces.
                </p>
                <p>
                  Today, we&apos;re Bangalore&apos;s most vibrant art studio — a place where process matters more
                  than product, where mistakes become masterpieces, and where every child is an artist.
                </p>
              </div>
            </div>
            <div className="perspective-1000">
              <WobblyFrame className="bg-golden/10 rounded-3xl">
                <div className="relative h-80 rounded-2xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1560421683-6856ea585c78?w=600&h=500&fit=crop"
                    alt="Kids creating art"
                    fill
                    className="object-cover"
                  />
                </div>
              </WobblyFrame>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="values-section py-24 md:py-32 bg-charcoal text-white overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="font-[var(--font-caveat)] text-2xl text-golden block mb-2 gsap-heading">What we believe</span>
            <h2 className="font-[var(--font-fredoka)] text-4xl md:text-6xl font-bold mb-4 gsap-heading">
              Our <span className="text-golden">Values</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {values.map((value, i) => (
              <div key={i} className="value-card bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-all duration-300">
                <div className={`${value.color} mb-4`}>{value.icon}</div>
                <h3 className="font-[var(--font-fredoka)] text-2xl font-bold mb-3">{value.title}</h3>
                <p className="text-white/50 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="font-[var(--font-caveat)] text-2xl text-lavender block mb-2 gsap-heading">The humans behind the mess</span>
            <h2 className="font-[var(--font-fredoka)] text-4xl md:text-6xl font-bold text-charcoal gsap-heading">
              Meet Our <span className="text-lavender">Team</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 perspective-1000">
            {team.map((member, i) => (
              <div key={i} className="team-card preserve-3d">
                <ScallopFrame className="bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500">
                  <div className="text-center">
                    <div className="relative w-28 h-28 mx-auto mb-4 rounded-full overflow-hidden">
                      <Image src={member.image} alt={member.name} fill className="object-cover" />
                    </div>
                    <h3 className="font-[var(--font-fredoka)] text-xl font-bold text-charcoal">{member.name}</h3>
                    <p className={`font-[var(--font-caveat)] text-lg ${member.color === "bg-golden" ? "text-golden" : member.color === "bg-pink" ? "text-pink" : member.color === "bg-blue-sky" ? "text-blue-sky" : "text-lavender"} mb-2`}>
                      {member.role}
                    </p>
                    <p className="text-charcoal/50 text-sm leading-relaxed">{member.bio}</p>
                  </div>
                </ScallopFrame>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visit Us */}
      <section className="py-24 md:py-32 bg-golden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="font-[var(--font-caveat)] text-2xl text-charcoal/60 block mb-2">Come say hi!</span>
          <h2 className="font-[var(--font-fredoka)] text-4xl md:text-5xl font-bold text-charcoal mb-8">
            Visit Our Studio
          </h2>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white/30 backdrop-blur-sm rounded-2xl p-6">
              <MapPin className="w-8 h-8 text-charcoal mx-auto mb-3" />
              <p className="font-[var(--font-fredoka)] font-semibold text-charcoal">
                123, 12th Main Road<br />Indiranagar, Bangalore<br />Karnataka 560038
              </p>
            </div>
            <div className="bg-white/30 backdrop-blur-sm rounded-2xl p-6">
              <Phone className="w-8 h-8 text-charcoal mx-auto mb-3" />
              <p className="font-[var(--font-fredoka)] font-semibold text-charcoal">
                +91 99999 99999
              </p>
              <a href="mailto:info@messyarthouse.com" className="text-charcoal/60 text-sm hover:text-charcoal transition-colors">
                info@messyarthouse.com
              </a>
            </div>
            <div className="bg-white/30 backdrop-blur-sm rounded-2xl p-6">
              <Instagram className="w-8 h-8 text-charcoal mx-auto mb-3" />
              <p className="font-[var(--font-fredoka)] font-semibold text-charcoal">
                @themessyarthouse
              </p>
              <p className="text-charcoal/60 text-sm">Follow us for updates!</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/enroll"
              className="bg-charcoal text-golden font-[var(--font-fredoka)] font-semibold px-10 py-4 rounded-full text-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              Enroll Now <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/"
              className="bg-white/40 text-charcoal font-semibold px-8 py-4 rounded-full text-lg transition-all duration-300 hover:bg-white/60 hover:-translate-y-1 flex items-center justify-center gap-2"
            >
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
