"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Phone } from "lucide-react";

export default function StrongCTA() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/nabawi.png"
          alt="Masjid Nabawi Medina"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gold/80 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-r from-gold via-gold/90 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="max-w-2xl">
          <motion.h2
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight"
          >
            Siap Berangkat ke Tanah Suci?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/90 mb-10 leading-relaxed"
          >
            Konsultasikan rencana ibadah Anda bersama tim ahli kami secara gratis. Dapatkan penawaran harga terbaik hari ini.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <a
              href="https://wa.me/6281234567890"
              className="inline-flex items-center gap-3 bg-white text-gold px-10 py-5 rounded-full font-bold text-lg shadow-2xl hover:bg-beige transition-all hover:scale-105 active:scale-95"
            >
              <Phone className="w-6 h-6" /> Daftar Sekarang via WhatsApp
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
