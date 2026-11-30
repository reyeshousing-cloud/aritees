import { Link } from 'react-router-dom';
import {
  Wifi,
  BedDouble,
  UtensilsCrossed,
  Building2,
  ShieldCheck,
  Car,
  ArrowRight,
  Clock,
} from 'lucide-react';
import { motion } from 'framer-motion';
import PageBanner from '../components/PageBanner.jsx';
import SafeImage from '../components/SafeImage.jsx';
import { FACILITIES, IMAGES, BUSINESS_INFO } from '../data/hotelData.js';

const ICON_MAP = {
  Wifi,
  BedDouble,
  UtensilsCrossed,
  Building2,
  ShieldCheck,
  Car,
};

export default function FacilitiesPage() {
  return (
    <div className="bg-white text-[#16202E]">
      <PageBanner
        title="Hotel & Event Facilities"
        subtitle="Comfortable Rooms, Event Center & Hall, Restaurant & Bar, Free Wi-Fi, Secure Environment, and Ample Parking."
        image={IMAGES.flyer}
        breadcrumb="Facilities"
      />

      <section className="py-20 lg:py-24 bg-[#F8F7F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C6A477] block mb-3">
              YOUR PERFECT VENUE FOR EVERY OCCASION
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#0B1F3A] mb-4">
              Built for Comfort, Class &amp; Convenience
            </h2>
            <p className="text-sm sm:text-base text-[#16202E]/75 font-light leading-relaxed">
              Every facility highlighted on our property flyer at {BUSINESS_INFO.address} is designed to serve overnight hotel guests and large social or corporate events seamlessly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {FACILITIES.map((facility, idx) => {
              const IconComp = ICON_MAP[facility.iconName] || ShieldCheck;
              return (
                <motion.article
                  key={facility.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="bg-white border border-[#0B1F3A]/8 overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[16/10] overflow-hidden bg-[#0B1F3A]">
                      <SafeImage
                        src={facility.image}
                        alt={facility.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-8">
                      <div className="flex items-center justify-between gap-4 mb-4">
                        <span className="text-[11px] uppercase tracking-[0.18em] text-[#C6A477] font-semibold">
                          {facility.tag}
                        </span>
                        <IconComp className="w-5 h-5 text-[#C6A477]" />
                      </div>
                      <h3 className="font-serif text-3xl font-medium text-[#0B1F3A] mb-3">
                        {facility.title}
                      </h3>
                      <p className="text-sm text-[#16202E]/75 font-light leading-relaxed">
                        {facility.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-8 py-5 bg-[#F8F7F4]/70 border-t border-[#0B1F3A]/8 flex items-center justify-between text-xs text-[#16202E]/70">
                    <span className="inline-flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-[#C6A477]" />
                      {facility.hours}
                    </span>
                    <Link
                      to={facility.id === 'event-center-hall' ? '/booking?type=event' : '/booking'}
                      className="font-semibold uppercase tracking-[0.16em] text-[#0B1F3A] hover:text-[#C6A477] transition-colors"
                    >
                      Enquire →
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>

          <div className="mt-16 bg-[#0B1F3A] text-white p-10 sm:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <span className="text-xs uppercase tracking-[0.22em] text-[#D4AF37] block mb-2">
                HOTEL &amp; EVENT BOOKINGS
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl font-medium">
                Reserve Rooms or Inspect Our Event Hall
              </h3>
            </div>
            <Link
              to="/booking?type=event"
              className="inline-flex items-center gap-3 px-7 py-4 bg-[#C6A477] hover:bg-[#A88454] text-white text-xs font-semibold uppercase tracking-[0.2em] transition-colors whitespace-nowrap"
            >
              <span>MAKE AN ENQUIRY</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
