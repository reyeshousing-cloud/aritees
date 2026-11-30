import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Users, ChevronDown, Minus, Plus } from 'lucide-react';

function getDefaultDates() {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const threeDays = new Date(today);
  threeDays.setDate(today.getDate() + 3);
  return {
    todayStr: today.toISOString().split('T')[0],
    checkInDefault: tomorrow.toISOString().split('T')[0],
    checkOutDefault: threeDays.toISOString().split('T')[0],
  };
}

export default function BookingBar() {
  const navigate = useNavigate();
  const { todayStr, checkInDefault, checkOutDefault } = getDefaultDates();

  const [checkIn, setCheckIn] = useState(checkInDefault);
  const [checkOut, setCheckOut] = useState(checkOutDefault);
  const [rooms, setRooms] = useState(1);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [guestsOpen, setGuestsOpen] = useState(false);

  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setGuestsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCheckInChange = (val) => {
    setCheckIn(val);
    if (val >= checkOut) {
      const nextDay = new Date(val);
      nextDay.setDate(nextDay.getDate() + 1);
      setCheckOut(nextDay.toISOString().split('T')[0]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams({
      checkIn,
      checkOut,
      rooms: String(rooms),
      adults: String(adults),
      children: String(children),
    });
    navigate(`/booking?${params.toString()}`);
  };

  return (
    <div className="relative z-30 max-w-6xl mx-auto px-4 sm:px-6 -mt-12 md:-mt-14">
      <form
        onSubmit={handleSubmit}
        className="bg-[#0B1F3A] text-white border border-[#C6A477]/35 shadow-2xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 items-stretch"
      >
        {/* Check In */}
        <div className="lg:col-span-3 px-6 py-5 border-b md:border-b-0 md:border-r border-white/10 flex flex-col justify-center">
          <label
            htmlFor="hero-check-in"
            className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#D4AF37] mb-2 flex items-center gap-2"
          >
            <Calendar className="w-3.5 h-3.5" />
            CHECK IN
          </label>
          <input
            id="hero-check-in"
            type="date"
            min={todayStr}
            value={checkIn}
            onChange={(e) => handleCheckInChange(e.target.value)}
            required
            className="dark-date-input bg-transparent text-white text-sm font-normal focus:outline-none w-full tabular-nums"
          />
        </div>

        {/* Check Out */}
        <div className="lg:col-span-3 px-6 py-5 border-b md:border-b-0 lg:border-r border-white/10 flex flex-col justify-center">
          <label
            htmlFor="hero-check-out"
            className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#D4AF37] mb-2 flex items-center gap-2"
          >
            <Calendar className="w-3.5 h-3.5" />
            CHECK OUT
          </label>
          <input
            id="hero-check-out"
            type="date"
            min={checkIn}
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            required
            className="dark-date-input bg-transparent text-white text-sm font-normal focus:outline-none w-full tabular-nums"
          />
        </div>

        {/* Rooms & Guests */}
        <div
          ref={dropdownRef}
          className="relative lg:col-span-3 px-6 py-5 border-b md:border-b-0 md:border-r border-white/10 flex flex-col justify-center"
        >
          <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#D4AF37] mb-2 flex items-center gap-2">
            <Users className="w-3.5 h-3.5" />
            ROOMS &amp; GUESTS
          </span>
          <button
            type="button"
            onClick={() => setGuestsOpen((prev) => !prev)}
            className="flex items-center justify-between text-left text-sm text-white focus:outline-none w-full py-0.5"
            aria-expanded={guestsOpen}
          >
            <span className="tabular-nums truncate">
              {rooms} {rooms === 1 ? 'Room' : 'Rooms'}, {adults} {adults === 1 ? 'Adult' : 'Adults'}
              {children > 0 ? `, ${children} ${children === 1 ? 'Child' : 'Children'}` : ''}
            </span>
            <ChevronDown
              className={`w-4 h-4 text-[#D4AF37] shrink-0 ml-2 transition-transform duration-200 ${
                guestsOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {guestsOpen && (
            <div className="absolute left-0 right-0 top-full mt-0.5 bg-[#10294D] border border-[#C6A477]/35 shadow-2xl p-5 z-40 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-white">Rooms</p>
                  <p className="text-xs text-white/55">Rooms needed</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setRooms((r) => Math.max(1, r - 1))}
                    aria-label="Decrease rooms"
                    className="w-8 h-8 border border-white/20 flex items-center justify-center hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-5 text-center text-sm tabular-nums">{rooms}</span>
                  <button
                    type="button"
                    onClick={() => setRooms((r) => Math.min(10, r + 1))}
                    aria-label="Increase rooms"
                    className="w-8 h-8 border border-white/20 flex items-center justify-center hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-white">Adults</p>
                  <p className="text-xs text-white/55">Ages 13 or above</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setAdults((a) => Math.max(1, a - 1))}
                    aria-label="Decrease adults"
                    className="w-8 h-8 border border-white/20 flex items-center justify-center hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-5 text-center text-sm tabular-nums">{adults}</span>
                  <button
                    type="button"
                    onClick={() => setAdults((a) => Math.min(12, a + 1))}
                    aria-label="Increase adults"
                    className="w-8 h-8 border border-white/20 flex items-center justify-center hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-white">Children</p>
                  <p className="text-xs text-white/55">Ages 0 – 12</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setChildren((c) => Math.max(0, c - 1))}
                    aria-label="Decrease children"
                    className="w-8 h-8 border border-white/20 flex items-center justify-center hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-5 text-center text-sm tabular-nums">{children}</span>
                  <button
                    type="button"
                    onClick={() => setChildren((c) => Math.min(8, c + 1))}
                    aria-label="Increase children"
                    className="w-8 h-8 border border-white/20 flex items-center justify-center hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setGuestsOpen(false)}
                className="w-full py-2 text-xs uppercase tracking-[0.18em] bg-[#C6A477] text-white hover:bg-[#A88454] transition-colors"
              >
                Apply Selection
              </button>
            </div>
          )}
        </div>

        {/* Check Availability CTA */}
        <div className="lg:col-span-3 flex">
          <button
            type="submit"
            className="w-full min-h-[60px] px-6 py-5 bg-[#C6A477] hover:bg-[#A88454] text-white text-xs font-semibold uppercase tracking-[0.22em] transition-colors duration-200 flex items-center justify-center whitespace-nowrap"
          >
            CHECK AVAILABILITY
          </button>
        </div>
      </form>
    </div>
  );
}
