"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowLeft, X, ChevronLeft, ChevronRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const galleryItems = [
  { src: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&h=600&fit=crop", alt: "Kids painting", category: "Classes" },
  { src: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=800&h=600&fit=crop", alt: "Art supplies", category: "Studio" },
  { src: "https://images.unsplash.com/photo-1560421683-6856ea585c78?w=800&h=600&fit=crop", alt: "Creative workshop", category: "Camps" },
  { src: "https://images.unsplash.com/photo-1607457561901-e6ec3a6d16cf?w=800&h=600&fit=crop", alt: "Craft making", category: "Classes" },
  { src: "https://images.unsplash.com/photo-1551966775-a4ddc8df052b?w=800&h=600&fit=crop", alt: "Party fun", category: "Events" },
  { src: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&h=600&fit=crop", alt: "Happy kids", category: "Camps" },
  { src: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&h=500&fit=crop", alt: "Painting session", category: "Open Studio" },
  { src: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=800&h=500&fit=crop", alt: "Art class", category: "Classes" },
  { src: "https://images.unsplash.com/photo-1560421683-6856ea585c78?w=800&h=500&fit=crop", alt: "Kids creating", category: "Camps" },
  { src: "https://images.unsplash.com/photo-1607457561901-e6ec3a6d16cf?w=800&h=500&fit=crop", alt: "Craft time", category: "Events" },
  { src: "https://images.unsplash.com/photo-1551966775-a4ddc8df052b?w=800&h=500&fit=crop", alt: "Birthday party", category: "Events" },
  { src: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&h=500&fit=crop", alt: "Studio space", category: "Studio" },
];

const categories = ["All", "Classes", "Camps", "Events", "Studio", "Open Studio"];

export default function GalleryPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = filter === "All" ? galleryItems : galleryItems.filter((item) => item.category === filter);

  useGSAP(() => {
    gsap.utils.toArray<HTMLElement>(".gallery-item").forEach((item, i) => {
      gsap.fromTo(item,
        { opacity: 0, scale: 0.8, rotateZ: i % 2 === 0 ? -3 : 3 },
        {
          opacity: 1, scale: 1, rotateZ: 0,
          duration: 0.6, delay: i * 0.05, ease: "power3.out",
          scrollTrigger: { trigger: item, start: "top 90%", toggleActions: "play none none reverse" },
        }
      );
    });
  }, { scope: pageRef, dependencies: [filter] });

  const openLightbox = (index: number) => setLightbox(index);
  const closeLightbox = () => setLightbox(null);
  const nextImage = () => {
    if (lightbox !== null) setLightbox((lightbox + 1) % filtered.length);
  };
  const prevImage = () => {
    if (lightbox !== null) setLightbox((lightbox - 1 + filtered.length) % filtered.length);
  };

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
            <Link href="/enroll" className="bg-golden hover:bg-golden-dark text-charcoal font-semibold px-6 py-2.5 rounded-full text-sm transition-all duration-300 hover:shadow-lg">
              Enroll Now
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-28 pb-16 overflow-hidden" style={{ background: "#D4E157" }}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "linear-gradient(#2D2D2D 1px, transparent 1px), linear-gradient(90deg, #2D2D2D 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-[var(--font-caveat)] text-2xl text-charcoal/60 block mb-2">
            See what we create
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="font-[var(--font-fredoka)] text-5xl md:text-7xl font-bold text-charcoal mb-4">
            Our <span className="text-stroke">Gallery</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-charcoal/70 text-lg max-w-xl mx-auto">
            A peek into the colorful, messy, magical world of The Messy Art House.
          </motion.p>
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="sticky top-16 md:top-20 z-40 bg-warm-white/95 backdrop-blur-xl border-b border-charcoal/5 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`font-[var(--font-fredoka)] font-semibold px-5 py-2 rounded-full text-sm transition-all duration-300 ${
                  filter === cat
                    ? "bg-charcoal text-golden shadow-md"
                    : "bg-charcoal/5 text-charcoal/60 hover:bg-charcoal/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Gallery Grid */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {filtered.map((item, i) => (
              <div
                key={`${filter}-${i}`}
                className="gallery-item break-inside-avoid cursor-pointer group"
                onClick={() => openLightbox(i)}
              >
                <div className="relative overflow-hidden rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={800}
                    height={i % 3 === 0 ? 600 : 500}
                    className="w-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/20 transition-all duration-300 flex items-end">
                    <div className="p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                      <span className="bg-white/90 backdrop-blur-sm text-charcoal font-[var(--font-fredoka)] font-semibold px-3 py-1 rounded-full text-xs">
                        {item.category}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-charcoal/95 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <button onClick={closeLightbox} className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors z-10">
              <X className="w-8 h-8" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); prevImage(); }} className="absolute left-4 md:left-8 text-white/60 hover:text-white transition-colors z-10">
              <ChevronLeft className="w-10 h-10" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); nextImage(); }} className="absolute right-4 md:right-8 text-white/60 hover:text-white transition-colors z-10">
              <ChevronRight className="w-10 h-10" />
            </button>

            <motion.div
              key={lightbox}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative max-w-5xl max-h-[85vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={filtered[lightbox].src}
                alt={filtered[lightbox].alt}
                width={1200}
                height={800}
                className="w-full h-auto max-h-[85vh] object-contain rounded-xl"
              />
              <div className="absolute bottom-4 left-4">
                <span className="bg-white/90 backdrop-blur-sm text-charcoal font-[var(--font-fredoka)] font-semibold px-4 py-2 rounded-full text-sm">
                  {filtered[lightbox].category} · {lightbox + 1}/{filtered.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA */}
      <section className="py-16 bg-golden text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-[var(--font-fredoka)] text-3xl md:text-4xl font-bold text-charcoal mb-4">
            Want to Be Part of the Gallery?
          </h2>
          <p className="text-charcoal/70 mb-6">Join a class, camp, or open studio session and create your own masterpiece!</p>
          <Link href="/enroll" className="inline-flex items-center gap-2 bg-charcoal text-golden font-[var(--font-fredoka)] font-bold px-10 py-4 rounded-full text-lg transition-all hover:shadow-xl hover:-translate-y-1">
            Enroll Now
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
