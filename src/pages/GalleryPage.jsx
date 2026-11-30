import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { motion } from 'framer-motion';
import PageBanner from '../components/PageBanner.jsx';
import SafeImage from '../components/SafeImage.jsx';
import GalleryLightbox from '../components/GalleryLightbox.jsx';
import { GALLERY_ITEMS, IMAGES } from '../data/hotelData.js';

const GALLERY_FILTERS = ['All', 'Property Overview', 'Rooms', 'Restaurant', 'Experiences'];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <div className="bg-white text-[#16202E]">
      <PageBanner
        title="Property Gallery"
        subtitle="View our Main Exterior, Main Entrance, Event Hall, Compound, Room Block, and interior suites."
        image={IMAGES.flyer}
        breadcrumb="Gallery"
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pb-10 mb-12 border-b border-[#0B1F3A]/10">
            <p className="text-sm text-[#16202E]/70 font-light">
              Select any photograph to view in full-screen lightbox.
            </p>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Gallery categories">
              {GALLERY_FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  onClick={() => {
                    setActiveCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors whitespace-nowrap ${
                    activeCategory === cat
                      ? 'bg-[#0B1F3A] text-white'
                      : 'bg-[#F8F7F4] text-[#0B1F3A]/80 hover:text-[#0B1F3A] hover:bg-[#C6A477]/20'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                onClick={() => setLightboxIndex(idx)}
                className={`group relative overflow-hidden bg-[#0B1F3A] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A477] ${
                  idx === 0 && filteredItems.length >= 4
                    ? 'md:col-span-2 aspect-[16/9]'
                    : 'aspect-[4/3]'
                }`}
              >
                <SafeImage
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/90 via-[#0B1F3A]/15 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                <div className="absolute top-4 right-4 w-10 h-10 bg-[#0B1F3A]/70 border border-white/30 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] block mb-1">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-2xl text-white leading-snug">{item.title}</h3>
                  <p className="text-xs text-white/75 mt-1 font-light">{item.caption}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <GalleryLightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
}
