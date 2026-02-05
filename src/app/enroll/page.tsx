"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Users,
  Calendar,
  Clock,
  Sparkles,
  PartyPopper,
  Star,
} from "lucide-react";
import { WobblyFrame } from "@/components/HandDrawnFrames";

gsap.registerPlugin(ScrollTrigger);

const programs = [
  {
    category: "Summer Camps",
    items: [
      { name: "Ponies & Unicornies Camp", price: "₹41,999", ages: "4-8", dates: "June 15-18 or July 20-23", time: "10am-2pm" },
      { name: "Puppet Playhouse Camp", price: "₹41,999", ages: "4-8", dates: "June 22-25 or July 27-30", time: "10am-2pm" },
      { name: "Trinket Treehouse Camp", price: "₹41,999", ages: "4-8", dates: "June 29-July 2", time: "10am-2pm" },
      { name: "Dolls, Witches & Wands", price: "₹41,999", ages: "4-8", dates: "July 6-9 or August 3-6", time: "10am-2pm" },
      { name: "Wonderland Camp", price: "₹41,999", ages: "4-8", dates: "July 13-16 or August 10-13", time: "10am-2pm" },
      { name: "Tween Camp", price: "₹41,999", ages: "9-12", dates: "August 17-20", time: "10am-2pm" },
    ],
  },
  {
    category: "Weekly Classes",
    items: [
      { name: "Mini Makers (Winter 2026)", price: "₹26,499", ages: "Walking-3", dates: "Dec 1 - Mar 2", time: "Wed @9:30am / Thu @10am" },
      { name: "Little Makers (Winter 2026)", price: "₹29,999", ages: "3-5", dates: "Dec 1 - Mar 2", time: "Wed @3:30pm / Thu @3:30pm" },
      { name: "Studio Makers (Winter 2026)", price: "₹29,999", ages: "6-8", dates: "Dec 4 - Mar 5", time: "Wednesdays" },
    ],
  },
  {
    category: "Drop-in Experiences",
    items: [
      { name: "Open Studio Pass", price: "₹2,099", ages: "All ages", dates: "Ongoing", time: "Mon/Tue 3-5pm, Sat 1-5pm" },
      { name: "Tween Night Pass", price: "₹4,599", ages: "9-12", dates: "Every 3rd Friday", time: "6-8pm" },
    ],
  },
];

export default function EnrollPage() {
  const [step, setStep] = useState(1);
  const [selectedProgram, setSelectedProgram] = useState("");
  const [formData, setFormData] = useState({
    parentName: "",
    email: "",
    phone: "",
    childName: "",
    childAge: "",
    program: "",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const cards = document.querySelectorAll(".enroll-card");
    cards.forEach((card, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 50, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          delay: i * 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });
  }, { scope: pageRef });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div ref={pageRef} className="min-h-screen bg-warm-white">
      {/* Header */}
      <div className="bg-golden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 group">
              <ArrowLeft className="w-5 h-5 text-charcoal group-hover:-translate-x-1 transition-transform" />
              <Image src="/logo.png" alt="The Messy Art House" width={40} height={40} className="rounded-lg" />
              <span className="font-[var(--font-fredoka)] font-bold text-lg text-charcoal hidden sm:block">
                The Messy Art House
              </span>
            </Link>
            <div className="flex items-center gap-2">
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                    step >= s
                      ? "bg-charcoal text-golden"
                      : "bg-charcoal/10 text-charcoal/40"
                  }`}
                >
                  {submitted && s === 3 ? <CheckCircle className="w-4 h-4" /> : s}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Paint drip */}
      <div className="bg-golden paint-drip h-16 -mb-1" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Step 1: Choose Program */}
        {step === 1 && !submitted && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-center mb-12">
              <span className="font-[var(--font-caveat)] text-2xl text-coral block mb-2">Step 1 of 3</span>
              <h1 className="font-[var(--font-fredoka)] text-4xl md:text-5xl font-bold text-charcoal mb-4">
                Choose Your <span className="text-coral">Program</span>
              </h1>
              <p className="text-charcoal/60 text-lg max-w-xl mx-auto">
                Select the camp, class, or experience you&apos;d like to enroll in.
              </p>
            </div>

            {programs.map((category, catIdx) => (
              <div key={catIdx} className="mb-10">
                <h2 className="font-[var(--font-fredoka)] text-2xl font-bold text-charcoal mb-4 flex items-center gap-2">
                  {catIdx === 0 && <PartyPopper className="w-6 h-6 text-coral" />}
                  {catIdx === 1 && <Sparkles className="w-6 h-6 text-blue-sky" />}
                  {catIdx === 2 && <Star className="w-6 h-6 text-teal" />}
                  {category.category}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {category.items.map((item, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setSelectedProgram(item.name);
                        setFormData({ ...formData, program: item.name });
                      }}
                      className={`enroll-card text-left p-5 rounded-2xl border-2 transition-all duration-300 hover:shadow-lg ${
                        selectedProgram === item.name
                          ? "border-golden bg-golden/10 shadow-md"
                          : "border-charcoal/10 bg-white hover:border-golden/50"
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-[var(--font-fredoka)] text-lg font-bold text-charcoal pr-2">
                          {item.name}
                        </h3>
                        <span className="font-[var(--font-fredoka)] text-lg font-bold text-charcoal shrink-0">
                          {item.price}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-3 text-sm text-charcoal/60">
                        <span className="flex items-center gap-1">
                          <Users className="w-3.5 h-3.5" /> Ages {item.ages}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" /> {item.dates}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" /> {item.time}
                        </span>
                      </div>
                      {selectedProgram === item.name && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="mt-3 flex items-center gap-1 text-golden font-semibold text-sm"
                        >
                          <CheckCircle className="w-4 h-4" /> Selected
                        </motion.div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <div className="flex justify-end mt-8">
              <button
                onClick={() => selectedProgram && setStep(2)}
                disabled={!selectedProgram}
                className={`font-[var(--font-fredoka)] font-semibold px-10 py-4 rounded-full text-lg transition-all duration-300 flex items-center gap-2 ${
                  selectedProgram
                    ? "bg-charcoal text-golden hover:shadow-xl hover:-translate-y-0.5"
                    : "bg-charcoal/20 text-charcoal/40 cursor-not-allowed"
                }`}
              >
                Continue <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 2: Fill Details */}
        {step === 2 && !submitted && (
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-center mb-12">
              <span className="font-[var(--font-caveat)] text-2xl text-blue-sky block mb-2">Step 2 of 3</span>
              <h1 className="font-[var(--font-fredoka)] text-4xl md:text-5xl font-bold text-charcoal mb-4">
                Your <span className="text-blue-sky">Details</span>
              </h1>
              <p className="text-charcoal/60 text-lg">
                Enrolling in: <strong className="text-charcoal">{selectedProgram}</strong>
              </p>
            </div>

            <div className="max-w-2xl mx-auto">
              <WobblyFrame className="bg-white rounded-3xl shadow-lg">
                <form onSubmit={(e) => { e.preventDefault(); setStep(3); }} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-[var(--font-fredoka)] font-semibold text-charcoal mb-1.5 text-sm">
                        Parent / Guardian Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.parentName}
                        onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 rounded-xl border border-charcoal/10 bg-warm-white focus:outline-none focus:ring-2 focus:ring-golden focus:border-transparent transition-all text-charcoal placeholder:text-charcoal/30"
                      />
                    </div>
                    <div>
                      <label className="block font-[var(--font-fredoka)] font-semibold text-charcoal mb-1.5 text-sm">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@email.com"
                        className="w-full px-4 py-3 rounded-xl border border-charcoal/10 bg-warm-white focus:outline-none focus:ring-2 focus:ring-golden focus:border-transparent transition-all text-charcoal placeholder:text-charcoal/30"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-[var(--font-fredoka)] font-semibold text-charcoal mb-1.5 text-sm">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 99999 99999"
                        className="w-full px-4 py-3 rounded-xl border border-charcoal/10 bg-warm-white focus:outline-none focus:ring-2 focus:ring-golden focus:border-transparent transition-all text-charcoal placeholder:text-charcoal/30"
                      />
                    </div>
                    <div>
                      <label className="block font-[var(--font-fredoka)] font-semibold text-charcoal mb-1.5 text-sm">
                        Child&apos;s Age
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.childAge}
                        onChange={(e) => setFormData({ ...formData, childAge: e.target.value })}
                        placeholder="e.g. 5 years"
                        className="w-full px-4 py-3 rounded-xl border border-charcoal/10 bg-warm-white focus:outline-none focus:ring-2 focus:ring-golden focus:border-transparent transition-all text-charcoal placeholder:text-charcoal/30"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-[var(--font-fredoka)] font-semibold text-charcoal mb-1.5 text-sm">
                      Child&apos;s Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.childName}
                      onChange={(e) => setFormData({ ...formData, childName: e.target.value })}
                      placeholder="Your child's full name"
                      className="w-full px-4 py-3 rounded-xl border border-charcoal/10 bg-warm-white focus:outline-none focus:ring-2 focus:ring-golden focus:border-transparent transition-all text-charcoal placeholder:text-charcoal/30"
                    />
                  </div>

                  <div>
                    <label className="block font-[var(--font-fredoka)] font-semibold text-charcoal mb-1.5 text-sm">
                      Special Notes / Allergies
                    </label>
                    <textarea
                      rows={3}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder="Any allergies, special needs, or notes..."
                      className="w-full px-4 py-3 rounded-xl border border-charcoal/10 bg-warm-white focus:outline-none focus:ring-2 focus:ring-golden focus:border-transparent transition-all resize-none text-charcoal placeholder:text-charcoal/30"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="text-charcoal/60 hover:text-charcoal font-semibold flex items-center gap-1 transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" /> Back
                    </button>
                    <button
                      type="submit"
                      className="bg-charcoal text-golden font-[var(--font-fredoka)] font-semibold px-10 py-4 rounded-full text-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 flex items-center gap-2"
                    >
                      Review <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </form>
              </WobblyFrame>
            </div>
          </motion.div>
        )}

        {/* Step 3: Review & Submit */}
        {step === 3 && !submitted && (
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-center mb-12">
              <span className="font-[var(--font-caveat)] text-2xl text-golden block mb-2">Step 3 of 3</span>
              <h1 className="font-[var(--font-fredoka)] text-4xl md:text-5xl font-bold text-charcoal mb-4">
                Review & <span className="text-golden">Confirm</span>
              </h1>
            </div>

            <div className="max-w-2xl mx-auto space-y-6">
              <div className="bg-white rounded-2xl p-6 border border-charcoal/10 shadow-sm">
                <h3 className="font-[var(--font-fredoka)] text-lg font-bold text-charcoal mb-4">Program</h3>
                <p className="text-charcoal/80 font-semibold text-lg">{selectedProgram}</p>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-charcoal/10 shadow-sm">
                <h3 className="font-[var(--font-fredoka)] text-lg font-bold text-charcoal mb-4">Details</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-charcoal/50">Parent Name</span>
                    <p className="text-charcoal font-medium">{formData.parentName}</p>
                  </div>
                  <div>
                    <span className="text-charcoal/50">Email</span>
                    <p className="text-charcoal font-medium">{formData.email}</p>
                  </div>
                  <div>
                    <span className="text-charcoal/50">Phone</span>
                    <p className="text-charcoal font-medium">{formData.phone}</p>
                  </div>
                  <div>
                    <span className="text-charcoal/50">Child&apos;s Name</span>
                    <p className="text-charcoal font-medium">{formData.childName}</p>
                  </div>
                  <div>
                    <span className="text-charcoal/50">Child&apos;s Age</span>
                    <p className="text-charcoal font-medium">{formData.childAge}</p>
                  </div>
                  {formData.notes && (
                    <div className="col-span-2">
                      <span className="text-charcoal/50">Notes</span>
                      <p className="text-charcoal font-medium">{formData.notes}</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-golden/10 rounded-2xl p-5 border border-golden/30">
                <p className="text-sm text-charcoal/60">
                  By submitting, you agree to our enrollment policies. A ₹8,399 nonrefundable deposit is required.
                  Our team will reach out within 24 hours to confirm your enrollment and process payment.
                </p>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={() => setStep(2)}
                  className="text-charcoal/60 hover:text-charcoal font-semibold flex items-center gap-1 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" /> Edit Details
                </button>
                <button
                  onClick={handleSubmit}
                  className="bg-golden text-charcoal font-[var(--font-fredoka)] font-bold px-12 py-4 rounded-full text-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 hover:bg-golden-dark flex items-center gap-2"
                >
                  Submit Enrollment <CheckCircle className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Success */}
        {submitted && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center py-16"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-24 h-24 bg-golden rounded-full flex items-center justify-center mx-auto mb-8"
            >
              <CheckCircle className="w-12 h-12 text-charcoal" />
            </motion.div>
            <h1 className="font-[var(--font-fredoka)] text-4xl md:text-5xl font-bold text-charcoal mb-4">
              You&apos;re All Set! 🎨
            </h1>
            <p className="font-[var(--font-caveat)] text-2xl text-charcoal/60 mb-2">
              Enrollment request submitted for
            </p>
            <p className="font-[var(--font-fredoka)] text-2xl font-bold text-coral mb-8">
              {selectedProgram}
            </p>
            <p className="text-charcoal/60 text-lg max-w-md mx-auto mb-10">
              Our team will contact you at <strong>{formData.email}</strong> within 24 hours
              to confirm your spot and process payment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/"
                className="bg-charcoal text-golden font-[var(--font-fredoka)] font-semibold px-8 py-3.5 rounded-full transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" /> Back to Home
              </Link>
              <Link
                href="/enroll"
                onClick={() => {
                  setSubmitted(false);
                  setStep(1);
                  setSelectedProgram("");
                  setFormData({ parentName: "", email: "", phone: "", childName: "", childAge: "", program: "", notes: "" });
                }}
                className="bg-golden text-charcoal font-[var(--font-fredoka)] font-semibold px-8 py-3.5 rounded-full transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
              >
                Enroll Another Child
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
