"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const items = [
  { src: "/images/hero-kaaba.png", alt: "Kaaba Masjidil Haram", colSpan: "md:col-span-2", rowSpan: "md:row-span-2" },
  { src: "/images/nabawi.png", alt: "Masjid Nabawi Medina", colSpan: "md:col-span-1", rowSpan: "md:row-span-1" },
  { src: "/images/pilgrims.png", alt: "Happy Pilgrims", colSpan: "md:col-span-1", rowSpan: "md:row-span-2" },
  { src: "/images/hotel-luxury.png", alt: "Luxury Hotel Mecca", colSpan: "md:col-span-1", rowSpan: "md:row-span-1" },
];

export default function Gallery() {
  return (
    <section id="galeri" className="py-24 bg-beige/30 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold font-bold tracking-widest uppercase text-sm"
          >
            Galeri Visual
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mt-4"
          >
            Momen Suci Tak Terlupakan
          </motion.h2>
          <div className="w-24 h-1 bg-gold mx-auto mt-6 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className={`${item.colSpan} ${item.rowSpan} relative group overflow-hidden rounded-[24px] shadow-lg aspect-square md:aspect-auto h-64 md:h-full min-h-[300px]`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                <p className="text-white font-serif text-xl font-bold translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {item.alt}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
