"use client";

import React, { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    name: "Hj. Siti Aminah",
    city: "Jakarta",
    text: "Alhamdulillah pengalaman umrah bersama AL FAJR sangat berkesan. Hotelnya benar-benar dekat dengan masjid, sangat memudahkan saya yang membawa orang tua.",
  },
  {
    name: "Bpk. Ahmad Fauzi",
    city: "Bandung",
    text: "Pelayanan sangat profesional. Pembimbingnya sabar dan menjelaskan tata cara ibadah sesuai sunnah dengan sangat detil. Terima kasih AL FAJR UMROH.",
  },
  {
    name: "Ibu Ratna Sari",
    city: "Surabaya",
    text: "Makanannya enak-enak, menu Indonesia semua jadi tidak bingung. Kamar hotelnya mewah dan pelayanannya premium sekali. Sangat worth it!",
  },
  {
    name: "Ust. Yusuf Mansur",
    city: "Tangerang",
    text: "Travel yang amanah. Jadwal keberangkatan tepat waktu dan tidak ada biaya tambahan di luar kesepakatan. Sangat direkomendasikan.",
  },
];

export default function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <section id="testimoni" className="py-24 bg-white overflow-hidden scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold font-bold tracking-widest uppercase text-sm"
          >
            Testimoni Bapak/Ibu
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mt-4"
          >
            Apa Kata Jamaah Kami?
          </motion.h2>
          <div className="w-24 h-1 bg-gold mx-auto mt-6 rounded-full" />
        </div>

        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {testimonials.map((t, index) => (
                <div key={index} className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333%] min-w-0 px-4">
                  <div className="bg-beige/40 p-10 rounded-[32px] h-full flex flex-col items-center text-center border border-gold/5 shadow-sm hover:shadow-xl transition-all duration-500">
                    <div className="mb-6 w-12 h-12 bg-gold rounded-full flex items-center justify-center text-white shadow-lg shadow-gold/20">
                      <Quote className="w-6 h-6" />
                    </div>
                    <div className="flex gap-1 mb-6">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="w-4 h-4 fill-gold text-gold" />
                      ))}
                    </div>
                    <p className="text-gray-700 italic leading-relaxed mb-8 flex-grow">
                      "{t.text}"
                    </p>
                    <div>
                      <h4 className="font-bold text-gray-900 text-lg">{t.name}</h4>
                      <p className="text-gold text-sm font-medium">{t.city}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            className="absolute top-1/2 -left-4 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center text-gray-900 hover:text-gold transition-colors z-10"
            onClick={scrollPrev}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            className="absolute top-1/2 -right-4 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center text-gray-900 hover:text-gold transition-colors z-10"
            onClick={scrollNext}
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
}
