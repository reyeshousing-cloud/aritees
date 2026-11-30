import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Users,
  Maximize2,
  Eye,
  Check,
  Calendar,
} from 'lucide-react';
import SafeImage from '../components/SafeImage.jsx';
import { ROOMS, BUSINESS_INFO, formatNaira } from '../data/hotelData.js';

function getInitialDates() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const threeDays = new Date();
  threeDays.setDate(threeDays.getDate() + 3);
  return {
    today: new Date().toISOString().split('T')[0],
    inDate: tomorrow.toISOString().split('T')[0],
    outDate: threeDays.toISOString().split('T')[0],
  };
}

export default function RoomDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const room = ROOMS.find((item) => item.id === id) || ROOMS[0];

  const [activePhoto, setActivePhoto] = useState(room.gallery[0]);
  const { today, inDate, outDate } = getInitialDates();
  const [checkIn, setCheckIn] = useState(inDate);
  const [checkOut, setCheckOut] = useState(outDate);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);

  useEffect(() => {
    setActivePhoto(room.gallery[0]);
  }, [room]);

  const nights = Math.max(
    1,
    Math.round((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)) || 1
  );

  const handleCheckInChange = (val) => {
    setCheckIn(val);
    if (val >= checkOut) {
      const next = new Date(val);
      next.setDate(next.getDate() + 1);
      setCheckOut(next.toISOString().split('T')[0]);
    }
  };

  const handleProceedToBooking = (e) => {
    e.preventDefault();
    const params = new URLSearchParams({
      room: room.id,
      checkIn,
      checkOut,
      rooms: '1',
      adults: String(adults),
      children: String(children),
    });
    navigate(`/booking?${params.toString()}`);
  };

  const similarRooms = ROOMS.filter((item) => item.id !== room.id).slice(0, 3);

  return (
    <div className="bg-white text-[#16202E] pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14">
        <div className="flex items-center justify-between gap-4 mb-8">
          <Link
            to="/rooms"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B1F3A]/75 hover:text-[#C6A477] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Rooms</span>
          </Link>

          <span className="text-xs uppercase tracking-[0.2em] text-[#C6A477] font-semibold">
            {room.category}
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#0B1F3A]/10 mb-10">
          <div>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#0B1F3A]">
              {room.name}
            </h1>
            <p className="text-sm text-[#16202E]/65 mt-2">
              {room.view} · {room.bedConfig} · {room.sizeSqm} m²
            </p>
          </div>
          <div className="md:text-right">
            <span className="block text-[11px] uppercase tracking-[0.18em] text-[#C6A477]">
              {room.priceNote}
            </span>
            <span className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B1F3A] tabular-nums">
              {formatNaira(room.samplePrice)}
            </span>
            <span className="text-xs text-[#16202E]/60 ml-1">/ night</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8">
            <div className="aspect-[16/10] overflow-hidden bg-[#0B1F3A] mb-4">
              <SafeImage
                src={activePhoto}
                alt={room.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 mb-10">
              {room.gallery.map((imgUrl, idx) => (
                <button
                  key={`${room.id}-thumb-${idx}`}
                  type="button"
                  onClick={() => setActivePhoto(imgUrl)}
                  className={`aspect-[4/3] overflow-hidden border-2 transition-all ${
                    activePhoto === imgUrl
                      ? 'border-[#C6A477] opacity-100'
                      : 'border-transparent opacity-65 hover:opacity-100'
                  }`}
                >
                  <SafeImage
                    src={imgUrl}
                    alt={`${room.name} view ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 p-6 bg-[#F8F7F4] border border-[#0B1F3A]/8 mb-10">
              <div>
                <BedDouble className="w-5 h-5 text-[#C6A477] mb-2" />
                <span className="block text-[11px] uppercase tracking-widest text-[#16202E]/50">
                  Bed Configuration
                </span>
                <span className="text-sm font-medium text-[#0B1F3A]">{room.bedConfig}</span>
              </div>
              <div>
                <Users className="w-5 h-5 text-[#C6A477] mb-2" />
                <span className="block text-[11px] uppercase tracking-widest text-[#16202E]/50">
                  Guest Capacity
                </span>
                <span className="text-sm font-medium text-[#0B1F3A] tabular-nums">
                  {room.capacity.adults} Adults, {room.capacity.children} Child
                </span>
              </div>
              <div>
                <Maximize2 className="w-5 h-5 text-[#C6A477] mb-2" />
                <span className="block text-[11px] uppercase tracking-widest text-[#16202E]/50">
                  Room Size
                </span>
                <span className="text-sm font-medium text-[#0B1F3A] tabular-nums">
                  {room.sizeSqm} m²
                </span>
              </div>
              <div>
                <Eye className="w-5 h-5 text-[#C6A477] mb-2" />
                <span className="block text-[11px] uppercase tracking-widest text-[#16202E]/50">
                  Outlook
                </span>
                <span className="text-sm font-medium text-[#0B1F3A]">{room.view}</span>
              </div>
            </div>

            <div className="mb-10">
              <h2 className="font-serif text-3xl font-medium text-[#0B1F3A] mb-4">
                Room Overview
              </h2>
              <p className="text-sm sm:text-base text-[#16202E]/75 font-light leading-relaxed mb-4">
                {room.fullDescription}
              </p>
              <p className="text-sm sm:text-base text-[#16202E]/75 font-light leading-relaxed">
                Located within our secure compound at {BUSINESS_INFO.addressShort}, every room reservation enjoys free Wi-Fi, ample gated parking, and convenient access to our Restaurant &amp; Bar.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-3xl font-medium text-[#0B1F3A] mb-5">
                In-Room Amenities
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {room.amenities.map((amenity) => (
                  <div
                    key={amenity}
                    className="flex items-center gap-3 p-4 bg-[#F8F7F4] border border-[#0B1F3A]/6 text-sm text-[#0B1F3A]/85"
                  >
                    <Check className="w-4 h-4 text-[#C6A477] shrink-0" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="bg-[#0B1F3A] text-white p-7 sm:p-8 sticky top-28 border border-[#C6A477]/30">
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#D4AF37] block mb-2">
                RESERVE THIS ROOM
              </span>
              <h3 className="font-serif text-2xl font-medium text-white mb-6">
                Plan Your Stay Dates
              </h3>

              <form onSubmit={handleProceedToBooking} className="space-y-5">
                <div>
                  <label
                    htmlFor="detail-check-in"
                    className="block text-[11px] uppercase tracking-[0.18em] text-white/70 mb-2"
                  >
                    Check-In Date
                  </label>
                  <div className="relative flex items-center border border-white/20 px-4 py-3">
                    <Calendar className="w-4 h-4 text-[#D4AF37] mr-3 shrink-0" />
                    <input
                      id="detail-check-in"
                      type="date"
                      min={today}
                      value={checkIn}
                      onChange={(e) => handleCheckInChange(e.target.value)}
                      required
                      className="dark-date-input bg-transparent text-sm text-white w-full focus:outline-none tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="detail-check-out"
                    className="block text-[11px] uppercase tracking-[0.18em] text-white/70 mb-2"
                  >
                    Check-Out Date
                  </label>
                  <div className="relative flex items-center border border-white/20 px-4 py-3">
                    <Calendar className="w-4 h-4 text-[#D4AF37] mr-3 shrink-0" />
                    <input
                      id="detail-check-out"
                      type="date"
                      min={checkIn}
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      required
                      className="dark-date-input bg-transparent text-sm text-white w-full focus:outline-none tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="detail-adults"
                      className="block text-[11px] uppercase tracking-[0.18em] text-white/70 mb-2"
                    >
                      Adults
                    </label>
                    <select
                      id="detail-adults"
                      value={adults}
                      onChange={(e) => setAdults(Number(e.target.value))}
                      className="w-full bg-[#10294D] border border-white/20 px-3 py-3 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                    >
                      {[1, 2, 3, 4].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'Adult' : 'Adults'}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="detail-children"
                      className="block text-[11px] uppercase tracking-[0.18em] text-white/70 mb-2"
                    >
                      Children
                    </label>
                    <select
                      id="detail-children"
                      value={children}
                      onChange={(e) => setChildren(Number(e.target.value))}
                      className="w-full bg-[#10294D] border border-white/20 px-3 py-3 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                    >
                      {[0, 1, 2, 3].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'Child' : 'Children'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/15 space-y-2 text-sm">
                  <div className="flex items-center justify-between text-white/80">
                    <span>
                      {formatNaira(room.samplePrice)} × {nights} {nights === 1 ? 'night' : 'nights'}
                    </span>
                    <span className="tabular-nums font-medium text-white">
                      {formatNaira(room.samplePrice * nights)}
                    </span>
                  </div>
                  <p className="text-[11px] text-white/55">
                    Sample estimate. Confirm directly via WhatsApp or call {BUSINESS_INFO.phonePairFlyer}.
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 px-6 bg-[#C6A477] hover:bg-[#A88454] text-white text-xs font-semibold uppercase tracking-[0.2em] transition-colors flex items-center justify-center gap-2"
                >
                  <span>PROCEED TO RESERVATION</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-16 border-t border-[#0B1F3A]/10">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C6A477] block mb-2">
                EXPLORE FURTHER
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#0B1F3A]">
                Similar Rooms &amp; Suites
              </h2>
            </div>
            <Link
              to="/rooms"
              className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0B1F3A] hover:text-[#C6A477] transition-colors"
            >
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {similarRooms.map((item) => (
              <article key={item.id} className="bg-[#F8F7F4] border border-[#0B1F3A]/8 flex flex-col justify-between">
                <Link to={`/rooms/${item.id}`} className="block aspect-[4/3] overflow-hidden">
                  <SafeImage
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </Link>
                <div className="p-6">
                  <h3 className="font-serif text-2xl font-medium text-[#0B1F3A] mb-2">
                    <Link to={`/rooms/${item.id}`} className="hover:text-[#C6A477] transition-colors">
                      {item.name}
                    </Link>
                  </h3>
                  <p className="text-xs text-[#16202E]/70 mb-4">{item.shortDescription}</p>
                  <div className="flex items-center justify-between pt-3 border-t border-[#0B1F3A]/10">
                    <span className="font-serif text-xl font-semibold text-[#0B1F3A] tabular-nums">
                      {formatNaira(item.samplePrice)}
                      <span className="text-xs font-sans font-normal text-[#16202E]/60"> / night</span>
                    </span>
                    <Link
                      to={`/rooms/${item.id}`}
                      className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C6A477] hover:text-[#0B1F3A]"
                    >
                      Details →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
