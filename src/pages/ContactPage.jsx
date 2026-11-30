import { useState } from 'react';
import { Phone, MessageCircle, MapPin, Clock, CheckCircle2, Send } from 'lucide-react';
import PageBanner from '../components/PageBanner.jsx';
import { BUSINESS_INFO, IMAGES } from '../data/hotelData.js';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) nextErrors.subject = 'Please enter a subject.';
    if (formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const whatsappDirectLink = `${BUSINESS_INFO.whatsappUrl}?text=${encodeURIComponent(
    `Hello ${BUSINESS_INFO.name} (${BUSINESS_INFO.subtitle}),\n\nName: ${
      formData.name || 'Guest'
    }\nSubject: ${formData.subject || 'General Enquiry'}\nMessage: ${
      formData.message || 'I would like to make an enquiry.'
    }`
  )}`;

  return (
    <div className="bg-white text-[#16202E]">
      <PageBanner
        title="Contact & Directions"
        subtitle="Adaba Along Apete Akufo Road, Orisun Area — Call 08033333736 or 08054585809."
        image={IMAGES.flyer}
        breadcrumb="Contact"
      />

      <section className="py-20 lg:py-24 bg-[#F8F7F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left 5 Cols */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C6A477] block mb-3">
                  DIRECT CONCIERGE
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#0B1F3A] mb-4">
                  Visit or Call Our Team
                </h2>
                <p className="text-sm text-[#16202E]/75 font-light leading-relaxed">
                  Reach our reception and event booking desk directly by telephone, WhatsApp, or visit us at our Orisun Area compound.
                </p>
              </div>

              <div className="bg-white border border-[#0B1F3A]/10 p-7 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#F8F7F4] border border-[#0B1F3A]/10 flex items-center justify-center text-[#C6A477] shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.18em] text-[#16202E]/55">
                      Location
                    </span>
                    <p className="text-sm font-medium text-[#0B1F3A] leading-relaxed mt-0.5">
                      {BUSINESS_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#F8F7F4] border border-[#0B1F3A]/10 flex items-center justify-center text-[#C6A477] shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.18em] text-[#16202E]/55">
                      Phone Numbers
                    </span>
                    <div className="flex flex-col gap-1 mt-1 tabular-nums">
                      <a
                        href={`tel:${BUSINESS_INFO.phoneRawPrimary}`}
                        className="text-base font-medium text-[#0B1F3A] hover:text-[#C6A477] transition-colors"
                      >
                        {BUSINESS_INFO.phoneDisplayPrimary} (08033333736)
                      </a>
                      <a
                        href={`tel:${BUSINESS_INFO.phoneRawSecondary}`}
                        className="text-base font-medium text-[#0B1F3A] hover:text-[#C6A477] transition-colors"
                      >
                        {BUSINESS_INFO.phoneDisplaySecondary} (08054585809)
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#F8F7F4] border border-[#0B1F3A]/10 flex items-center justify-center text-[#C6A477] shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.18em] text-[#16202E]/55">
                      Reception &amp; Event Inspections
                    </span>
                    <p className="text-sm text-[#16202E]/80">Open 24 Hours Daily for Guests</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#0B1F3A]/10">
                  <a
                    href={BUSINESS_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 bg-[#0B1F3A] hover:bg-[#C6A477] text-white text-xs font-semibold uppercase tracking-[0.2em] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>CHAT ON WHATSAPP (08054585809)</span>
                  </a>
                </div>
              </div>

              {/* Directions Card */}
              <div className="bg-[#0B1F3A] text-white p-8">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] block mb-2">
                  DIRECTIONS
                </span>
                <h3 className="font-serif text-2xl font-medium mb-2">
                  Adaba Along Apete Akufo Road
                </h3>
                <p className="text-xs text-white/75 leading-relaxed">
                  Located in Orisun Area along Apete–Akufo Road with gated compound entry and ample parking for guests and event attendees. Call {BUSINESS_INFO.phonePairFlyer} for live directional guidance.
                </p>
              </div>
            </div>

            {/* Right 7 Cols: Contact Form */}
            <div className="lg:col-span-7">
              <div className="bg-white border border-[#0B1F3A]/10 p-8 sm:p-12">
                <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C6A477] block mb-2">
                  SEND AN ENQUIRY
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#0B1F3A] mb-8">
                  Room, Dining, or Event Hall Enquiry
                </h2>

                {submitted ? (
                  <div className="p-8 bg-[#F8F7F4] border border-[#C6A477]/45 space-y-5">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-[#C6A477] shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-serif text-2xl font-medium text-[#0B1F3A]">
                          Enquiry Prepared Successfully
                        </h3>
                        <p className="text-sm text-[#16202E]/75 mt-1 leading-relaxed">
                          Thank you, {formData.name}. Click below to send your enquiry directly to our WhatsApp reservations desk for an immediate response, or call {BUSINESS_INFO.phonePairFlyer}.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3 pt-2">
                      <a
                        href={whatsappDirectLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#C6A477] hover:bg-[#A88454] text-white text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>SEND VIA WHATSAPP</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setFormData({ name: '', email: '', subject: '', message: '' });
                        }}
                        className="px-6 py-3.5 border border-[#0B1F3A]/25 text-xs font-semibold uppercase tracking-[0.18em] hover:border-[#0B1F3A] transition-colors"
                      >
                        NEW MESSAGE
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1F3A]/85 mb-2"
                        >
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Enter your name"
                          className={`w-full px-4 py-3.5 bg-[#F8F7F4] border text-sm focus:outline-none focus:border-[#C6A477] ${
                            errors.name ? 'border-red-600' : 'border-[#0B1F3A]/12'
                          }`}
                        />
                        {errors.name && (
                          <p className="text-xs text-red-600 mt-1.5">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1F3A]/85 mb-2"
                        >
                          Email Address *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="you@example.com"
                          className={`w-full px-4 py-3.5 bg-[#F8F7F4] border text-sm focus:outline-none focus:border-[#C6A477] ${
                            errors.email ? 'border-red-600' : 'border-[#0B1F3A]/12'
                          }`}
                        />
                        {errors.email && (
                          <p className="text-xs text-red-600 mt-1.5">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1F3A]/85 mb-2"
                      >
                        Subject *
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder="Room booking, Event Hall date, or Resto & Bar enquiry"
                        className={`w-full px-4 py-3.5 bg-[#F8F7F4] border text-sm focus:outline-none focus:border-[#C6A477] ${
                          errors.subject ? 'border-red-600' : 'border-[#0B1F3A]/12'
                        }`}
                      />
                      {errors.subject && (
                        <p className="text-xs text-red-600 mt-1.5">{errors.subject}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1F3A]/85 mb-2"
                      >
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Share your preferred dates, event size, or room preferences..."
                        className={`w-full px-4 py-3.5 bg-[#F8F7F4] border text-sm focus:outline-none focus:border-[#C6A477] resize-y ${
                          errors.message ? 'border-red-600' : 'border-[#0B1F3A]/12'
                        }`}
                      />
                      {errors.message && (
                        <p className="text-xs text-red-600 mt-1.5">{errors.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#C6A477] hover:bg-[#A88454] text-white text-xs font-semibold uppercase tracking-[0.2em] transition-colors"
                    >
                      <Send className="w-4 h-4" />
                      <span>SUBMIT ENQUIRY</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
