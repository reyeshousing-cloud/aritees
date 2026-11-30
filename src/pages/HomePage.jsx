import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BedDouble,
  Building2,
  ArrowRight,
  Wifi,
  UtensilsCrossed,
  ShieldCheck,
  Car,
  Maximize2,
  Quote,
  MapPin,
  Phone,
} from 'lucide-react';
import { motion } from 'framer-motion';
import BookingBar from '../components/BookingBar.jsx';
import SafeImage from '../components/SafeImage.jsx';
import GalleryLightbox from '../components/GalleryLightbox.jsx';
import {
  BUSINESS_INFO,
  IMAGES,
  ROOMS,
  FACILITIES,
  GALLERY_ITEMS,
  TESTIMONIALS,
  formatNaira,
} from '../data/hotelData.js';

const FACILITY_ICONS = {
  BedDouble,
  Building2,
  UtensilsCrossed,
  Wifi,
  ShieldCheck,
  Car,
};

export default function HomePage() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  return (
    <div className="bg-white text-[#16202E]">
      {/* 1. HERO SECTION */}
      <section className="relative h-[640px] lg:h-[700px] w-full overflow-hidden bg-[#0B1F3A]">
        <SafeImage
          src={IMAGES.executiveSuite}
          alt="Aritees Global Concept Hotel & Event Center suite interior"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1F3A]/85 via-[#0B1F3A]/68 to-[#0B1F3A]/88" />

        <div className="relative z-10 h-full max-w-5xl mx-auto px-4 sm:px-6 flex flex-col items-center justify-center text-center pt-10 pb-12">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-[#D4AF37] mb-4"
          >
            {BUSINESS_INFO.motto}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="font-serif text-4xl sm:text-6xl lg:text-[66px] font-medium text-white leading-[1.08] tracking-tight max-w-3xl"
          >
            Your Perfect Venue for Every Occasion
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="mt-4 text-xs sm:text-sm text-white/80 tracking-wide inline-flex items-center gap-2"
          >
            <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
            <span>{BUSINESS_INFO.address}</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              to="/gallery"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 border border-white/75 text-white text-xs font-medium uppercase tracking-[0.2em] hover:bg-white hover:text-[#0B1F3A] transition-all duration-200 whitespace-nowrap"
            >
              <span>TAKE A TOUR</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

            <Link
              to="/about"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 border border-[#C6A477] bg-[#C6A477]/90 text-white text-xs font-medium uppercase tracking-[0.2em] hover:bg-[#C6A477] transition-all duration-200 whitespace-nowrap"
            >
              <span>LEARN MORE</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. OVERLAPPING DEEP NAVY & GOLD BOOKING BAR */}
      <BookingBar />

      {/* 3. ASYMMETRICAL ABOUT SECTION */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-stretch">
            {/* LEFT COLUMN: Two Feature Blocks + Two Supporting Photos */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              <div className="flex flex-col justify-between gap-6">
                <div className="bg-[#F8F7F4] p-7 border border-[#0B1F3A]/8 flex-1 flex flex-col justify-center">
                  <div className="w-11 h-11 flex items-center justify-center border border-[#C6A477]/50 text-[#C6A477] mb-5">
                    <BedDouble className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-[#0B1F3A] mb-2.5">
                    Comfortable Rooms
                  </h3>
                  <p className="text-sm text-[#16202E]/75 leading-relaxed font-light">
                    Restful, air-conditioned rooms in our private Room Block built for comfort, class, and convenience.
                  </p>
                </div>

                <div className="aspect-[4/3] overflow-hidden bg-[#F8F7F4]">
                  <SafeImage
                    src={IMAGES.executiveSuite}
                    alt="Executive suite lounge at Aritees Global Concept"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-between gap-6">
                <div className="aspect-[4/3] overflow-hidden bg-[#F8F7F4]">
                  <SafeImage
                    src={IMAGES.guestsLounge}
                    alt="Guests enjoying hospitality at Aritees Global Concept"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="bg-[#F8F7F4] p-7 border border-[#0B1F3A]/8 flex-1 flex flex-col justify-center">
                  <div className="w-11 h-11 flex items-center justify-center border border-[#C6A477]/50 text-[#C6A477] mb-5">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-[#0B1F3A] mb-2.5">
                    Event Center &amp; Hall
                  </h3>
                  <p className="text-sm text-[#16202E]/75 leading-relaxed font-light">
                    Spacious covered Event Hall and gated compound with ample parking for weddings, receptions, and conferences.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* MIDDLE COLUMN: Large Portrait Hotel Bedroom */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="lg:col-span-3 min-h-[380px] lg:min-h-full overflow-hidden bg-[#F8F7F4]"
            >
              <SafeImage
                src={IMAGES.luxuryBedroom}
                alt="Luxury bedroom suite at Aritees Global Concept"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </motion.div>

            {/* RIGHT COLUMN: About Us Copy */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="lg:col-span-4 flex flex-col justify-center lg:pl-6"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C6A477] mb-4">
                ABOUT US
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl xl:text-[42px] font-medium text-[#0B1F3A] leading-[1.15] mb-6">
                Comfort, Class &amp; Convenience in Orisun Area
              </h2>
              <p className="text-sm sm:text-base text-[#16202E]/75 leading-relaxed font-light mb-5">
                Welcome to Aritees Global Concept Hotel &amp; Event Center, located at Adaba Along Apete Akufo Road, Orisun Area. We pair peaceful overnight stays with a versatile event hall, on-site restaurant and bar, free Wi-Fi, and a secure gated compound.
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs text-[#0B1F3A]/80 mb-8 tabular-nums">
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#C6A477]" />
                  {BUSINESS_INFO.phonePairFlyer}
                </span>
              </div>
              <div>
                <Link
                  to="/booking"
                  className="group inline-flex items-center gap-3 px-7 py-4 bg-[#C6A477] hover:bg-[#A88454] text-white text-xs font-semibold uppercase tracking-[0.2em] transition-colors duration-200 whitespace-nowrap"
                >
                  <span>BOOK YOUR STAY OR EVENT</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. OFFICIAL PROPERTY & EVENT HALL SHOWCASE (FROM FLYER) */}
      <section className="py-20 lg:py-24 bg-[#0B1F3A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="border-2 border-[#C6A477]/60 p-2 bg-[#07162B] shadow-2xl">
                <SafeImage
                  src={IMAGES.flyer}
                  alt="Aritees Global Concept Hotel & Event Center official property view showing Main Exterior, Main Entrance, Event Hall, Compound, and Room Block"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>

            <div className="lg:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF37] block mb-3">
                OUR PROPERTY IN NIGERIA
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-white mb-5">
                Main Exterior, Event Hall &amp; Room Block
              </h2>
              <p className="text-sm sm:text-base text-white/80 font-light leading-relaxed mb-7">
                See our actual grounds at Adaba Along Apete Akufo Road, Orisun Area—featuring our gated main entrance, spacious covered event hall, expansive compound parking, and dedicated accommodation wing.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {FACILITIES.map((item) => {
                  const IconComp = FACILITY_ICONS[item.iconName] || ShieldCheck;
                  return (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 p-3.5 bg-white/5 border border-white/10"
                    >
                      <div className="w-8 h-8 rounded-full border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] shrink-0">
                        <IconComp className="w-4 h-4" />
                      </div>
                      <span className="text-xs sm:text-sm font-medium text-white">{item.title}</span>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  to="/booking?type=event"
                  className="inline-flex items-center gap-2.5 px-6 py-4 bg-[#C6A477] hover:bg-[#A88454] text-white text-xs font-semibold uppercase tracking-[0.18em] transition-colors whitespace-nowrap"
                >
                  <span>BOOK EVENT HALL</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/facilities"
                  className="inline-flex items-center gap-2 px-6 py-4 border border-white/30 text-white hover:border-[#D4AF37] hover:text-[#D4AF37] text-xs font-semibold uppercase tracking-[0.18em] transition-colors whitespace-nowrap"
                >
                  <span>VIEW FACILITIES</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURED ROOMS & SUITES */}
      <section className="py-20 lg:py-24 bg-[#F8F7F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C6A477] block mb-3">
                ACCOMMODATION
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#0B1F3A]">
                Discover Our Rooms &amp; Suites
              </h2>
            </div>
            <Link
              to="/rooms"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#0B1F3A] hover:text-[#C6A477] transition-colors whitespace-nowrap"
            >
              <span>VIEW ALL ROOMS</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ROOMS.map((room, index) => (
              <motion.article
                key={room.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className={`bg-white border border-[#0B1F3A]/8 flex flex-col justify-between group ${
                  index === 4 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div>
                  <Link to={`/rooms/${room.id}`} className="block aspect-[4/3] overflow-hidden bg-[#0B1F3A]">
                    <SafeImage
                      src={room.image}
                      alt={room.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </Link>

                  <div className="p-7">
                    <div className="flex items-center gap-2 text-xs text-[#16202E]/60 mb-2">
                      <span>{room.bedConfig}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{room.sizeSqm} m²</span>
                    </div>

                    <h3 className="font-serif text-2xl font-medium text-[#0B1F3A] mb-3">
                      <Link to={`/rooms/${room.id}`} className="hover:text-[#C6A477] transition-colors">
                        {room.name}
                      </Link>
                    </h3>

                    <p className="text-sm text-[#16202E]/75 font-light leading-relaxed mb-5">
                      {room.shortDescription}
                    </p>

                    <p className="text-xs text-[#16202E]/60 leading-relaxed mb-5">
                      {room.amenities.slice(0, 3).join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="px-7 pb-7 pt-4 border-t border-[#0B1F3A]/8">
                  <div className="flex items-baseline justify-between mb-5">
                    <div>
                      <span className="font-serif text-2xl font-semibold text-[#0B1F3A] tabular-nums">
                        {formatNaira(room.samplePrice)}
                      </span>
                      <span className="text-xs text-[#16202E]/60 ml-1.5">/ night</span>
                    </div>
                    <span className="text-[11px] text-[#C6A477]">{room.priceNote}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <Link
                      to={`/rooms/${room.id}`}
                      className="py-3 px-3 border border-[#0B1F3A]/20 text-center text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0B1F3A] hover:border-[#0B1F3A] transition-colors whitespace-nowrap"
                    >
                      VIEW DETAILS
                    </Link>
                    <Link
                      to={`/booking?room=${room.id}`}
                      className="py-3 px-3 bg-[#C6A477] hover:bg-[#A88454] text-center text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-colors whitespace-nowrap"
                    >
                      BOOK NOW
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. RESTAURANT & BAR */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 overflow-hidden aspect-[4/3] bg-[#0B1F3A]">
              <SafeImage
                src={IMAGES.fineDining}
                alt="Restaurant & Bar dining room at Aritees Global Concept"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            <div className="lg:col-span-6 lg:pl-8">
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C6A477] block mb-4">
                RESTO &amp; BAR
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#0B1F3A] mb-6">
                Fresh Nigerian Cuisine &amp; Chilled Refreshments
              </h2>
              <p className="text-sm sm:text-base text-[#16202E]/75 font-light leading-relaxed mb-8 max-w-xl">
                Enjoy hearty morning breakfasts, smoky Jollof rice, hot pepper soup, grilled fish, and chilled drinks in our welcoming Restaurant &amp; Bar—or request convenient room service straight to your suite.
              </p>

              <div className="grid grid-cols-2 gap-6 py-6 border-y border-[#0B1F3A]/10 mb-8 max-w-md">
                <div>
                  <span className="block text-[11px] uppercase tracking-[0.2em] text-[#C6A477] mb-1">
                    Breakfast Service
                  </span>
                  <span className="text-sm text-[#0B1F3A] tabular-nums">07:00 AM – 11:00 AM</span>
                </div>
                <div>
                  <span className="block text-[11px] uppercase tracking-[0.2em] text-[#C6A477] mb-1">
                    Kitchen &amp; Bar
                  </span>
                  <span className="text-sm text-[#0B1F3A] tabular-nums">11:00 AM – 11:00 PM</span>
                </div>
              </div>

              <Link
                to="/restaurant"
                className="group inline-flex items-center gap-3 px-7 py-4 bg-[#0B1F3A] hover:bg-[#C6A477] text-white text-xs font-semibold uppercase tracking-[0.2em] transition-colors whitespace-nowrap"
              >
                <span>EXPLORE RESTO &amp; BAR</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. GALLERY PREVIEW */}
      <section className="py-20 lg:py-24 bg-[#F8F7F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C6A477] block mb-3">
                VISUAL GALLERY
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#0B1F3A]">
                Inside Aritees Global Concept
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#0B1F3A] hover:text-[#C6A477] transition-colors whitespace-nowrap"
            >
              <span>OPEN FULL GALLERY</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {GALLERY_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`group relative overflow-hidden bg-[#0B1F3A] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A477] ${
                  idx === 0 ? 'sm:col-span-2 lg:col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
                }`}
              >
                <SafeImage
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/85 via-[#0B1F3A]/15 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                <div className="absolute top-4 right-4 w-9 h-9 bg-[#0B1F3A]/70 border border-white/30 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] block mb-1">
                    {item.category}
                  </span>
                  <p className="font-serif text-xl text-white leading-snug">{item.title}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 8. GUEST TESTIMONIALS */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C6A477] block mb-3">
              GUEST PERSPECTIVES
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#0B1F3A]">
              Trusted for Stays &amp; Celebrations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="bg-[#F8F7F4] p-8 border border-[#0B1F3A]/8 flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-6 h-6 text-[#C6A477] mb-5" />
                  <p className="font-serif text-xl text-[#0B1F3A] leading-relaxed italic mb-6">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <footer className="pt-5 border-t border-[#0B1F3A]/10">
                  <p className="text-sm font-semibold text-[#0B1F3A]">{item.author}</p>
                  <p className="text-xs text-[#16202E]/60 mt-0.5">
                    {item.role} · {item.stayType}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FINAL BOOKING CTA */}
      <section className="relative py-24 lg:py-32 overflow-hidden bg-[#0B1F3A]">
        <SafeImage
          src={IMAGES.fineDining}
          alt="Aritees Global Concept Hotel & Event Center hospitality"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center text-white">
          <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D4AF37] block mb-4">
            {BUSINESS_INFO.name} · {BUSINESS_INFO.subtitle}
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-white mb-6">
            Make Your Next Stay or Event Unforgettable
          </h2>
          <p className="text-sm sm:text-base text-white/80 font-light mb-9 max-w-xl mx-auto leading-relaxed">
            Visit us at {BUSINESS_INFO.addressShort}, or call {BUSINESS_INFO.phonePairFlyer} to reserve comfortable rooms or inspect our Event Hall.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/booking"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#C6A477] hover:bg-[#A88454] text-white text-xs font-semibold uppercase tracking-[0.22em] transition-colors whitespace-nowrap"
            >
              <span>RESERVE NOW</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 px-8 py-4 border border-white/40 text-white hover:border-[#D4AF37] hover:text-[#D4AF37] text-xs font-semibold uppercase tracking-[0.22em] transition-colors whitespace-nowrap"
            >
              <span>CONTACT &amp; DIRECTIONS</span>
            </Link>
          </div>
        </div>
      </section>

      <GalleryLightbox
        items={GALLERY_ITEMS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
}
