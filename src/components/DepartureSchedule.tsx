"use client";

import { motion } from "framer-motion";
import { Calendar, Plane, CreditCard, ChevronRight } from "lucide-react";

const schedules = [
  { date: "15 Agustus 2026", pkg: "Umrah Reguler", price: "Rp 28.5jt", seats: "Tersisa 12", airline: "Saudia Airlines" },
  { date: "22 September 2026", pkg: "Umrah VIP", price: "Rp 35.5jt", seats: "Tersisa 8", airline: "Emirates" },
  { date: "10 Oktober 2026", pkg: "Umrah Reguler", price: "Rp 28.5jt", seats: "Full", airline: "Lion Premium" },
  { date: "05 November 2026", pkg: "Umrah VIP", price: "Rp 35.5jt", seats: "Tersisa 15", airline: "Garuda Indonesia" },
];

export default function DepartureSchedule() {
  return (
    <section className="py-24 bg-beige/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold font-bold tracking-widest uppercase text-sm"
          >
            Jadwal Keberangkatan
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mt-4"
          >
            Pilih Tanggal Keberangkatan
          </motion.h2>
          <div className="w-24 h-1 bg-gold mx-auto mt-6 rounded-full" />
        </div>

        <div className="bg-white rounded-[32px] shadow-xl border border-gray-100 overflow-hidden">
          <div className="hidden md:grid grid-cols-5 bg-gold text-white p-6 font-bold uppercase text-xs tracking-widest">
            <div>Tanggal</div>
            <div>Paket</div>
            <div>Maskapai</div>
            <div>Harga mulai dari</div>
            <div>Status</div>
          </div>

          <div className="divide-y divide-gray-100">
            {schedules.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ backgroundColor: "rgba(248, 246, 242, 0.5)" }}
                className="grid grid-cols-1 md:grid-cols-5 p-6 md:items-center gap-4 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-gold md:hidden" />
                  <span className="font-bold text-gray-900">{item.date}</span>
                </div>
                <div className="text-gray-600 font-medium">{item.pkg}</div>
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <Plane className="w-4 h-4 text-gold/60" /> {item.airline}
                </div>
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-gold/60 md:hidden" />
                  <span className="text-gold font-bold text-lg">{item.price}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className={`px-4 py-1.5 rounded-full text-xs font-bold ${
                    item.seats === "Full" ? "bg-gray-100 text-gray-400" : "bg-gold/10 text-gold"
                  }`}>
                    {item.seats}
                  </span>
                  <ChevronRight className="w-5 h-5 text-gray-300 md:hidden" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-500 text-sm mb-6 italic">*Jadwal dapat berubah sewaktu-waktu sesuai ketersediaan seat maskapai.</p>
          <button className="text-gold font-bold border-b-2 border-gold pb-1 hover:text-gold/80 transition-all">
            Lihat Semua Jadwal
          </button>
        </div>
      </div>
    </section>
  );
}
