import { Link } from 'react-router-dom';
import { ArrowRight, Compass, HeartHandshake, Sparkles, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import PageBanner from '../components/PageBanner.jsx';
import SafeImage from '../components/SafeImage.jsx';
import { IMAGES, BUSINESS_INFO } from '../data/hotelData.js';

export default function AboutPage() {
  return (
    <div className="bg-white text-[#16202E]">
      <PageBanner
        title="About Aritees Global Concept"
        subtitle="Hotel & Event Center — Comfort, Class & Convenience along Apete Akufo Road, Orisun Area."
        image={IMAGES.executiveSuite}
        breadcrumb="About Us"
      />

      {/* Our Story */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C6A477] block mb-3">
                OUR STORY
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#0B1F3A] mb-6 leading-tight">
                Your Perfect Venue for Every Occasion &amp; Restful Stay
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-[#16202E]/75 font-light leading-relaxed">
                <p>
                  {BUSINESS_INFO.name} — {BUSINESS_INFO.subtitle} was established at {BUSINESS_INFO.address} to provide guests, families, and event organizers with a dependable blend of peaceful overnight accommodation and spacious celebration facilities.
                </p>
                <p>
                  Guided by our core motto—<strong>Comfort, Class, Convenience</strong>—our gated property brings together a clean Room Block, a large covered Event Center &amp; Hall, an on-site Restaurant &amp; Bar, reliable Free Wi-Fi, and ample compound parking in a secure environment.
                </p>
                <p>
                  Whether you are welcoming wedding guests from out of town, organizing a seminar, or stopping in for a quiet night&apos;s rest, our hospitality desk is committed to attentive Nigerian warmth.
                </p>
              </div>

              <div className="mt-7 p-4 bg-[#F8F7F4] border border-[#0B1F3A]/10 flex items-center gap-3 text-xs text-[#0B1F3A]">
                <MapPin className="w-4 h-4 text-[#C6A477] shrink-0" />
                <span>{BUSINESS_INFO.address} · Call: {BUSINESS_INFO.phonePairFlyer}</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-6 space-y-5"
            >
              <div className="border border-[#0B1F3A]/15 p-2 bg-[#0B1F3A]">
                <SafeImage
                  src={IMAGES.flyer}
                  alt="Aritees Global Concept Hotel & Event Center main exterior, entrance, hall, and room block"
                  className="w-full h-auto object-contain"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission, Vision & Philosophy */}
      <section className="py-20 lg:py-24 bg-[#F8F7F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C6A477] block mb-3">
              GUIDING PRINCIPLES
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#0B1F3A]">
              Comfort · Class · Convenience
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-9 border border-[#0B1F3A]/8">
              <div className="w-11 h-11 flex items-center justify-center border border-[#C6A477]/50 text-[#C6A477] mb-6">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-2xl font-medium text-[#0B1F3A] mb-3">Our Mission</h3>
              <p className="text-sm text-[#16202E]/75 font-light leading-relaxed">
                To deliver clean, comfortable hotel accommodation, a dependable event hall, and attentive hospitality services in a secure, accessible compound.
              </p>
            </div>

            <div className="bg-white p-9 border border-[#0B1F3A]/8">
              <div className="w-11 h-11 flex items-center justify-center border border-[#C6A477]/50 text-[#C6A477] mb-6">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-2xl font-medium text-[#0B1F3A] mb-3">Our Vision</h3>
              <p className="text-sm text-[#16202E]/75 font-light leading-relaxed">
                To be the first-choice hotel and event destination in Orisun Area and across Oyo State for both restful stays and seamless celebrations.
              </p>
            </div>

            <div className="bg-white p-9 border border-[#0B1F3A]/8">
              <div className="w-11 h-11 flex items-center justify-center border border-[#C6A477]/50 text-[#C6A477] mb-6">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-2xl font-medium text-[#0B1F3A] mb-3">
                Hospitality Philosophy
              </h3>
              <p className="text-sm text-[#16202E]/75 font-light leading-relaxed">
                Genuine Nigerian warmth paired with practical reliability—ample parking, gated security, freshly prepared meals, and rooms that feel immediately welcoming.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 aspect-[16/10] overflow-hidden bg-[#0B1F3A]">
              <SafeImage
                src={IMAGES.luxuryBedroom}
                alt="Comfortable guest bedroom at Aritees Global Concept"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C6A477] block mb-3">
                STAY OR CELEBRATE WITH US
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#0B1F3A] mb-5">
                Rooms &amp; Event Hall Ready for Your Arrival
              </h2>
              <p className="text-sm sm:text-base text-[#16202E]/75 font-light leading-relaxed mb-8">
                Explore our guest rooms or send an enquiry directly to our reservations team for hotel stays and event hall dates.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/rooms"
                  className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#C6A477] hover:bg-[#A88454] text-white text-xs font-semibold uppercase tracking-[0.2em] transition-colors whitespace-nowrap"
                >
                  <span>EXPLORE ROOMS</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/booking?type=event"
                  className="inline-flex items-center gap-2.5 px-7 py-4 border border-[#0B1F3A] text-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white text-xs font-semibold uppercase tracking-[0.2em] transition-colors whitespace-nowrap"
                >
                  <span>BOOK EVENT HALL</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
