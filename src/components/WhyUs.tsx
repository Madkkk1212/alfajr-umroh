"use client";

import { motion } from "framer-motion";
import { Building2, Utensils, CreditCard, HeartHandshake, MapPin, Clock } from "lucide-react";

const features = [
  {
    icon: <Building2 className="w-8 h-8 text-gold" />,
    title: "Hotel Dekat Masjid",
    desc: "Akomodasi pilihan dengan jarak tempuh jalan kaki ke Masjidil Haram & Nabawi.",
  },
  {
    icon: <Utensils className="w-8 h-8 text-gold" />,
    title: "Menu Nusantara",
    desc: "Sajian makanan Indonesia 3x sehari yang cocok dengan lidah jamaah.",
  },
  {
    icon: <CreditCard className="w-8 h-8 text-gold" />,
    title: "Harga Transparan",
    desc: "Tanpa biaya tersembunyi. Semua rincian biaya dijelaskan sejak awal pendaftaran.",
  },
  {
    icon: <HeartHandshake className="w-8 h-8 text-gold" />,
    title: "Pembimbing Sunnah",
    desc: "Didampingi oleh ustadz pembimbing yang berpengalaman dan sesuai sunnah.",
  },
  {
    icon: <MapPin className="w-8 h-8 text-gold" />,
    title: "Handling Profesional",
    desc: "Tim handling yang sigap membantu mulai dari bandara hingga kepulangan.",
  },
  {
    icon: <Clock className="w-8 h-8 text-gold" />,
    title: "Jadwal Terjamin",
    desc: "Kepastian tanggal keberangkatan dengan tiket pesawat yang sudah terbooking.",
  },
];

export default function WhyUs() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <span className="text-gold font-bold tracking-widest uppercase text-sm">Keunggulan Kami</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mt-4 mb-6 leading-tight">
              Kenapa Memilih <span className="text-gold">AL FAJR UMROH?</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Kami memahami bahwa Umrah adalah perjalanan spiritual seumur hidup. Oleh karena itu, kami berkomitmen memberikan pelayanan terbaik demi kenyamanan dan kekhusyukan ibadah Anda.
            </p>
            <div className="flex items-center gap-4 p-6 bg-beige rounded-2xl border border-gold/10">
              <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center flex-shrink-0">
                <HeartHandshake className="w-6 h-6 text-gold" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Komitmen Kami</h4>
                <p className="text-sm text-gray-600 italic">"Kepuasan dan kenyamanan jamaah adalah amanah utama bagi kami."</p>
              </div>
            </div>
          </motion.div>

          <div className="lg:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 bg-white border border-gray-100 rounded-[24px] shadow-sm hover:shadow-xl hover:border-gold/20 transition-all duration-300 group"
              >
                <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
