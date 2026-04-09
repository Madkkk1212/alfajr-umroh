"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send } from "lucide-react";

export default function Contact() {
  return (
    <section id="kontak" className="py-24 bg-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold font-bold tracking-widest uppercase text-sm">Hubungi Kami</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mt-4 mb-8">
              Konsultasikan Niat <span className="text-gold">Suci Anda</span>
            </h2>
            
            <div className="space-y-8">
              <div className="flex gap-6 group">
                <div className="w-14 h-14 bg-beige rounded-2xl flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white transition-all duration-300 shadow-sm">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg">WhatsApp / Telp</h4>
                  <p className="text-gray-500 font-medium">+62 812-3456-7890</p>
                  <p className="text-gray-400 text-sm">Tersedia Senin - Minggu (24 Jam)</p>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-14 h-14 bg-beige rounded-2xl flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white transition-all duration-300 shadow-sm">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg">Email</h4>
                  <p className="text-gray-500 font-medium">info@alfajrumroh.com</p>
                  <p className="text-gray-400 text-sm">Balasan dalam maksimal 1x24 jam</p>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-14 h-14 bg-beige rounded-2xl flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white transition-all duration-300 shadow-sm">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg">Kantor Pusat</h4>
                  <p className="text-gray-500 font-medium">Jl. Premium Luxury No. 88, Jambi City</p>
                  <p className="text-gray-400 text-sm">Indonesia</p>
                </div>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="mt-12 group overflow-hidden rounded-[32px] border border-gray-100 shadow-lg h-64 relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.666!2d106.824!3d-6.175!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f5d2db4039d7%3A0x46326e2e3f77713e!2sNational%20Monument!5e0!3m2!1sen!2sid!4v1712673600000!5m2!1sen!2sid"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-beige/30 p-10 rounded-[40px] border border-gold/5 shadow-inner"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Nama Lengkap</label>
                  <input
                    type="text"
                    placeholder="Contoh: Ahmad Fauzi"
                    className="w-full px-6 py-4 bg-white border border-gray-100 rounded-2xl focus:ring-2 focus:ring-gold focus:border-transparent transition-all outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Nomor WhatsApp</label>
                  <input
                    type="tel"
                    placeholder="0812...."
                    className="w-full px-6 py-4 bg-white border border-gray-100 rounded-2xl focus:ring-2 focus:ring-gold focus:border-transparent transition-all outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Pilih Paket</label>
                <select className="w-full px-6 py-4 bg-white border border-gray-100 rounded-2xl focus:ring-2 focus:ring-gold focus:border-transparent transition-all outline-none appearance-none">
                  <option>Umrah Reguler</option>
                  <option>Umrah VIP</option>
                  <option>Umrah Ramadhan</option>
                  <option>Haji Khusus</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Pesan (Opsional)</label>
                <textarea
                  placeholder="Tanyakan jadwal atau fasilitas..."
                  rows={4}
                  className="w-full px-6 py-4 bg-white border border-gray-100 rounded-2xl focus:ring-2 focus:ring-gold focus:border-transparent transition-all outline-none resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gold text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-gold/20 hover:bg-gold/90 transition-all transform active:scale-[0.98] flex items-center justify-center gap-3"
              >
                Kirim Pertanyaan <Send className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
