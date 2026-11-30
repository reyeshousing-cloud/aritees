import { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  MessageCircle,
  BedDouble,
  Building2,
  Users,
  Info,
} from 'lucide-react';
import PageBanner from '../components/PageBanner.jsx';
import SafeImage from '../components/SafeImage.jsx';
import { ROOMS, IMAGES, BUSINESS_INFO, formatNaira } from '../data/hotelData.js';

function getFallbackDates() {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const threeDays = new Date(today);
  threeDays.setDate(today.getDate() + 3);
  return {
    todayStr: today.toISOString().split('T')[0],
    inStr: tomorrow.toISOString().split('T')[0],
    outStr: threeDays.toISOString().split('T')[0],
  };
}

export default function BookingPage() {
  const [searchParams] = useSearchParams();
  const { todayStr, inStr, outStr } = getFallbackDates();

  const initialType = searchParams.get('type') === 'event' ? 'event' : 'room';
  const initialRoomId = searchParams.get('room');
  const validInitialRoom = ROOMS.some((r) => r.id === initialRoomId)
    ? initialRoomId
    : ROOMS[1].id;

  const [enquiryType, setEnquiryType] = useState(initialType);
  const [selectedRoomId, setSelectedRoomId] = useState(validInitialRoom);
  const [checkIn, setCheckIn] = useState(searchParams.get('checkIn') || inStr);
  const [checkOut, setCheckOut] = useState(searchParams.get('checkOut') || outStr);
  const [roomsCount, setRoomsCount] = useState(Number(searchParams.get('rooms')) || 1);
  const [adults, setAdults] = useState(Number(searchParams.get('adults')) || 2);
  const [children, setChildren] = useState(Number(searchParams.get('children')) || 0);

  // Event-specific fields
  const [eventType, setEventType] = useState('Wedding Reception');
  const [eventDate, setEventDate] = useState(inStr);
  const [expectedGuests, setExpectedGuests] = useState('150 - 300 Guests');

  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [errors, setErrors] = useState({});
  const [submittedEnquiryUrl, setSubmittedEnquiryUrl] = useState('');

  const selectedRoom = useMemo(
    () => ROOMS.find((r) => r.id === selectedRoomId) || ROOMS[0],
    [selectedRoomId]
  );

  const nights = useMemo(() => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  }, [checkIn, checkOut]);

  const sampleTotal = selectedRoom.samplePrice * nights * roomsCount;

  const handleCheckInChange = (val) => {
    setCheckIn(val);
    if (val >= checkOut) {
      const next = new Date(val);
      next.setDate(next.getDate() + 1);
      setCheckOut(next.toISOString().split('T')[0]);
    }
  };

  const buildWhatsAppUrl = () => {
    if (enquiryType === 'event') {
      const message = [
        `Hello ${BUSINESS_INFO.name} (${BUSINESS_INFO.subtitle}),`,
        `I would like to enquire about booking the Event Center & Hall:`,
        ``,
        `Event Type: ${eventType}`,
        `Preferred Event Date: ${eventDate}`,
        `Expected Attendance: ${expectedGuests}`,
        ``,
        `Contact Name: ${guestName.trim()}`,
        `Email: ${guestEmail.trim()}`,
        `Phone: ${guestPhone.trim()}`,
        specialRequests.trim() ? `Notes: ${specialRequests.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n');
      return `${BUSINESS_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`;
    }

    const message = [
      `Hello ${BUSINESS_INFO.name} (${BUSINESS_INFO.subtitle}),`,
      `I would like to make a room reservation enquiry:`,
      ``,
      `Room Type: ${selectedRoom.name}`,
      `Check-In: ${checkIn}`,
      `Check-Out: ${checkOut} (${nights} ${nights === 1 ? 'night' : 'nights'})`,
      `Rooms: ${roomsCount}`,
      `Guests: ${adults} ${adults === 1 ? 'Adult' : 'Adults'}${
        children > 0 ? `, ${children} ${children === 1 ? 'Child' : 'Children'}` : ''
      }`,
      `Sample Estimate: ${formatNaira(sampleTotal)} (pending rate & availability confirmation)`,
      ``,
      `Guest Name: ${guestName.trim()}`,
      `Email: ${guestEmail.trim()}`,
      `Phone: ${guestPhone.trim()}`,
      specialRequests.trim() ? `Special Requests: ${specialRequests.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    return `${BUSINESS_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`;
  };

  const validate = () => {
    const nextErrors = {};
    if (enquiryType === 'room') {
      if (!checkIn) nextErrors.checkIn = 'Select a check-in date.';
      if (!checkOut || checkOut <= checkIn) {
        nextErrors.checkOut = 'Check-out must be after check-in.';
      }
    } else if (!eventDate) {
      nextErrors.eventDate = 'Select a preferred event date.';
    }
    if (!guestName.trim()) nextErrors.guestName = 'Full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail.trim())) {
      nextErrors.guestEmail = 'Valid email address is required.';
    }
    if (guestPhone.trim().length < 7) {
      nextErrors.guestPhone = 'Valid phone / WhatsApp number is required.';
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
    setSubmittedEnquiryUrl(buildWhatsAppUrl());
  };

  return (
    <div className="bg-white text-[#16202E]">
      <PageBanner
        title="Reservations & Event Enquiries"
        subtitle="Book comfortable rooms or reserve our Event Center & Hall at Adaba Along Apete Akufo Road, Orisun Area."
        image={IMAGES.luxuryBedroom}
        breadcrumb="Booking"
      />

      <section className="py-16 lg:py-24 bg-[#F8F7F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left 7 Cols: Booking Form */}
            <div className="lg:col-span-7 bg-white border border-[#0B1F3A]/10 p-7 sm:p-11">
              {/* Enquiry Type Selector */}
              <div className="flex flex-wrap gap-3 pb-7 mb-7 border-b border-[#0B1F3A]/10">
                <button
                  type="button"
                  onClick={() => {
                    setEnquiryType('room');
                    setSubmittedEnquiryUrl('');
                  }}
                  className={`inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                    enquiryType === 'room'
                      ? 'bg-[#0B1F3A] text-white'
                      : 'bg-[#F8F7F4] text-[#0B1F3A]/75 hover:text-[#0B1F3A]'
                  }`}
                >
                  <BedDouble className="w-4 h-4 text-[#C6A477]" />
                  <span>Hotel Room Stay</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEnquiryType('event');
                    setSubmittedEnquiryUrl('');
                  }}
                  className={`inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                    enquiryType === 'event'
                      ? 'bg-[#0B1F3A] text-white'
                      : 'bg-[#F8F7F4] text-[#0B1F3A]/75 hover:text-[#0B1F3A]'
                  }`}
                >
                  <Building2 className="w-4 h-4 text-[#C6A477]" />
                  <span>Event Center &amp; Hall</span>
                </button>
              </div>

              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C6A477] block mb-2">
                {enquiryType === 'room' ? 'ROOM ENQUIRY' : 'EVENT VENUE ENQUIRY'}
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#0B1F3A] mb-6">
                {enquiryType === 'room' ? 'Stay & Guest Details' : 'Occasion & Contact Details'}
              </h2>

              {submittedEnquiryUrl ? (
                <div className="p-8 bg-[#F8F7F4] border border-[#C6A477]/45 space-y-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#C6A477] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#0B1F3A]">
                        Reservation Enquiry Ready
                      </h3>
                      <p className="text-sm text-[#16202E]/75 mt-2 leading-relaxed">
                        Thank you, <span className="font-medium text-[#0B1F3A]">{guestName}</span>. Your{' '}
                        {enquiryType === 'room'
                          ? `${selectedRoom.name} enquiry (${checkIn} to ${checkOut})`
                          : `${eventType} enquiry for ${eventDate}`}{' '}
                        is prepared. Click below to send it directly to our WhatsApp desk, or call {BUSINESS_INFO.phonePairFlyer}.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4">
                    <a
                      href={submittedEnquiryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#C6A477] hover:bg-[#A88454] text-white text-xs font-semibold uppercase tracking-[0.2em] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>CONFIRM VIA WHATSAPP</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setSubmittedEnquiryUrl('')}
                      className="px-6 py-4 border border-[#0B1F3A]/25 text-xs font-semibold uppercase tracking-[0.18em] hover:border-[#0B1F3A] transition-colors"
                    >
                      EDIT DETAILS
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {enquiryType === 'room' ? (
                    <>
                      <div>
                        <label
                          htmlFor="booking-room"
                          className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1F3A]/85 mb-2"
                        >
                          Select Room or Suite *
                        </label>
                        <select
                          id="booking-room"
                          value={selectedRoomId}
                          onChange={(e) => setSelectedRoomId(e.target.value)}
                          className="w-full px-4 py-3.5 bg-[#F8F7F4] border border-[#0B1F3A]/12 text-sm focus:outline-none focus:border-[#C6A477]"
                        >
                          {ROOMS.map((room) => (
                            <option key={room.id} value={room.id}>
                              {room.name} — {formatNaira(room.samplePrice)} / night ({room.priceNote})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <label
                            htmlFor="booking-check-in"
                            className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1F3A]/85 mb-2"
                          >
                            Check-In Date *
                          </label>
                          <div className="relative flex items-center bg-[#F8F7F4] border border-[#0B1F3A]/12 px-4 py-3.5">
                            <Calendar className="w-4 h-4 text-[#C6A477] mr-3 shrink-0" />
                            <input
                              id="booking-check-in"
                              type="date"
                              min={todayStr}
                              value={checkIn}
                              onChange={(e) => handleCheckInChange(e.target.value)}
                              className="bg-transparent text-sm w-full focus:outline-none tabular-nums"
                            />
                          </div>
                          {errors.checkIn && (
                            <p className="text-xs text-red-600 mt-1.5">{errors.checkIn}</p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="booking-check-out"
                            className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1F3A]/85 mb-2"
                          >
                            Check-Out Date *
                          </label>
                          <div className="relative flex items-center bg-[#F8F7F4] border border-[#0B1F3A]/12 px-4 py-3.5">
                            <Calendar className="w-4 h-4 text-[#C6A477] mr-3 shrink-0" />
                            <input
                              id="booking-check-out"
                              type="date"
                              min={checkIn}
                              value={checkOut}
                              onChange={(e) => setCheckOut(e.target.value)}
                              className="bg-transparent text-sm w-full focus:outline-none tabular-nums"
                            />
                          </div>
                          {errors.checkOut && (
                            <p className="text-xs text-red-600 mt-1.5">{errors.checkOut}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                        <div>
                          <label
                            htmlFor="booking-rooms-count"
                            className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1F3A]/85 mb-2"
                          >
                            Rooms
                          </label>
                          <select
                            id="booking-rooms-count"
                            value={roomsCount}
                            onChange={(e) => setRoomsCount(Number(e.target.value))}
                            className="w-full px-4 py-3.5 bg-[#F8F7F4] border border-[#0B1F3A]/12 text-sm focus:outline-none focus:border-[#C6A477]"
                          >
                            {[1, 2, 3, 4, 5, 8, 10].map((n) => (
                              <option key={n} value={n}>
                                {n} {n === 1 ? 'Room' : 'Rooms'}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="booking-adults"
                            className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1F3A]/85 mb-2"
                          >
                            Adults
                          </label>
                          <select
                            id="booking-adults"
                            value={adults}
                            onChange={(e) => setAdults(Number(e.target.value))}
                            className="w-full px-4 py-3.5 bg-[#F8F7F4] border border-[#0B1F3A]/12 text-sm focus:outline-none focus:border-[#C6A477]"
                          >
                            {[1, 2, 3, 4, 5, 6, 8].map((n) => (
                              <option key={n} value={n}>
                                {n} {n === 1 ? 'Adult' : 'Adults'}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="booking-children"
                            className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1F3A]/85 mb-2"
                          >
                            Children
                          </label>
                          <select
                            id="booking-children"
                            value={children}
                            onChange={(e) => setChildren(Number(e.target.value))}
                            className="w-full px-4 py-3.5 bg-[#F8F7F4] border border-[#0B1F3A]/12 text-sm focus:outline-none focus:border-[#C6A477]"
                          >
                            {[0, 1, 2, 3, 4].map((n) => (
                              <option key={n} value={n}>
                                {n} {n === 1 ? 'Child' : 'Children'}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <label
                            htmlFor="event-type"
                            className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1F3A]/85 mb-2"
                          >
                            Occasion Type *
                          </label>
                          <select
                            id="event-type"
                            value={eventType}
                            onChange={(e) => setEventType(e.target.value)}
                            className="w-full px-4 py-3.5 bg-[#F8F7F4] border border-[#0B1F3A]/12 text-sm focus:outline-none focus:border-[#C6A477]"
                          >
                            <option value="Wedding Reception">Wedding Reception</option>
                            <option value="Traditional Engagement">Traditional Engagement</option>
                            <option value="Birthday / Anniversary">Birthday / Anniversary</option>
                            <option value="Corporate Seminar / Meeting">Corporate Seminar / Meeting</option>
                            <option value="Private Celebration">Private Celebration</option>
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="event-date"
                            className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1F3A]/85 mb-2"
                          >
                            Preferred Event Date *
                          </label>
                          <div className="relative flex items-center bg-[#F8F7F4] border border-[#0B1F3A]/12 px-4 py-3.5">
                            <Calendar className="w-4 h-4 text-[#C6A477] mr-3 shrink-0" />
                            <input
                              id="event-date"
                              type="date"
                              min={todayStr}
                              value={eventDate}
                              onChange={(e) => setEventDate(e.target.value)}
                              className="bg-transparent text-sm w-full focus:outline-none tabular-nums"
                            />
                          </div>
                          {errors.eventDate && (
                            <p className="text-xs text-red-600 mt-1.5">{errors.eventDate}</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="event-guests"
                          className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1F3A]/85 mb-2"
                        >
                          Estimated Attendance
                        </label>
                        <select
                          id="event-guests"
                          value={expectedGuests}
                          onChange={(e) => setExpectedGuests(e.target.value)}
                          className="w-full px-4 py-3.5 bg-[#F8F7F4] border border-[#0B1F3A]/12 text-sm focus:outline-none focus:border-[#C6A477]"
                        >
                          <option value="Under 100 Guests">Under 100 Guests</option>
                          <option value="150 - 300 Guests">150 - 300 Guests</option>
                          <option value="300 - 500 Guests">300 - 500 Guests</option>
                          <option value="500+ Guests">500+ Guests</option>
                        </select>
                      </div>
                    </>
                  )}

                  {/* Guest Contact Info */}
                  <div className="pt-4 border-t border-[#0B1F3A]/10 space-y-6">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1F3A]/85 mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="Enter your full name"
                        className={`w-full px-4 py-3.5 bg-[#F8F7F4] border text-sm focus:outline-none focus:border-[#C6A477] ${
                          errors.guestName ? 'border-red-600' : 'border-[#0B1F3A]/12'
                        }`}
                      />
                      {errors.guestName && (
                        <p className="text-xs text-red-600 mt-1.5">{errors.guestName}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="booking-email"
                          className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1F3A]/85 mb-2"
                        >
                          Email Address *
                        </label>
                        <input
                          id="booking-email"
                          type="email"
                          value={guestEmail}
                          onChange={(e) => setGuestEmail(e.target.value)}
                          placeholder="guest@example.com"
                          className={`w-full px-4 py-3.5 bg-[#F8F7F4] border text-sm focus:outline-none focus:border-[#C6A477] ${
                            errors.guestEmail ? 'border-red-600' : 'border-[#0B1F3A]/12'
                          }`}
                        />
                        {errors.guestEmail && (
                          <p className="text-xs text-red-600 mt-1.5">{errors.guestEmail}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="booking-phone"
                          className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1F3A]/85 mb-2"
                        >
                          Phone / WhatsApp Number *
                        </label>
                        <input
                          id="booking-phone"
                          type="tel"
                          value={guestPhone}
                          onChange={(e) => setGuestPhone(e.target.value)}
                          placeholder="0803 000 0000"
                          className={`w-full px-4 py-3.5 bg-[#F8F7F4] border text-sm focus:outline-none focus:border-[#C6A477] tabular-nums ${
                            errors.guestPhone ? 'border-red-600' : 'border-[#0B1F3A]/12'
                          }`}
                        />
                        {errors.guestPhone && (
                          <p className="text-xs text-red-600 mt-1.5">{errors.guestPhone}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-requests"
                        className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1F3A]/85 mb-2"
                      >
                        Special Requests (Optional)
                      </label>
                      <textarea
                        id="booking-requests"
                        rows={3}
                        value={specialRequests}
                        onChange={(e) => setSpecialRequests(e.target.value)}
                        placeholder={
                          enquiryType === 'room'
                            ? 'Early check-in preference, airport/road arrival time, or meal requests...'
                            : 'Hall setup preferences, room blocks for guests, catering or inspection request...'
                        }
                        className="w-full px-4 py-3.5 bg-[#F8F7F4] border border-[#0B1F3A]/12 text-sm focus:outline-none focus:border-[#C6A477] resize-y"
                      />
                    </div>
                  </div>

                  <div className="p-4 bg-[#F8F7F4] border border-[#0B1F3A]/10 flex items-start gap-3 text-xs text-[#16202E]/75">
                    <Info className="w-4 h-4 text-[#C6A477] shrink-0 mt-0.5" />
                    <span>
                      No online payment is charged here. Submitting prepares your enquiry to confirm availability directly via WhatsApp ({BUSINESS_INFO.phonePairFlyer}).
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 px-8 bg-[#C6A477] hover:bg-[#A88454] text-white text-xs font-semibold uppercase tracking-[0.22em] transition-colors"
                  >
                    SUBMIT RESERVATION ENQUIRY
                  </button>
                </form>
              )}
            </div>

            {/* Right 5 Cols: Summary Card */}
            <aside className="lg:col-span-5 bg-[#0B1F3A] text-white p-7 sm:p-9 sticky top-28 border border-[#C6A477]/30">
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#D4AF37] block mb-2">
                {enquiryType === 'room' ? 'BOOKING SUMMARY' : 'VENUE SUMMARY'}
              </span>
              <h3 className="font-serif text-3xl font-medium text-white mb-6">
                {enquiryType === 'room' ? selectedRoom.name : 'Event Center & Hall'}
              </h3>

              <div className="aspect-[16/10] overflow-hidden mb-6 bg-[#07162B]">
                <SafeImage
                  src={enquiryType === 'room' ? selectedRoom.image : IMAGES.flyer}
                  alt={enquiryType === 'room' ? selectedRoom.name : 'Aritees Event Center & Hall'}
                  className="w-full h-full object-cover"
                />
              </div>

              {enquiryType === 'room' ? (
                <>
                  <div className="space-y-4 text-sm border-b border-white/15 pb-6 mb-6">
                    <div className="flex items-center justify-between">
                      <span className="text-white/65">Check-In</span>
                      <span className="tabular-nums font-medium">{checkIn}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/65">Check-Out</span>
                      <span className="tabular-nums font-medium">{checkOut}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/65">Duration</span>
                      <span className="tabular-nums font-medium">
                        {nights} {nights === 1 ? 'Night' : 'Nights'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/65 inline-flex items-center gap-1.5">
                        <BedDouble className="w-3.5 h-3.5 text-[#D4AF37]" />
                        Accommodation
                      </span>
                      <span className="tabular-nums font-medium">
                        {roomsCount} {roomsCount === 1 ? 'Room' : 'Rooms'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/65 inline-flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-[#D4AF37]" />
                        Guests
                      </span>
                      <span className="tabular-nums font-medium">
                        {adults} Adults{children > 0 ? `, ${children} Children` : ''}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2 mb-6">
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs uppercase tracking-[0.18em] text-white/70">
                        Sample Estimate
                      </span>
                      <span className="font-serif text-3xl font-semibold text-[#D4AF37] tabular-nums">
                        {formatNaira(sampleTotal)}
                      </span>
                    </div>
                    <p className="text-xs text-white/55">
                      Based on editable sample rate of {formatNaira(selectedRoom.samplePrice)} / night × {nights}{' '}
                      {nights === 1 ? 'night' : 'nights'} × {roomsCount}{' '}
                      {roomsCount === 1 ? 'room' : 'rooms'}.
                    </p>
                  </div>
                </>
              ) : (
                <div className="space-y-4 text-sm border-b border-white/15 pb-6 mb-6">
                  <div className="flex items-center justify-between">
                    <span className="text-white/65">Occasion</span>
                    <span className="font-medium">{eventType}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/65">Preferred Date</span>
                    <span className="tabular-nums font-medium">{eventDate}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/65">Attendance</span>
                    <span className="font-medium">{expectedGuests}</span>
                  </div>
                  <p className="text-xs text-white/60 pt-2 leading-relaxed">
                    Includes access to our covered Event Hall, gated compound security, and ample guest parking at {BUSINESS_INFO.addressShort}.
                  </p>
                </div>
              )}

              <div className="pt-5 border-t border-white/15 flex items-center justify-between text-xs">
                <Link
                  to={enquiryType === 'room' ? `/rooms/${selectedRoom.id}` : '/facilities'}
                  className="text-white/80 hover:text-[#D4AF37] transition-colors"
                >
                  {enquiryType === 'room' ? 'View Room Details →' : 'View All Facilities →'}
                </Link>
                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D4AF37] hover:underline"
                >
                  WhatsApp Concierge
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
