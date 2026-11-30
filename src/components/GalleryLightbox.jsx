import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import SafeImage from './SafeImage.jsx';

export default function GalleryLightbox({ items, activeIndex, onClose, onNavigate }) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const currentItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
      if (e.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % items.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && currentItem && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] bg-black/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={currentItem.title}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 w-11 h-11 border border-white/25 text-white hover:border-[#C6A477] hover:text-[#C6A477] flex items-center justify-center transition-colors z-10"
          >
            <X className="w-5 h-5" />
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((activeIndex - 1 + items.length) % items.length);
                }}
                aria-label="Previous image"
                className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-11 h-11 border border-white/25 bg-black/40 text-white hover:border-[#C6A477] hover:text-[#C6A477] flex items-center justify-center transition-colors z-10"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((activeIndex + 1) % items.length);
                }}
                aria-label="Next image"
                className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-11 h-11 border border-white/25 bg-black/40 text-white hover:border-[#C6A477] hover:text-[#C6A477] flex items-center justify-center transition-colors z-10"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <motion.div
            key={currentItem.id}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full flex flex-col items-center"
          >
            <div className="w-full max-h-[75vh] overflow-hidden bg-[#181818]">
              <SafeImage
                src={currentItem.image}
                alt={currentItem.title}
                className="w-full h-full max-h-[75vh] object-contain mx-auto"
              />
            </div>

            <div className="mt-4 text-center max-w-2xl">
              <p className="text-xs uppercase tracking-[0.2em] text-[#C6A477]">
                {currentItem.category} · {activeIndex + 1} / {items.length}
              </p>
              <h3 className="font-serif text-2xl text-white mt-1">{currentItem.title}</h3>
              {currentItem.caption && (
                <p className="text-sm text-white/70 mt-1 font-light">{currentItem.caption}</p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
