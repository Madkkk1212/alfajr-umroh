"use client";

import Link from "next/link";
import { Send } from "lucide-react";

// Custom Brand Icons as SVG components
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
);

const YoutubeIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.42a2.78 2.78 0 0 0-1.94 2C1 8.11 1 12 1 12s0 3.89.42 5.58a2.78 2.78 0 0 0 1.94 2c1.71.42 8.6.42 8.6.42s6.88 0 8.6-.42a2.78 2.78 0 0 0 1.94-2C23 15.89 23 12 23 12s0-3.89-.42-5.58z"></path><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"></polygon></svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand */}
          <div className="lg:col-span-1">
              <span className="text-2xl font-serif font-bold tracking-tight text-gold">
                AL FAJR UMROH
              </span>
            <p className="text-gray-500 leading-relaxed mb-8">
              Penyelenggara Perjalanan Ibadah Umroh (PPIU) yang berdedikasi memberikan pelayanan terbaik sesuai sunnah dan kenyamanan jamaah.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-beige flex items-center justify-center text-gold hover:bg-gold hover:text-white transition-all">
                <FacebookIcon />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-beige flex items-center justify-center text-gold hover:bg-gold hover:text-white transition-all">
                <InstagramIcon />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-beige flex items-center justify-center text-gold hover:bg-gold hover:text-white transition-all">
                <YoutubeIcon />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-gray-900 mb-6 uppercase tracking-widest text-sm">Navigasi</h4>
            <ul className="space-y-4">
              {[
                { name: "Home", href: "#home" },
                { name: "Paket Umrah", href: "#paket" },
                { name: "Galeri", href: "#galeri" },
                { name: "Hubungi Kami", href: "#kontak" }
              ].map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-500 hover:text-gold transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold text-gray-900 mb-6 uppercase tracking-widest text-sm">Bantuan</h4>
            <ul className="space-y-4">
              {[
                { name: "Syarat & Ketentuan", href: "#faq" },
                { name: "Kebijakan Privasi", href: "#faq" },
                { name: "FAQ", href: "#faq" },
                { name: "Cara Pendaftaran", href: "#faq" },
                { name: "Download Brosur", href: "#faq" }
              ].map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-500 hover:text-gold transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold text-gray-900 mb-6 uppercase tracking-widest text-sm">Newsletter</h4>
            <p className="text-gray-500 text-sm mb-6">Dapatkan info jadwal terbaru dan promo khusus langsung ke email Anda.</p>
            <form className="relative">
              <input
                type="email"
                placeholder="Email Anda"
                className="w-full bg-beige border-transparent rounded-full px-6 py-4 outline-none focus:ring-2 focus:ring-gold transition-all"
              />
              <button className="absolute right-2 top-2 w-10 h-10 bg-gold text-white rounded-full flex items-center justify-center hover:bg-gold/90 shadow-lg shadow-gold/20">
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-10 border-t border-gray-100 text-sm text-gray-400">
          <p>© {currentYear} AL FAJR UMROH. All rights reserved.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <span>Powered by AL FAJR Group</span>
            <span>Izin Kemenag PPIU No. 123 Tahun 2024</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
