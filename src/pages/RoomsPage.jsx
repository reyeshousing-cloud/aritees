import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, BedDouble, Maximize2, ArrowRight, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import PageBanner from '../components/PageBanner.jsx';
import SafeImage from '../components/SafeImage.jsx';
import { ROOMS, IMAGES, formatNaira } from '../data/hotelData.js';

const CATEGORIES = ['All', 'Rooms', 'Suites', 'Signature'];

export default function RoomsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredRooms =
    selectedCategory === 'All'
      ? ROOMS
      : ROOMS.filter((room) => room.category === selectedCategory);

  return (
    <div className="bg-white text-[#16202E]">
      <PageBanner
        title="Rooms & Suites"
        subtitle="Comfortable, air-conditioned guest rooms and suites inside our secure Orisun Area compound."
        image={IMAGES.executiveSuite}
        breadcrumb="Rooms & Suites"
      />

      <section className="py-16 lg:py-24 bg-[#F8F7F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 mb-12 border-b border-[#0B1F3A]/10">
            <div className="max-w-xl">
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C6A477] block mb-3">
                ROOM BLOCK COLLECTION
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#0B1F3A]">
                Comfort, Class &amp; Convenience
              </h2>
              <p className="text-sm text-[#16202E]/65 font-light mt-2">
                Displayed Naira rates are editable sample tariffs and can be confirmed directly with our reservations desk.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Room categories">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors whitespace-nowrap ${
                    selectedCategory === category
                      ? 'bg-[#0B1F3A] text-white'
                      : 'bg-white text-[#0B1F3A]/80 border border-[#0B1F3A]/10 hover:border-[#C6A477] hover:text-[#0B1F3A]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-10">
            {filteredRooms.map((room, index) => (
              <motion.article
                key={room.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-white border border-[#0B1F3A]/8 grid grid-cols-1 lg:grid-cols-12 overflow-hidden group"
              >
                <Link
                  to={`/rooms/${room.id}`}
                  className="lg:col-span-5 aspect-[4/3] lg:aspect-auto lg:min-h-[340px] overflow-hidden bg-[#0B1F3A]"
                >
                  <SafeImage
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>

                <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-[#16202E]/60 mb-3">
                      <span className="uppercase tracking-[0.18em] text-[#C6A477] font-semibold">
                        {room.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{room.view}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{room.sizeSqm} m²</span>
                    </div>

                    <h3 className="font-serif text-3xl sm:text-4xl font-medium text-[#0B1F3A] mb-3">
                      <Link to={`/rooms/${room.id}`} className="hover:text-[#C6A477] transition-colors">
                        {room.name}
                      </Link>
                    </h3>

                    <p className="text-sm sm:text-base text-[#16202E]/75 font-light leading-relaxed mb-6">
                      {room.fullDescription}
                    </p>

                    <div className="flex flex-wrap gap-6 py-4 border-y border-[#0B1F3A]/10 text-xs text-[#16202E]/80 mb-6">
                      <span className="inline-flex items-center gap-2">
                        <BedDouble className="w-4 h-4 text-[#C6A477]" />
                        {room.bedConfig}
                      </span>
                      <span className="inline-flex items-center gap-2 tabular-nums">
                        <Users className="w-4 h-4 text-[#C6A477]" />
                        Up to {room.capacity.adults} Adults, {room.capacity.children} Children
                      </span>
                      <span className="inline-flex items-center gap-2 tabular-nums">
                        <Maximize2 className="w-4 h-4 text-[#C6A477]" />
                        {room.sizeSqm} m² Floor Plan
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8">
                      {room.amenities.map((amenity) => (
                        <div key={amenity} className="flex items-center gap-2 text-xs text-[#16202E]/75">
                          <Check className="w-3.5 h-3.5 text-[#C6A477] shrink-0" />
                          <span>{amenity}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pt-4 border-t border-[#0B1F3A]/8">
                    <div>
                      <span className="block text-[11px] uppercase tracking-[0.18em] text-[#C6A477]">
                        {room.priceNote}
                      </span>
                      <span className="font-serif text-3xl font-semibold text-[#0B1F3A] tabular-nums">
                        {formatNaira(room.samplePrice)}
                      </span>
                      <span className="text-xs text-[#16202E]/60 ml-1">/ night</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <Link
                        to={`/rooms/${room.id}`}
                        className="px-6 py-3.5 border border-[#0B1F3A]/25 text-[#0B1F3A] text-xs font-semibold uppercase tracking-[0.18em] hover:border-[#0B1F3A] transition-colors whitespace-nowrap"
                      >
                        VIEW DETAILS
                      </Link>
                      <Link
                        to={`/booking?room=${room.id}`}
                        className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#C6A477] hover:bg-[#A88454] text-white text-xs font-semibold uppercase tracking-[0.18em] transition-colors whitespace-nowrap"
                      >
                        <span>BOOK NOW</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
