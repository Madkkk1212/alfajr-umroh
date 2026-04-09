"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Check, Clock, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

const packages = [
  {
    title: "Umrah Reguler",
    price: "Rp 28.5jt",
    duration: "9 Hari",
    image: "/images/pilgrims.png",
    features: ["Hotel Bintang 4", "Pesawat Ekonomi", "Visa Umrah", "Handling & Muthawif"],
    popular: false,
  },
  {
    title: "Umrah VIP",
    price: "Rp 35.5jt",
    duration: "10 Hari",
    image: "/images/hotel-luxury.png",
    features: ["Hotel Bintang 5 Depan Masjid", "Business Class (Optional)", "Private Transport", "Executive Lounge"],
    popular: true,
  },
  {
    title: "Umrah Ramadhan",
    price: "Rp 42.0jt",
    duration: "12 Hari",
    image: "/images/nabawi.png",
    features: ["Awal / Akhir Ramadhan", "Hotel Dekat Masjid", "Iftar & Sahur Menu Indonesia", "Itikaf Program"],
    popular: false,
  },
  {
    title: "Haji Khusus",
    price: "USD 12.500",
    duration: "25 Hari",
    image: "/images/hero-kaaba.png",
    features: ["Tanpa Antri Bertahun-tahun", "Tenda AC Arafah Mina", "Fasilitas VIP", "Bimbingan Intensif"],
    popular: false,
  },
];

export default function Packages() {
  return (
    <section id="paket" className="py-24 bg-beige/50 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold font-bold tracking-widest uppercase text-sm"
          >
            Pilihan Paket Terbaik
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mt-4"
          >
            Sempurnakan Ibadah Anda
          </motion.h2>
          <div className="w-24 h-1 bg-gold mx-auto mt-6 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              viewport={{ once: true }}
              className={cn(
                "relative bg-white rounded-[32px] overflow-hidden shadow-xl border border-gray-100 flex flex-col h-full",
                pkg.popular && "ring-2 ring-gold shadow-gold/10"
              )}
            >
              {pkg.popular && (
                <div className="absolute top-4 right-4 z-10 bg-gold text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
                  Terpopuler
                </div>
              )}

              {/* Image Section */}
              <div className="relative h-56 w-full">
                <Image
                  src={pkg.image}
                  alt={pkg.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-60" />
              </div>

              {/* Content Section */}
              <div className="p-8 flex-grow flex flex-col">
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                  <span className="flex items-center gap-1 font-medium bg-beige px-3 py-1 rounded-full">
                    <Clock className="w-3 h-3 text-gold" /> {pkg.duration}
                  </span>
                  <span className="flex items-center gap-1 font-medium bg-beige px-3 py-1 rounded-full">
                    <Calendar className="w-3 h-3 text-gold" /> Tersedia
                  </span>
                </div>

                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2 truncate">
                  {pkg.title}
                </h3>
                <div className="text-gold font-bold text-3xl mb-6 truncate">
                  {pkg.price}
                </div>

                <ul className="space-y-4 mb-8 flex-grow">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-gray-600 leading-tight">
                      <div className="mt-0.5 w-4 h-4 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                        <Check className="w-2.5 h-2.5 text-gold" />
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button className={cn(
                  "w-full py-4 rounded-2xl font-bold transition-all duration-300 transform active:scale-95",
                  pkg.popular 
                    ? "bg-gold text-white shadow-lg shadow-gold/20 hover:bg-gold/90" 
                    : "bg-beige text-gray-900 hover:bg-gold hover:text-white"
                )}>
                  Pesan Sekarang
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
