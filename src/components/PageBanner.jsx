import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import SafeImage from './SafeImage.jsx';

export default function PageBanner({ title, subtitle, image, breadcrumb }) {
  return (
    <section className="relative h-[360px] md:h-[420px] w-full overflow-hidden bg-[#0B1F3A]">
      <SafeImage
        src={image}
        alt={title}
        className="w-full h-full object-cover object-center"
        fallbackTitle={title}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B1F3A]/85 via-[#0B1F3A]/70 to-[#0B1F3A]/90" />

      <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col items-center justify-center text-center pt-16">
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-white/80 mb-4"
        >
          <Link to="/" className="hover:text-[#D4AF37] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span className="text-[#D4AF37]">{breadcrumb || title}</span>
        </motion.nav>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium text-white tracking-tight"
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-4 max-w-2xl text-sm sm:text-base text-white/85 font-light leading-relaxed"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
