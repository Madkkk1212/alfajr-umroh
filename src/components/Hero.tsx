"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Phone } from "lucide-react";
import { useState, useEffect } from "react";

const slides = [
  { url: "/images/hero-kaaba.png", alt: "Kaaba Masjidil Haram" },
  { url: "/images/nabawi.png", alt: "Masjid Nabawi Medina" },
  { url: "/images/hotel-luxury.png", alt: "Luxury Hotel Interior" },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const titleWords = "Wujudkan Perjalanan Suci Anda Bersama AL FAJR".split(" ");

  return (
    <section id="home" className="relative h-screen min-h-[750px] flex items-center justify-center overflow-hidden">
      {/* Dynamic Background Slideshow */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src={slides[currentSlide].url}
              alt={slides[currentSlide].alt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
        
        {/* Complex Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-white/90" />
        <div className="absolute inset-0 bg-gold/5 mix-blend-overlay" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="inline-block text-gold font-bold tracking-[0.3em] text-xs uppercase mb-8 border-b border-gold/30 pb-2"
          >
            Elite Umrah & Haji Service
          </motion.span>
          
          <h1 className="text-5xl md:text-7xl lg:text-9xl font-serif font-bold text-white mb-8 leading-[1] drop-shadow-2xl">
            {titleWords.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.1, duration: 0.8 }}
                className="inline-block mr-4 last:mr-0"
              >
                {word === "AL" || word === "FAJR" ? (
                  <span className="text-gold italic relative mr-2">
                    {word}
                    <motion.span
                      animate={{ x: ["-100%", "100%"] }}
                      transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 pointer-events-none"
                    />
                  </span>
                ) : word}
              </motion.span>
            ))}
          </h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 1 }}
            className="text-lg md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed drop-shadow-md font-light"
          >
            Travel Umroh & Haji terpercaya dengan pelayanan eksklusif, nyaman, dan sesuai sunnah untuk kesempurnaan ibadah Anda.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.2, duration: 1 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <motion.a
              href="#paket"
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(212, 175, 55, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto bg-white text-gray-900 px-10 py-5 rounded-full font-bold flex items-center justify-center gap-2 shadow-2xl transition-all"
            >
              Lihat Paket <ChevronRight className="w-5 h-5" />
            </motion.a>
            <motion.a
              href="https://wa.me/6281234567890"
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(212, 175, 55, 0.5)" }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto bg-gold text-white px-10 py-5 rounded-full font-bold flex items-center justify-center gap-2 shadow-2xl transition-all relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12" />
              <Phone className="w-5 h-5" /> Konsultasi Sekarang
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Elements for "Dynamic" Feel */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -20, 0],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 5 + i,
              repeat: Infinity,
              delay: i * 2,
            }}
            className="absolute bg-white/10 rounded-full blur-3xl"
            style={{
              width: 200 + i * 100,
              height: 200 + i * 100,
              left: `${i * 20}%`,
              top: `${20 + i * 15}%`,
            }}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-white to-transparent" />
      </motion.div>
    </section>
  );
}
