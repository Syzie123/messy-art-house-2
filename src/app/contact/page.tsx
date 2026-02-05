"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Phone,
  Mail,
  Instagram,
  Clock,
  CheckCircle,
  Send,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function ContactPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);

  useGSAP(() => {
    gsap.utils.toArray<HTMLElement>(".contact-reveal").forEach((el, i) => {
      gsap.fromTo(el,
        { opacity: 0, y: 50, scale: 0.95 },
        {
          opacity: 1, y: 0, scale: 1,
          duration: 0.7, delay: i * 0.1, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none reverse" },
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
            <Link href="/enroll" className="bg-golden hover:bg-golden-dark text-charcoal font-semibold px-6 py-2.5 rounded-full text-sm transition-all duration-300 hover:shadow-lg">
              Enroll Now
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-28 pb-16 bg-golden overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle, #2D2D2D 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-[var(--font-caveat)] text-2xl text-charcoal/60 block mb-2">
            We&apos;d love to hear from you
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="font-[var(--font-fredoka)] text-5xl md:text-7xl font-bold text-charcoal mb-4">
            Get In <span className="text-stroke">Touch</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-charcoal/70 text-lg max-w-xl mx-auto">
            Questions about classes, camps, parties, or anything else? Drop us a line — we respond within 24 hours!
          </motion.p>
        </div>
        <div className="bg-golden paint-drip h-16 -mb-1 absolute bottom-0 left-0 right-0" />
      </section>

      {/* Main Content */}
      <section className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <div className="contact-reveal mb-10">
                <h2 className="font-[var(--font-fredoka)] text-3xl font-bold text-charcoal mb-6">Visit Our Studio</h2>
                <div className="space-y-5">
                  <a href="https://maps.google.com/?q=Indiranagar+Bangalore" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 p-4 bg-golden/10 rounded-2xl hover:bg-golden/20 transition-colors group">
                    <div className="bg-golden w-12 h-12 rounded-xl flex items-center justify-center text-charcoal shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-[var(--font-fredoka)] font-bold text-charcoal mb-1">Address</h3>
                      <p className="text-charcoal/60">The Messy Art House Studio<br />123, 12th Main Road, Indiranagar<br />Bangalore, Karnataka 560038</p>
                    </div>
                  </a>

                  <a href="tel:+919999999999" className="flex items-start gap-4 p-4 bg-pink/10 rounded-2xl hover:bg-pink/20 transition-colors group">
                    <div className="bg-pink w-12 h-12 rounded-xl flex items-center justify-center text-white shrink-0">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-[var(--font-fredoka)] font-bold text-charcoal mb-1">Phone</h3>
                      <p className="text-charcoal/60">+91 99999 99999</p>
                    </div>
                  </a>

                  <a href="mailto:info@messyarthouse.com" className="flex items-start gap-4 p-4 bg-blue-sky/10 rounded-2xl hover:bg-blue-sky/20 transition-colors group">
                    <div className="bg-blue-sky w-12 h-12 rounded-xl flex items-center justify-center text-white shrink-0">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-[var(--font-fredoka)] font-bold text-charcoal mb-1">Email</h3>
                      <p className="text-charcoal/60">info@messyarthouse.com</p>
                    </div>
                  </a>

                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 p-4 bg-lavender/10 rounded-2xl hover:bg-lavender/20 transition-colors group">
                    <div className="bg-lavender w-12 h-12 rounded-xl flex items-center justify-center text-white shrink-0">
                      <Instagram className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-[var(--font-fredoka)] font-bold text-charcoal mb-1">Instagram</h3>
                      <p className="text-charcoal/60">@themessyarthouse</p>
                    </div>
                  </a>
                </div>
              </div>

              <div className="contact-reveal">
                <h2 className="font-[var(--font-fredoka)] text-2xl font-bold text-charcoal mb-4">Studio Hours</h2>
                <div className="bg-charcoal/5 rounded-2xl p-6 space-y-3">
                  {[
                    { day: "Monday", hours: "Open Studio 3-5pm" },
                    { day: "Tuesday", hours: "Open Studio 3-5pm" },
                    { day: "Wednesday", hours: "Classes (see schedule)" },
                    { day: "Thursday", hours: "Classes (see schedule)" },
                    { day: "Friday", hours: "Tween Night (3rd Fri) 6-8pm" },
                    { day: "Saturday", hours: "Open Studio 1-5pm" },
                    { day: "Sunday", hours: "Closed" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between text-sm">
                      <span className="font-[var(--font-fredoka)] font-semibold text-charcoal">{item.day}</span>
                      <span className="text-charcoal/60 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {item.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-reveal">
              {!submitted ? (
                <div className="bg-white rounded-3xl p-8 md:p-10 shadow-lg border border-charcoal/5">
                  <h2 className="font-[var(--font-fredoka)] text-2xl font-bold text-charcoal mb-6">Send Us a Message</h2>
                  <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block font-[var(--font-fredoka)] font-semibold text-charcoal mb-1.5 text-sm">Name</label>
                        <input type="text" required placeholder="Your name" className="w-full px-4 py-3 rounded-xl border border-charcoal/10 bg-warm-white focus:outline-none focus:ring-2 focus:ring-golden focus:border-transparent transition-all text-charcoal placeholder:text-charcoal/30" />
                      </div>
                      <div>
                        <label className="block font-[var(--font-fredoka)] font-semibold text-charcoal mb-1.5 text-sm">Email</label>
                        <input type="email" required placeholder="you@email.com" className="w-full px-4 py-3 rounded-xl border border-charcoal/10 bg-warm-white focus:outline-none focus:ring-2 focus:ring-golden focus:border-transparent transition-all text-charcoal placeholder:text-charcoal/30" />
                      </div>
                    </div>
                    <div>
                      <label className="block font-[var(--font-fredoka)] font-semibold text-charcoal mb-1.5 text-sm">Phone</label>
                      <input type="tel" placeholder="+91 99999 99999" className="w-full px-4 py-3 rounded-xl border border-charcoal/10 bg-warm-white focus:outline-none focus:ring-2 focus:ring-golden focus:border-transparent transition-all text-charcoal placeholder:text-charcoal/30" />
                    </div>
                    <div>
                      <label className="block font-[var(--font-fredoka)] font-semibold text-charcoal mb-1.5 text-sm">Subject</label>
                      <select className="w-full px-4 py-3 rounded-xl border border-charcoal/10 bg-warm-white focus:outline-none focus:ring-2 focus:ring-golden focus:border-transparent transition-all text-charcoal/60">
                        <option>General Inquiry</option>
                        <option>Summer Camps</option>
                        <option>Weekly Classes</option>
                        <option>Open Studio</option>
                        <option>Birthday Parties</option>
                        <option>Corporate Events</option>
                        <option>Adult Workshops</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-[var(--font-fredoka)] font-semibold text-charcoal mb-1.5 text-sm">Message</label>
                      <textarea required rows={5} placeholder="Tell us what you're interested in..." className="w-full px-4 py-3 rounded-xl border border-charcoal/10 bg-warm-white focus:outline-none focus:ring-2 focus:ring-golden focus:border-transparent transition-all resize-none text-charcoal placeholder:text-charcoal/30" />
                    </div>
                    <button type="submit" className="w-full bg-charcoal text-golden font-[var(--font-fredoka)] font-bold py-4 rounded-full hover:bg-charcoal/90 transition-all duration-300 hover:shadow-lg flex items-center justify-center gap-2 text-lg">
                      Send Message <Send className="w-5 h-5" />
                    </button>
                  </form>
                </div>
              ) : (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-3xl p-12 shadow-lg border border-charcoal/5 text-center">
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: "spring" }} className="w-20 h-20 bg-golden rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-charcoal" />
                  </motion.div>
                  <h2 className="font-[var(--font-fredoka)] text-3xl font-bold text-charcoal mb-3">Message Sent!</h2>
                  <p className="text-charcoal/60 text-lg mb-6">We&apos;ll get back to you within 24 hours.</p>
                  <button onClick={() => setSubmitted(false)} className="text-golden font-[var(--font-fredoka)] font-bold hover:text-golden-dark transition-colors">
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="relative h-80 bg-charcoal/10">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-12 h-12 text-charcoal/30 mx-auto mb-3" />
            <p className="font-[var(--font-fredoka)] text-charcoal/40 text-lg">123, 12th Main Road, Indiranagar, Bangalore</p>
            <a href="https://maps.google.com/?q=Indiranagar+Bangalore" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-golden font-semibold mt-2 hover:text-golden-dark transition-colors">
              Open in Google Maps <ArrowRight className="w-4 h-4" />
            </a>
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
