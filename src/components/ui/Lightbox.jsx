import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

/**
 * Modal lightbox for displaying full-size certificate images.
 * Closes on backdrop click, ESC key, or close button.
 */
export default function Lightbox({ isOpen, onClose, imageSrc, title }) {
  // Close on ESC key
  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handler);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="lightbox-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(0, 0, 0, 0.85)',
            backdropFilter: 'blur(8px)',
            padding: '2rem',
            cursor: 'pointer',
          }}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              maxWidth: '90vw',
              maxHeight: '85vh',
              cursor: 'default',
            }}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              aria-label="Close lightbox"
              style={{
                position: 'absolute',
                top: '-3rem',
                right: 0,
                background: 'rgba(255,255,255,0.15)',
                border: 'none',
                borderRadius: '50%',
                width: '44px',
                height: '44px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: '#fff',
                transition: 'background 0.2s',
              }}
              onMouseEnter={(e) => (e.target.style.background = 'rgba(255,255,255,0.25)')}
              onMouseLeave={(e) => (e.target.style.background = 'rgba(255,255,255,0.15)')}
            >
              <X size={22} />
            </button>

            <img
              src={imageSrc}
              alt={title || 'Certificate'}
              style={{
                maxWidth: '100%',
                maxHeight: '80vh',
                borderRadius: '0.75rem',
                objectFit: 'contain',
              }}
            />

            {title && (
              <p
                style={{
                  textAlign: 'center',
                  color: '#fff',
                  marginTop: '1rem',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 600,
                  fontSize: '1.05rem',
                }}
              >
                {title}
              </p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
