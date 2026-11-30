import { Link } from 'react-router-dom';
import { Phone, MapPin, MessageCircle, Instagram, Facebook, Twitter } from 'lucide-react';
import BrandLogo from './BrandLogo.jsx';
import { BUSINESS_INFO } from '../data/hotelData.js';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0B1F3A] text-white pt-16 pb-8 border-t border-[#C6A477]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div>
            <Link to="/" className="inline-block">
              <BrandLogo lightText />
            </Link>
            <p className="mt-4 text-[11px] uppercase tracking-[0.24em] text-[#D4AF37]">
              {BUSINESS_INFO.motto}
            </p>
            <p className="mt-3 text-sm text-white/75 leading-relaxed font-light">
              Your perfect venue for every occasion—offering comfortable rooms, a spacious event hall, dining, and secure gated hospitality.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Concierge"
                className="w-10 h-10 border border-white/15 flex items-center justify-center text-white/80 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="#instagram"
                onClick={(e) => e.preventDefault()}
                aria-label="Instagram"
                className="w-10 h-10 border border-white/15 flex items-center justify-center text-white/80 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#facebook"
                onClick={(e) => e.preventDefault()}
                aria-label="Facebook"
                className="w-10 h-10 border border-white/15 flex items-center justify-center text-white/80 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#twitter"
                onClick={(e) => e.preventDefault()}
                aria-label="Twitter"
                className="w-10 h-10 border border-white/15 flex items-center justify-center text-white/80 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg text-white tracking-wide mb-5">Quick Links</h3>
            <ul className="space-y-3 text-sm text-white/75 font-light">
              <li>
                <Link to="/" className="hover:text-[#D4AF37] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#D4AF37] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/rooms" className="hover:text-[#D4AF37] transition-colors">
                  Rooms &amp; Suites
                </Link>
              </li>
              <li>
                <Link to="/facilities" className="hover:text-[#D4AF37] transition-colors">
                  Event Center &amp; Facilities
                </Link>
              </li>
              <li>
                <Link to="/restaurant" className="hover:text-[#D4AF37] transition-colors">
                  Resto &amp; Bar
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#D4AF37] transition-colors">
                  Property Gallery
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-[#D4AF37] transition-colors">
                  Blog &amp; Updates
                </Link>
              </li>
            </ul>
          </div>

          {/* Rooms & Event Services */}
          <div>
            <h3 className="font-serif text-lg text-white tracking-wide mb-5">Stays &amp; Events</h3>
            <ul className="space-y-3 text-sm text-white/75 font-light">
              <li>
                <Link to="/rooms/standard-room" className="hover:text-[#D4AF37] transition-colors">
                  Standard Room
                </Link>
              </li>
              <li>
                <Link to="/rooms/deluxe-room" className="hover:text-[#D4AF37] transition-colors">
                  Deluxe Room
                </Link>
              </li>
              <li>
                <Link to="/rooms/executive-room" className="hover:text-[#D4AF37] transition-colors">
                  Executive Room
                </Link>
              </li>
              <li>
                <Link to="/rooms/luxury-suite" className="hover:text-[#D4AF37] transition-colors">
                  Luxury Suite
                </Link>
              </li>
              <li>
                <Link to="/rooms/presidential-suite" className="hover:text-[#D4AF37] transition-colors">
                  Presidential Suite
                </Link>
              </li>
              <li>
                <Link to="/booking?type=event" className="text-[#D4AF37] hover:underline">
                  Book Event Center &amp; Hall
                </Link>
              </li>
            </ul>
          </div>

          {/* Location & Phone Numbers from Flyer */}
          <div>
            <h3 className="font-serif text-lg text-white tracking-wide mb-5">Location &amp; Call</h3>
            <ul className="space-y-4 text-sm text-white/80 font-light">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
                <div>
                  <span className="block text-[11px] uppercase tracking-widest text-white/50">
                    Address
                  </span>
                  <span className="leading-relaxed block mt-0.5">
                    {BUSINESS_INFO.address}
                  </span>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
                <div>
                  <span className="block text-[11px] uppercase tracking-widest text-white/50">
                    Call Reservations
                  </span>
                  <div className="flex flex-col gap-1 mt-0.5 tabular-nums">
                    <a
                      href={`tel:${BUSINESS_INFO.phoneRawPrimary}`}
                      className="hover:text-[#D4AF37] transition-colors"
                    >
                      {BUSINESS_INFO.phoneDisplayPrimary} (08033333736)
                    </a>
                    <a
                      href={`tel:${BUSINESS_INFO.phoneRawSecondary}`}
                      className="hover:text-[#D4AF37] transition-colors"
                    >
                      {BUSINESS_INFO.phoneDisplaySecondary} (08054585809)
                    </a>
                  </div>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <MessageCircle className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
                <div>
                  <span className="block text-[11px] uppercase tracking-widest text-white/50">
                    WhatsApp Concierge
                  </span>
                  <a
                    href={BUSINESS_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#D4AF37] transition-colors"
                  >
                    Chat on WhatsApp →
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>
            © {year} {BUSINESS_INFO.name} — {BUSINESS_INFO.subtitle}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/contact" className="hover:text-[#D4AF37] transition-colors">
              Directions &amp; Contact
            </Link>
            <Link to="/booking" className="hover:text-[#D4AF37] transition-colors">
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
