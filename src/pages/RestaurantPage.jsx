import { useState } from 'react';
import { Link } from 'react-router-dom';
import { UtensilsCrossed, Wine, Clock, ArrowRight } from 'lucide-react';
import PageBanner from '../components/PageBanner.jsx';
import SafeImage from '../components/SafeImage.jsx';
import { IMAGES, SAMPLE_MENU, BUSINESS_INFO } from '../data/hotelData.js';

const MENU_TABS = ['Breakfast', 'Mains', 'Drinks'];

export default function RestaurantPage() {
  const [activeTab, setActiveTab] = useState('Breakfast');

  return (
    <div className="bg-white text-[#16202E]">
      <PageBanner
        title="Resto & Bar"
        subtitle="Freshly cooked Nigerian favourites, grilled classics, and chilled bar refreshments."
        image={IMAGES.fineDining}
        breadcrumb="Resto & Bar"
      />

      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C6A477] block mb-3">
                DINING &amp; REFRESHMENTS
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#0B1F3A] mb-6">
                Warm Hospitality at the Table
              </h2>
              <p className="text-sm sm:text-base text-[#16202E]/75 font-light leading-relaxed mb-6">
                Our Restaurant &amp; Bar serves hotel guests, Event Hall visitors, and walk-in diners at {BUSINESS_INFO.addressShort}. Enjoy hearty breakfasts, smoky Jollof rice, hot catfish pepper soup, grilled fish, and chilled beverages.
              </p>
              <p className="text-sm text-[#16202E]/60 font-light leading-relaxed mb-8">
                Note: The menu items and Naira rates below are editable sample selections illustrating our Nigerian &amp; continental dining direction.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-6 border-t border-[#0B1F3A]/10">
                <div className="flex items-start gap-3">
                  <UtensilsCrossed className="w-5 h-5 text-[#C6A477] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-serif text-xl font-medium text-[#0B1F3A]">All-Day Kitchen</h3>
                    <p className="text-xs text-[#16202E]/65 mt-1">
                      07:00 AM – 10:30 PM Daily
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Wine className="w-5 h-5 text-[#C6A477] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-serif text-xl font-medium text-[#0B1F3A]">Bar &amp; Lounge</h3>
                    <p className="text-xs text-[#16202E]/65 mt-1">
                      11:00 AM – 11:30 PM Daily
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="aspect-[4/3] overflow-hidden bg-[#F8F7F4] col-span-2">
                <SafeImage
                  src={IMAGES.fineDining}
                  alt="Restaurant & Bar dining room"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] overflow-hidden bg-[#F8F7F4]">
                <SafeImage
                  src={IMAGES.guestsLounge}
                  alt="Guests enjoying refreshments"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] overflow-hidden bg-[#0B1F3A]">
                <SafeImage
                  src={IMAGES.flyer}
                  alt="Aritees Global Concept Hotel & Event Center compound"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sample Menu */}
      <section className="py-20 lg:py-24 bg-[#F8F7F4]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C6A477] block mb-3">
              SAMPLE MENU (EDITABLE)
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#0B1F3A] mb-6">
              Kitchen &amp; Bar Selections
            </h2>

            <div className="inline-flex flex-wrap justify-center gap-2" role="tablist" aria-label="Menu categories">
              {MENU_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors whitespace-nowrap ${
                    activeTab === tab
                      ? 'bg-[#0B1F3A] text-white'
                      : 'bg-white text-[#0B1F3A]/80 border border-[#0B1F3A]/10 hover:border-[#C6A477]'
                  }`}
                >
                  {tab === 'Drinks' ? 'Drinks & Refreshments' : tab}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white border border-[#0B1F3A]/10 p-7 sm:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
              {SAMPLE_MENU[activeTab].map((dish) => (
                <div key={dish.name} className="pb-6 border-b border-[#0B1F3A]/10">
                  <div className="flex items-baseline justify-between gap-4 mb-2">
                    <h3 className="font-serif text-2xl font-medium text-[#0B1F3A]">{dish.name}</h3>
                    <span className="font-serif text-xl font-semibold text-[#C6A477] shrink-0 tabular-nums">
                      {dish.price}
                    </span>
                  </div>
                  <p className="text-sm text-[#16202E]/70 font-light leading-relaxed">
                    {dish.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-[#0B1F3A]/10 flex flex-col sm:flex-row items-center justify-between gap-5">
              <div className="flex items-center gap-2.5 text-xs text-[#16202E]/70">
                <Clock className="w-4 h-4 text-[#C6A477]" />
                <span>Event catering &amp; group dining enquiries available on {BUSINESS_INFO.phonePairFlyer}.</span>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={`${BUSINESS_INFO.whatsappUrl}?text=${encodeURIComponent(
                    'Hello Aritees Global Concept, I would like to enquire about dining / reserving a table at the Resto & Bar.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#C6A477] hover:bg-[#A88454] text-white text-xs font-semibold uppercase tracking-[0.18em] transition-colors whitespace-nowrap"
                >
                  <span>RESERVE A TABLE</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  to="/contact"
                  className="px-6 py-3.5 border border-[#0B1F3A]/25 text-[#0B1F3A] text-xs font-semibold uppercase tracking-[0.18em] hover:border-[#0B1F3A] transition-colors whitespace-nowrap"
                >
                  CONTACT DESK
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
