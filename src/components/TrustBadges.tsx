"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Users, Award, Star } from "lucide-react";

const badges = [
  {
    icon: <ShieldCheck className="w-8 h-8 text-gold" />,
    title: "Terdaftar Kemenag",
    desc: "Izin PPIU No. 123/2024",
  },
  {
    icon: <Users className="w-8 h-8 text-gold" />,
    title: "Ribuan Jamaah",
    desc: "Telah berangkat bersama kami",
  },
  {
    icon: <Award className="w-8 h-8 text-gold" />,
    title: "Berpengalaman",
    desc: "Lebih dari 10 tahun melayani",
  },
  {
    icon: <Star className="w-8 h-8 text-gold" />,
    title: "Pelayanan Eksklusif",
    desc: "Fasilitas bintang 5 terjamin",
  },
];

export default function TrustBadges() {
  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {badges.map((badge, index) => (
            <motion.div
              key={badge.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center group"
            >
              <div className="mb-4 p-4 rounded-2xl bg-beige group-hover:bg-gold/10 transition-colors duration-300">
                {badge.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">{badge.title}</h3>
              <p className="text-sm text-gray-500">{badge.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
