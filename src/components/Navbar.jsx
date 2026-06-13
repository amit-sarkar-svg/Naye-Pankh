import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, Heart } from 'lucide-react';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Programs', to: '/programs' },
  { label: 'Certificates', to: '/certificates' },
  { label: 'Media', to: '/media' },
  { label: 'Volunteer', to: '/volunteer' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  // On non-home pages the nav always shows with background
  const showBg = scrolled || !isHome;
  const textColor = showBg ? 'var(--text-primary)' : '#fff';

  return (
    <>
      <nav
        id="main-nav"
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
          padding: scrolled ? '0.5rem 0' : '1rem 0',
          background: showBg ? 'var(--nav-bg)' : 'transparent',
          backdropFilter: showBg ? 'blur(16px)' : 'none',
          WebkitBackdropFilter: showBg ? 'blur(16px)' : 'none',
          borderBottom: showBg ? '1px solid var(--border)' : 'none',
          transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', color: textColor, transition: 'color 0.3s' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'linear-gradient(135deg, #E87722, #F5A623)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', flexShrink: 0 }}>🪶</div>
            <div style={{ lineHeight: 1.15 }}>
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '1.15rem', display: 'block' }}>NayePankh</span>
              <span className="devanagari" style={{ fontSize: '0.7rem', opacity: 0.8, fontWeight: 600 }}>नये पंख फाउंडेशन</span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }} className="nav-desktop">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                style={{
                  textDecoration: 'none',
                  color: location.pathname === link.to ? 'var(--accent)' : textColor,
                  fontWeight: location.pathname === link.to ? 700 : 500,
                  fontSize: '0.88rem',
                  transition: 'color 0.3s, opacity 0.3s',
                  opacity: location.pathname === link.to ? 1 : 0.9,
                }}
                onMouseEnter={(e) => { e.target.style.opacity = '1'; e.target.style.color = 'var(--accent)'; }}
                onMouseLeave={(e) => { e.target.style.opacity = location.pathname === link.to ? '1' : '0.9'; e.target.style.color = location.pathname === link.to ? 'var(--accent)' : textColor; }}
              >
                {link.label}
              </Link>
            ))}

            {/* Dark Mode Toggle */}
            <button onClick={toggleTheme} aria-label="Toggle dark mode" style={{ background: 'none', border: '2px solid', borderColor: showBg ? 'var(--border)' : 'rgba(255,255,255,0.3)', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: textColor, transition: 'all 0.3s' }}>
              <motion.div key={theme} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} transition={{ duration: 0.3 }}>
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </motion.div>
            </button>

            {/* Donate CTA */}
            <Link to="/donate" className="btn btn-primary btn-pulse" style={{ padding: '0.6rem 1.4rem', fontSize: '0.85rem' }}>
              <Heart size={16} /> Donate
            </Link>
          </div>

          {/* Mobile Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }} className="nav-mobile">
            <button onClick={toggleTheme} aria-label="Toggle dark mode" style={{ background: 'none', border: 'none', color: textColor, cursor: 'pointer', width: '44px', height: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu" style={{ background: 'none', border: 'none', color: textColor, cursor: 'pointer', width: '44px', height: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            style={{ position: 'fixed', top: 0, right: 0, bottom: 0, width: '80%', maxWidth: '320px', background: 'var(--bg-primary)', zIndex: 999, padding: '5rem 2rem 2rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', boxShadow: '-10px 0 40px rgba(0,0,0,0.2)' }}
          >
            {navLinks.map((link, i) => (
              <motion.div key={link.to} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}>
                <Link
                  to={link.to}
                  style={{
                    textDecoration: 'none',
                    color: location.pathname === link.to ? 'var(--accent)' : 'var(--text-primary)',
                    fontSize: '1.2rem',
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: location.pathname === link.to ? 700 : 600,
                    padding: '0.75rem 0',
                    borderBottom: '1px solid var(--border)',
                    display: 'block',
                  }}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <Link to="/donate" className="btn btn-primary" style={{ marginTop: '1.5rem', textAlign: 'center' }}>
              <Heart size={18} /> Donate Now
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileOpen(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 998 }} />
        )}
      </AnimatePresence>

      <style>{`
        .nav-mobile { display: none !important; }
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-mobile { display: flex !important; }
        }
      `}</style>
    </>
  );
}
