export default function BrandLogo({ lightText = true, compact = false }) {
  return (
    <div className="inline-flex items-center gap-3 shrink-0 whitespace-nowrap">
      {/* Stylized Gold "A" Monogram inspired by the official flyer */}
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={compact ? 'w-8 h-8 shrink-0' : 'w-9 h-9 sm:w-10 sm:h-10 shrink-0'}
        aria-hidden="true"
      >
        <path
          d="M24 5L9 41H15.5L24 19.5L32.5 41H39L24 5Z"
          fill="url(#ariteesGoldGrad)"
        />
        <path
          d="M11 33.5C18.5 27.5 28.5 25 40 26.5C31 28.8 20.5 32 11 38V33.5Z"
          fill="url(#ariteesGoldGrad)"
        />
        <defs>
          <linearGradient id="ariteesGoldGrad" x1="9" y1="5" x2="40" y2="41" gradientUnits="userSpaceOnUse">
            <stop stopColor="#E6C77A" />
            <stop offset="0.5" stopColor="#C6A477" />
            <stop offset="1" stopColor="#9E7B47" />
          </linearGradient>
        </defs>
      </svg>

      <div className="flex flex-col">
        <span
          className={`font-serif text-base sm:text-lg font-semibold tracking-[0.14em] leading-tight transition-colors ${
            lightText ? 'text-white' : 'text-[#0B1F3A]'
          }`}
        >
          ARITEES GLOBAL CONCEPT
        </span>
        <span
          className={`text-[9px] sm:text-[10px] tracking-[0.28em] uppercase mt-0.5 transition-colors ${
            lightText ? 'text-[#D4AF37]' : 'text-[#A88454]'
          }`}
        >
          HOTEL &amp; EVENT CENTER
        </span>
      </div>
    </div>
  );
}
