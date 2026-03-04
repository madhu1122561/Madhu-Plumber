
import React, { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Star,
  StarHalf,
  CheckCircle2,
  Wrench,
  Droplets,
  Clock,
  ShieldCheck,
  Menu,
  X,
  ChevronRight,
  Facebook,
  Twitter,
  Instagram,
  MessageSquare,
  Send,
  Loader2,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { GoogleGenAI } from "@google/genai";

/* ================================
   CONFIG
================================ */

if (!process.env.GEMINI_API_KEY) {
  console.warn("⚠ GEMINI_API_KEY not configured");
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
});

const BUSINESS_NAME = "DMN PLUMBER SERVICES";
const PHONE = "9515556454";
const EMAIL = "m3336187@gmail.com";
const LOCATION = "Amberpet, Hyderabad";

/* ================================
   DATA
================================ */

const SERVICES = [
  {
    id: 1,
    name: "General Plumbing Repair",
    description: "Fixing leaks, taps, and pipe issues.",
    details:
      "We repair leaking taps, burst pipes, running toilets, and slow drains using high-quality replacement parts for long-lasting results.",
  },
  {
    id: 2,
    name: "Bathroom Fitting & Installation",
    description: "Expert installation of showers & toilets.",
    details:
      "Professional bathroom upgrades including sinks, toilets, bathtubs, and showers with proper sealing and drainage.",
  },
  {
    id: 3,
    name: "Leak Detection & Repair",
    description: "Locating hidden leaks efficiently.",
    details:
      "Advanced detection tools help locate leaks behind walls or under floors without unnecessary damage.",
  },
  {
    id: 4,
    name: "Emergency Plumbing",
    description: "24/7 urgent plumbing support.",
    details:
      "Immediate response for major leaks, blockages, water loss, and sewer backups.",
  },
];

const REVIEWS = [
  { name: "J. Chitti Babu", rating: 5, comment: "Excellent service!" },
  { name: "Sriraman", rating: 5, comment: "Highly recommended." },
  { name: "Naveen M", rating: 5, comment: "Quick response." },
  { name: "DSOUZA", rating: 4, comment: "Work was good." },
];

/* ================================
   APP
================================ */

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [expandedServiceId, setExpandedServiceId] = useState<number | null>(
    null
  );
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<
    { role: "user" | "model"; text: string }[]
  >([]);
  const [userInput, setUserInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  /* ================================
     CHAT FUNCTION (UPGRADED)
  ================================= */

  const handleSendMessage = async () => {
    if (!userInput.trim()) return;

    const newMessage = { role: "user" as const, text: userInput };

    setChatMessages((prev) => [...prev, newMessage]);
    setUserInput("");
    setIsTyping(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-1.5-flash",
        contents: [...chatMessages, newMessage].map((msg) => ({
          role: msg.role,
          parts: [{ text: msg.text }],
        })),
        config: {
          systemInstruction: `
You are an AI sales assistant for ${BUSINESS_NAME} in ${LOCATION}.

Goals:
- Help users with plumbing questions
- Encourage booking
- Ask for phone number & service type when booking
- Keep responses under 4 sentences
- If urgent, advise calling ${PHONE}

Services:
General Repair, Bathroom Fitting, Leak Detection, Emergency Plumbing.

Contact:
Phone: ${PHONE}
Email: ${EMAIL}
WhatsApp available on same number.

Be friendly, confident, and professional.
          `,
        },
      });

      const modelText =
        response.text ||
        `Please call us directly at ${PHONE} for faster assistance.`;

      setChatMessages((prev) => [
        ...prev,
        { role: "model", text: modelText },
      ]);
    } catch (error) {
      setChatMessages((prev) => [
        ...prev,
        {
          role: "model",
          text: `I'm having trouble connecting. Please call us at ${PHONE}.`,
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  /* ================================
     UI
  ================================= */

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">

      {/* DESKTOP FLOAT CALL BUTTON */}
      <div className="hidden md:block fixed bottom-6 left-6 z-50">
        <a
          href={`tel:${PHONE}`}
          className="bg-green-600 text-white px-6 py-4 rounded-2xl font-bold shadow-xl hover:scale-105 transition"
        >
          Call Now: {PHONE}
        </a>
      </div>

      {/* NAV */}
      <nav className="sticky top-0 bg-white border-b z-40">
        <div className="max-w-7xl mx-auto flex justify-between items-center h-16 px-6">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Wrench className="text-white w-5 h-5" />
            </div>
            <span className="font-bold">{BUSINESS_NAME}</span>
          </div>

          <div className="hidden md:flex gap-6 items-center">
            <a href="#services" className="hover:text-blue-600">
              Services
            </a>
            <a href="#reviews" className="hover:text-blue-600">
              Reviews
            </a>
            <a
              href={`tel:${PHONE}`}
              className="bg-blue-600 text-white px-5 py-2 rounded-xl font-bold"
            >
              Book Now
            </a>
          </div>

          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="py-24 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-xs font-bold mb-6">
            <Droplets size={14} />
            Best Plumber in Amberpet
          </div>

          <h1 className="text-5xl font-extrabold mb-6">
            Best Plumber in Amberpet, Hyderabad
          </h1>

          <p className="text-lg text-slate-600 mb-8">
            24/7 emergency plumbing, leak detection, drain cleaning, and
            bathroom installation services.
          </p>

          <a
            href={`tel:${PHONE}`}
            className="inline-flex items-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold shadow-xl hover:-translate-y-1 transition"
          >
            <Phone size={20} />
            Call {PHONE}
          </a>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-extrabold text-center mb-12">
            Our Services
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service) => (
              <div
                key={service.id}
                className="bg-slate-50 p-6 rounded-2xl shadow-sm"
              >
                <h3 className="font-bold mb-2">{service.name}</h3>
                <p className="text-sm text-slate-600 mb-4">
                  {service.description}
                </p>

                <button
                  onClick={() =>
                    setExpandedServiceId(
                      expandedServiceId === service.id
                        ? null
                        : service.id
                    )
                  }
                  className="text-blue-600 text-xs font-bold mb-3"
                >
                  {expandedServiceId === service.id
                    ? "Show Less"
                    : "Learn More"}
                </button>

                {expandedServiceId === service.id && (
                  <p className="text-xs text-slate-500 mb-4">
                    {service.details}
                  </p>
                )}

                <a
                  href={`tel:${PHONE}`}
                  className="block bg-slate-900 text-white text-center py-2 rounded-xl font-bold"
                >
                  Get Free Quote
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section id="reviews" className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-extrabold mb-12">
            {REVIEWS.length}+ Verified Reviews
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {REVIEWS.map((review, idx) => (
              <div key={idx} className="bg-white/10 p-6 rounded-2xl">
                <div className="flex justify-center mb-2 text-amber-400">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <p className="italic mb-2">"{review.comment}"</p>
                <p className="font-bold">{review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CHAT BUTTON */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="w-14 h-14 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-2xl"
        >
          <MessageSquare />
        </button>
      </div>
    </div>
  );
}