"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "Apa saja persyaratan pendaftaran Umrah?",
    answer: "Persyaratan utama meliputi Paspor dengan masa berlaku minimal 7 bulan, Buku Kuning Vaksin Meningitis, Fotokopi KTP/KK, dan pas foto 4x6 latar belakang putih sebanyak 4 lembar.",
  },
  {
    question: "Bagaimana sistem pembayaran di AL FAJR UMROH?",
    answer: "Kami menggunakan sistem DP (Down Payment) yang ringan untuk mengamankan seat. Pelunasan dapat dilakukan maksimal 45 hari sebelum keberangkatan. Kami juga menerima pembayaran via cicilan syariah.",
  },
  {
    question: "Apakah hotel yang digunakan benar-benar dekat dengan Masjid?",
    answer: "Ya, untuk Paket VIP kami menjamin hotel berada di halaman atau ring 1 Masjidil Haram dan Nabawi. Untuk Paket Reguler, jarak hotel maksimal 300-500 meter (jalan kaki).",
  },
  {
    question: "Apakah ada pembimbing selama perjalanan ibadah?",
    answer: "Setiap group keberangkatan akan didampingi oleh 1 orang Tour Leader berpengalaman dari Indonesia dan 1 orang Muthawif (pembimbing ibadah) yang mukim di Arab Saudi.",
  },
  {
    question: "Bagaimana jika visa tidak disetujui?",
    answer: "Tim handling kami memiliki track record pengurusan visa yang sangat baik. Namun, jika terjadi penolakan oleh otoritas Arab Saudi, kami akan memberikan opsi reschedule atau refund sesuai kebijakan yang berlaku.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Text Side */}
          <div className="lg:w-1/3">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-gold font-bold tracking-widest uppercase text-sm"
            >
              Pertanyaan Umum
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mt-4 mb-6 leading-tight"
            >
              Segala Hal yang <span className="text-gold">Perlu Anda Ketahui</span>
            </motion.h2>
            <p className="text-gray-500 leading-relaxed">
              Kami menyajikan jawaban transparan untuk membantu Anda merencanakan perjalanan suci dengan tenang dan yakin.
            </p>
            <div className="mt-8 p-6 bg-beige rounded-[24px] border border-gold/10">
              <p className="text-sm text-gray-700 font-medium">Bunya pertanyaan lain?</p>
              <a href="#kontak" className="text-gold font-bold hover:underline mt-1 inline-block">
                Tanyakan lewat WhatsApp →
              </a>
            </div>
          </div>

          {/* Accordion Side */}
          <div className="lg:w-2/3 space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-gray-100 rounded-[24px] overflow-hidden transition-all duration-300 hover:shadow-lg"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left bg-white hover:bg-beige/20 transition-colors"
                >
                  <span className="font-bold text-gray-900 md:text-lg pr-4">{faq.question}</span>
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                    {openIndex === index ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-50 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
