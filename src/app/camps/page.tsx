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
  Users,
  Calendar,
  Clock,
  Crown,
  Music,
  Gem,
  Wand2,
  PartyPopper,
  Scissors,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";
import { GalleryFrame } from "@/components/HandDrawnFrames";

gsap.registerPlugin(ScrollTrigger);

const camps = [
  {
    name: "Ponies & Unicornies Camp",
    price: "₹41,999",
    originalPrice: "₹47,999",
    ages: "4-8",
    time: "10am-2pm",
    dates: "June 15-18 or July 20-23",
    description:
      "All things whimsical and wild! Campers will bring their fantasy animals to life by making hobby horses, unicorn horse heads, playful ponytails, and spin-art masterpieces. Expect movement, color, and lots of galloping imagination.",
    highlights: ["Hobby horse making", "Unicorn head crafting", "Spin-art masterpieces", "Playful ponytail designs"],
    color: "bg-pink",
    textColor: "text-pink",
    icon: <Crown className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&h=500&fit=crop",
  },
  {
    name: "Puppet Playhouse Camp",
    price: "₹41,999",
    originalPrice: "₹47,999",
    ages: "4-8",
    time: "10am-2pm",
    dates: "June 22-25 or July 27-30",
    description:
      "Lights, curtain, create! Campers will design puppets, props, and playful characters while exploring storytelling and performance through art. A hands-on camp full of imagination, collaboration, and bringing stories to life.",
    highlights: ["Puppet design & creation", "Prop building", "Storytelling through art", "Mini performances"],
    color: "bg-blue-sky",
    textColor: "text-blue-sky",
    icon: <Music className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=800&h=500&fit=crop",
  },
  {
    name: "Trinket Treehouse Camp",
    price: "₹41,999",
    originalPrice: "₹47,999",
    ages: "4-8",
    time: "10am-2pm",
    dates: "June 29-July 2",
    description:
      "A cozy, creative adventure for little collectors and builders. Campers will design treasure boxes, construct treehouse scenes, create kaleidoscopes, and draw their own treasure maps. A perfect mix of storytelling, building, and keepsake-style art.",
    highlights: ["Treasure box design", "Treehouse scene building", "Kaleidoscope creation", "Treasure map drawing"],
    color: "bg-mint",
    textColor: "text-mint",
    icon: <Gem className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1560421683-6856ea585c78?w=800&h=500&fit=crop",
  },
  {
    name: "Dolls, Witches & Wands Camp",
    price: "₹41,999",
    originalPrice: "₹47,999",
    ages: "4-8",
    time: "10am-2pm",
    dates: "July 6-9 or August 3-6",
    description:
      "A spellbinding week of imagination and messy magic. Campers will mix potions, sculpt creatures, and create enchanted accessories as they dive into fluffy slime, witch hats, double dolls, bubbling cauldrons, and colorful witches' brews. Perfect for kids who love pretend play with a little sparkle (and slime).",
    highlights: ["Potion mixing", "Creature sculpting", "Witch hat crafting", "Slime & cauldron fun"],
    color: "bg-lavender",
    textColor: "text-lavender",
    icon: <Wand2 className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1607457561901-e6ec3a6d16cf?w=800&h=500&fit=crop",
  },
  {
    name: "Wonderland Camp",
    price: "₹41,999",
    originalPrice: "₹47,999",
    ages: "4-8",
    time: "10am-2pm",
    dates: "July 13-16 or August 10-13",
    description:
      "Step into a world of curious creations inspired by a whimsical tea party. Campers will design giant playing cards, Mad Hatter hats, masks, tea sets, and cake stands — ending the week with their own magical Wonderland-style celebration.",
    highlights: ["Giant playing cards", "Mad Hatter hats", "Tea set creation", "Wonderland celebration"],
    color: "bg-coral",
    textColor: "text-coral",
    icon: <PartyPopper className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1551966775-a4ddc8df052b?w=800&h=500&fit=crop",
  },
  {
    name: "Tween Camp",
    price: "₹41,999",
    originalPrice: "₹47,999",
    ages: "9-12",
    time: "10am-2pm",
    dates: "August 17-20",
    description:
      "From fringe tees to resin and jewelry, this is a week of bold choices, big creativity, and art tweens are proud to show off. If you've ever been to a tween night, think of this as that — but blown up into a full week of creativity. Music playing, friends hanging out, and cool projects.",
    highlights: ["Fringe tee design", "Resin art", "Jewelry making", "Music & hangout vibes"],
    color: "bg-golden",
    textColor: "text-golden",
    icon: <Scissors className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&h=500&fit=crop",
  },
];

export default function CampsPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Hero parallax
    const heroImg = document.querySelector(".camps-hero-img");
    if (heroImg) {
      gsap.to(heroImg, {
        yPercent: 25,
        ease: "none",
        scrollTrigger: {
          trigger: ".camps-hero",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }

    // Camp detail cards — alternating slide-in with 3D
    const campDetails = document.querySelectorAll(".camp-detail");
    campDetails.forEach((card, i) => {
      gsap.fromTo(
        card,
        {
          opacity: 0,
          x: i % 2 === 0 ? -100 : 100,
          rotateY: i % 2 === 0 ? 10 : -10,
          scale: 0.9,
        },
        {
          opacity: 1,
          x: 0,
          rotateY: 0,
          scale: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    // Headings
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
      <section className="camps-hero relative h-[60vh] min-h-[450px] overflow-hidden pt-20">
        <div className="camps-hero-img absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=1600&h=900&fit=crop"
            alt="Summer Camps"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/50 via-charcoal/30 to-warm-white" />
        </div>
        <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="font-[var(--font-caveat)] text-3xl text-golden block mb-4"
            >
              Summer 2026
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="font-[var(--font-fredoka)] text-5xl md:text-7xl font-bold text-white mb-4"
            >
              Summer <span className="text-golden">Camps</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-white/80 text-xl max-w-2xl mx-auto"
            >
              4 hours a day, 4 consecutive days of pure creative magic.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Camp Details */}
      <section className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {camps.map((camp, i) => (
              <div
                key={i}
                className={`camp-detail grid md:grid-cols-2 gap-10 items-center ${
                  i % 2 === 1 ? "md:direction-rtl" : ""
                }`}
              >
                {/* Image */}
                <div className={`${i % 2 === 1 ? "md:order-2" : ""}`}>
                  <GalleryFrame className={`${camp.color}/10 rounded-3xl`}>
                    <div className="relative h-72 md:h-80 rounded-2xl overflow-hidden">
                      <Image
                        src={camp.image}
                        alt={camp.name}
                        fill
                        className="object-cover"
                      />
                      <div className={`absolute inset-0 ${camp.color} opacity-10`} />
                    </div>
                  </GalleryFrame>
                </div>

                {/* Content */}
                <div className={`${i % 2 === 1 ? "md:order-1" : ""}`}>
                  <div className={`${camp.color} w-12 h-12 rounded-xl flex items-center justify-center text-white mb-4`}>
                    {camp.icon}
                  </div>
                  <h2 className="font-[var(--font-fredoka)] text-3xl md:text-4xl font-bold text-charcoal mb-2">
                    {camp.name}
                  </h2>

                  <div className="flex flex-wrap gap-3 mb-4">
                    <span className="bg-charcoal/5 text-charcoal/70 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" /> Ages {camp.ages}
                    </span>
                    <span className="bg-charcoal/5 text-charcoal/70 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {camp.time}
                    </span>
                    <span className="bg-charcoal/5 text-charcoal/70 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {camp.dates}
                    </span>
                  </div>

                  <div className="flex items-baseline gap-3 mb-5">
                    <span className="font-[var(--font-fredoka)] text-3xl font-bold text-charcoal">{camp.price}</span>
                    <span className="text-charcoal/40 text-lg line-through">{camp.originalPrice}</span>
                    <span className={`${camp.color} text-white text-xs font-bold px-2 py-0.5 rounded-full`}>SAVE ₹6,000</span>
                  </div>

                  <p className="text-charcoal/60 leading-relaxed mb-5">{camp.description}</p>

                  <div className="mb-6">
                    <h4 className="font-[var(--font-fredoka)] font-semibold text-charcoal mb-2">What they&apos;ll create:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {camp.highlights.map((h, j) => (
                        <div key={j} className="flex items-center gap-2 text-sm text-charcoal/60">
                          <CheckCircle className={`w-4 h-4 ${camp.textColor} shrink-0`} />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link
                    href="/enroll"
                    className={`inline-flex items-center gap-2 ${camp.color} text-white font-[var(--font-fredoka)] font-semibold px-8 py-3.5 rounded-full transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 hover:brightness-110`}
                  >
                    Book This Camp <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Important Info */}
      <section className="py-16 bg-golden/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-charcoal/5">
            <div className="flex items-center gap-3 mb-6">
              <AlertTriangle className="w-6 h-6 text-golden" />
              <h3 className="font-[var(--font-fredoka)] text-2xl font-bold text-charcoal">Important Camp Information</h3>
            </div>
            <div className="space-y-4 text-charcoal/60 leading-relaxed">
              <p>
                <strong className="text-charcoal">Drop-off only</strong> for children 4 years old and up (no exceptions).
                All camps run from <strong className="text-charcoal">10am-2pm</strong>.
              </p>
              <p>
                Please send your child with <strong className="text-charcoal">snack, lunch, and water bottle</strong>.
                We are a <strong className="text-coral">NUT FREE</strong> studio.
              </p>
              <p>
                Camp enrollments are <strong className="text-charcoal">nontransferable</strong> and include a
                <strong className="text-charcoal"> ₹8,399 nonrefundable deposit</strong>. The rest of the payment
                can be refunded if a cancelation is made more than 30 days in advance. Cancelations made within
                30 days of start date are nonrefundable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-charcoal text-center">
        <div className="max-w-3xl mx-auto px-4">
          <span className="font-[var(--font-caveat)] text-2xl text-golden block mb-2">Ready to create?</span>
          <h2 className="font-[var(--font-fredoka)] text-4xl md:text-5xl font-bold text-white mb-6">
            Spots Fill Up Fast!
          </h2>
          <p className="text-white/50 text-lg mb-8">
            Don&apos;t miss out on a summer of creativity, friendship, and messy art adventures.
          </p>
          <Link
            href="/enroll"
            className="inline-flex items-center gap-2 bg-golden text-charcoal font-[var(--font-fredoka)] font-bold px-12 py-4 rounded-full text-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:bg-golden-dark"
          >
            Enroll Now <ArrowRight className="w-5 h-5" />
          </Link>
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
