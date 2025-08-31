import React from "react";
import Link from "next/link";
import { Button } from "../components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "../components/ui/avatar";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "../components/ui/accordion";

export const metadata = {
  title: "GreenLink – Connect. Trade. Grow Together.",
  description: "GreenLink empowers farmers and agricultural communities to connect, trade farm products, and share knowledge in a supportive, trusted marketplace.",
  openGraph: {
    title: "GreenLink – Connect. Trade. Grow Together.",
    description: "GreenLink empowers farmers and agricultural communities to connect, trade farm products, and share knowledge in a supportive, trusted marketplace.",
    url: "https://greenlink.app/",
    locale: "en_US",
    type: "website",
  },
};

const features = [
  {
    icon: (
      <svg className="w-8 h-8 text-[#0f766e]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" stroke="#facc15" strokeWidth="2.5" fill="#e0f2fe" /><path stroke="#0f766e" strokeWidth="2" d="M8 14s1.5-2.5 4-2.5 4 2.5 4 2.5M10 8h.01M14 8h.01"/></svg>
    ),
    title: "Connect Locally",
    description: "Meet and network with real farmers and trusted communities nearby.",
  },
  {
    icon: (
      <svg className="w-8 h-8 text-[#1d4ed8]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="10" rx="5" fill="#d1fae5" stroke="#10b981" strokeWidth="2.5"/><path d="M9 11.5v1a3 3 0 1 0 6 0v-1" stroke="#1d4ed8" strokeWidth="2"/></svg>
    ),
    title: "Trade Seamlessly",
    description: "Buy and sell fresh farm products on a secure, friendly marketplace.",
  },
  {
    icon: (
      <svg className="w-8 h-8 text-[#facc15]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><rect width="18" height="10" x="3" y="7" rx="5" fill="#fefce8" stroke="#facc15" strokeWidth="2.5"/><path d="M8.5 12h7M12 8v8" stroke="#f59e42" strokeWidth="2"/></svg>
    ),
    title: "Share & Grow",
    description: "Exchange farming tips and practical insights in a nurturing community.",
  },
  {
    icon: (
      <svg className="w-8 h-8 text-[#0f766e]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#dcfce7" stroke="#0f766e" strokeWidth="2.5"/><path d="M9 13l2 2 4-4" stroke="#1d4ed8" strokeWidth="2.5"/></svg>
    ),
    title: "Secure Transactions",
    description: "Trade with confidence and keep your profits growing safely.",
  },
];

const faqs = [
  {
    question: "Who can join GreenLink?",
    answer:
      "Any farmer, agri-business operator, or community member interested in agriculture can join GreenLink.",
  },
  {
    question: "Is GreenLink free to use?",
    answer:
      "Yes! Signing up and using our basic features is free. Certain premium services may have optional fees.",
  },
  {
    question: "How do I buy or sell products?",
    answer:
      "Simply create a profile, list your products, and connect with buyers or sellers through our secure chat and transaction tools.",
  },
  {
    question: "Is my information safe?",
    answer:
      "We prioritize your privacy and data security using industry best practices.",
  },
];

const testimonials = [
  {
    name: "James K.",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    text: "GreenLink helped me grow my network and find new buyers in my area. The community feels genuine.",
  },
  {
    name: "Aisha B.",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    text: "I learned modern farming tips from other members and sold my produce securely. The support is amazing!",
  },
  {
    name: "Samuel O.",
    avatar: "https://randomuser.me/api/portraits/men/44.jpg",
    text: "Connecting with other farmers has never been this easy. Transactions are smooth and trustworthy.",
  },
];

export default function HomePage() {
  return (
    <main className="flex flex-col min-h-screen bg-gradient-to-b from-white via-[#f0fdf4] to-[#e0f2fe] dark:from-gray-900 dark:via-gray-800 dark:to-[#111827] text-gray-900 dark:text-white transition-colors duration-300">
      {/* Navbar */}
      <nav className="w-full px-6 py-5 flex items-center justify-between bg-transparent">
        <Link href="/" aria-label="Go to GreenLink homepage" className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center w-10 h-10 bg-[#facc15] rounded-full shadow-md">
            <svg width="28" height="28" viewBox="0 0 20 20" fill="none"><ellipse cx="10" cy="10" rx="8" ry="8" fill="#0f766e" /><path d="M10 4.5c2.5 0 5.5.75 7.5 3.5-2 3.5-5 7.5-7.5 7.5S4.5 11.5 2.5 8c2-2.75 5-3.5 7.5-3.5Z" fill="#facc15" /></svg>
          </span>
          <span className="ml-2 text-xl font-bold tracking-tight text-[#0f766e]" style={{fontFamily: 'Work Sans, sans-serif'}}>GreenLink</span>
        </Link>
        <div className="flex gap-3">
          <Link href="/signin"><Button variant="outline" size="sm" className="px-4 py-2 border-[#0f766e] text-[#0f766e] hover:bg-[#0f766e] hover:text-white transition">Sign In</Button></Link>
          <Link href="/signup"><Button size="lg" className="px-7 py-2 bg-[#0f766e] text-white font-semibold shadow-md hover:bg-[#158263] transition">Sign Up</Button></Link>
        </div>
      </nav>
      {/* Hero */}
      <section className="relative z-10 flex flex-col-reverse md:flex-row items-center justify-between gap-8 py-14 md:py-24 px-6 md:px-16 lg:px-32 w-full max-w-[1400px] mx-auto">
        <div className="flex-1 flex flex-col gap-6 items-start">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0f766e] drop-shadow-lg" style={{fontFamily: 'DM Sans, sans-serif'}}>Connect. Trade. <span className="text-[#facc15]">Grow Together.</span></h1>
          <p className="mt-2 text-lg md:text-xl text-gray-700 dark:text-gray-200 max-w-xl" style={{fontFamily: 'Work Sans, sans-serif'}}>GreenLink empowers farmers and agricultural communities to connect, trade farm products, and share knowledge in a supportive, trusted marketplace.</p>
          <div className="mt-5 flex gap-4">
            <Link href="/signup">
              <Button
                size="lg"
                className="px-8 py-3 rounded-lg font-bold bg-gradient-to-r from-[#0f766e] via-[#1d4ed8] to-[#facc15] text-white shadow-xl hover:scale-105 hover:bg-[#158263] focus:outline-none transition-all duration-200"
                aria-label="Join GreenLink Today"
              >
                Join GreenLink Today
              </Button>
            </Link>
          </div>
          <div className="mt-6 flex flex-wrap gap-4 items-center">
            <Avatar>
              <AvatarImage src="https://randomuser.me/api/portraits/men/34.jpg" alt="GreenLink user 1" />
              <AvatarFallback>GL</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarImage src="https://randomuser.me/api/portraits/women/23.jpg" alt="GreenLink user 2" />
              <AvatarFallback>GL</AvatarFallback>
            </Avatar>
            <span className="ml-2 text-sm text-gray-600 dark:text-gray-300">Join 5,800+ happy members</span>
          </div>
        </div>
        <div className="flex-1 flex items-center justify-center w-full h-[360px] md:h-[420px] relative">
          {/* Hero illustration: nature x marketplace, visually fresh and organic */}
          <div className="absolute -top-10 -left-10 hidden md:block w-[220px] h-[220px] rounded-full bg-[#facc15]/20 blur-3xl animate-pulse-slow" aria-hidden="true" />
          <svg viewBox="0 0 420 360" className="relative z-10 w-full max-w-[360px] h-auto drop-shadow-xl animate-fade-in" role="img" aria-label="Farmers connecting and trading farm products illustration">
            <ellipse cx="210" cy="330" rx="170" ry="24" fill="#bbf7d0"/>
            <circle cx="110" cy="160" r="56" fill="#0f766e" />
            <circle cx="300" cy="130" r="56" fill="#facc15" />
            <ellipse cx="210" cy="110" rx="75" ry="40" fill="#dbeafe" />
            <rect x="150" y="200" width="120" height="50" rx="24" fill="#e0f2fe" stroke="#0f766e" strokeWidth="2" />
            <circle cx="210" cy="225" r="18" fill="#1d4ed8" />
          </svg>
        </div>
      </section>
      {/* Features */}
      <section id="features" className="w-full px-6 md:px-16 lg:px-32 py-14 md:py-20 max-w-[1400px] mx-auto">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0f766e]" style={{fontFamily: 'DM Sans, sans-serif'}}>Why GreenLink?</h2>
          <p className="mt-3 text-lg text-gray-600 dark:text-gray-300 max-w-lg">We bring together community, modern technology, and the freshest local produce to help you thrive.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feat) => (
            <div key={feat.title} className="flex flex-col items-start rounded-2xl bg-white/90 dark:bg-gray-800 shadow-sm ring-1 ring-[#e0f2fe] dark:ring-[#222] p-7 hover:shadow-lg transition-all duration-200 group">
              <span className="mb-4">{feat.icon}</span>
              <h3 className="text-xl font-semibold text-[#1d4ed8]" style={{fontFamily: 'DM Sans, sans-serif'}}>{feat.title}</h3>
              <p className="mt-2 text-gray-700 dark:text-gray-200 text-base">{feat.description}</p>
            </div>
          ))}
        </div>
      </section>
      {/* Testimonials */}
      <section id="testimonials" className="relative px-6 md:px-16 lg:px-32 py-14 md:py-20 bg-[#f0fdf4] dark:bg-[#164e3d] max-w-[1400px] mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-[#0f766e] mb-7" style={{fontFamily: 'DM Sans, sans-serif'}}>What Members Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={t.name} className="rounded-xl bg-white/95 dark:bg-gray-900 shadow-lg p-6 flex flex-col items-start gap-4 group hover:scale-[1.03] hover:shadow-xl transition-all duration-200">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={t.avatar} alt={`Photo of ${t.name}`} />
                  <AvatarFallback>{t.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <span className="font-semibold text-[#0f766e] group-hover:underline">{t.name}</span>
              </div>
              <p className="text-gray-700 dark:text-gray-200 text-base leading-normal">{t.text}</p>
            </div>
          ))}
        </div>
      </section>
      {/* FAQ */}
      <section id="faq" className="px-6 md:px-16 lg:px-32 py-14 md:py-20 max-w-[900px] mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-[#1d4ed8] mb-7" style={{fontFamily: 'DM Sans, sans-serif'}}>FAQs</h2>
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem key={faq.question} value={`faq-${i}`}>
              <AccordionTrigger className="text-lg md:text-xl font-semibold text-left text-[#0f766e] dark:text-[#facc15]">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-base text-gray-700 dark:text-gray-200 mt-1">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
      {/* Contact & CTA */}
      <section className="w-full px-6 md:px-16 lg:px-32 py-14 md:py-20 max-w-[800px] mx-auto">
        <div className="rounded-2xl bg-gradient-to-r from-[#bbf7d0] via-[#facc15]/40 to-[#e0f2fe] dark:from-[#134e3a] dark:via-[#facc15]/20 dark:to-[#1e293b] shadow-xl p-10 flex flex-col md:flex-row gap-7 items-center justify-between">
          <div className="flex-1">
            <h3 className="text-2xl md:text-3xl font-bold text-[#0f766e]" style={{fontFamily: 'DM Sans, sans-serif'}}>Ready to join the GreenLink community?</h3>
            <p className="mt-2 text-gray-700 dark:text-gray-200 mb-4">Sign up today and start connecting, trading, and learning with fellow farmers.</p>
          </div>
          <Link href="/signup" className="flex-1 flex justify-center md:justify-end">
            <Button
              size="lg"
              className="px-7 py-3 text-lg font-bold rounded-lg shadow-lg bg-[#1d4ed8] hover:bg-[#0f766e] transition-all duration-200 text-white"
              aria-label="Join GreenLink Community"
            >
              Join GreenLink Today
            </Button>
          </Link>
        </div>
      </section>
      {/* Footer */}
      <footer className="w-full px-6 py-8 mt-6 flex flex-col md:flex-row items-center justify-between border-t border-[#e0f2fe] dark:border-[#164e3d] text-gray-600 dark:text-gray-300 bg-white/40 dark:bg-gray-900/80">
        <div className="flex items-center gap-2 mb-2 md:mb-0">
          <span className="inline-flex items-center justify-center w-8 h-8 bg-[#0f766e] rounded-full">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><ellipse cx="10" cy="10" rx="8" ry="8" fill="#facc15" /><path d="M10 4.5c2.5 0 5.5.75 7.5 3.5-2 3.5-5 7.5-7.5 7.5S4.5 11.5 2.5 8c2-2.75 5-3.5 7.5-3.5Z" fill="#0f766e" /></svg>
          </span>
          <span className="ml-2 font-bold text-[#0f766e]" style={{fontFamily: 'Work Sans, sans-serif'}}>GreenLink</span>
        </div>
        <div className="flex gap-5 text-sm">
          <Link href="#features" className="hover:underline">Features</Link>
          <Link href="#testimonials" className="hover:underline">Testimonials</Link>
          <Link href="#faq" className="hover:underline">FAQ</Link>
          <Link href="mailto:team@greenlink.app" className="hover:underline">Contact</Link>
        </div>
        <span className="mt-2 md:mt-0 text-xs">&copy; {new Date().getFullYear()} GreenLink. All rights reserved.</span>
      </footer>
    </main>
  );
}
