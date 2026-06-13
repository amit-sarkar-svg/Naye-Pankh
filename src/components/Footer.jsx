import { Link } from 'react-router-dom';
import { Heart, Mail, Phone, MapPin, ArrowUp } from 'lucide-react';

/* Inline SVG icon components for social media (lucide-react doesn't include brand icons) */
const InstagramIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><circle cx="12" cy="12" r="5" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);
const LinkedinIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
  </svg>
);
const YoutubeIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" /><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
);

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Programs', to: '/programs' },
  { label: 'Certificates', to: '/certificates' },
  { label: 'Donate', to: '/donate' },
  { label: 'Contact', to: '/contact' },
];

const socialLinks = [
  { icon: InstagramIcon, href: 'https://instagram.com/nayepankh', label: 'Instagram' },
  { icon: LinkedinIcon, href: 'https://linkedin.com/company/nayepankh', label: 'LinkedIn' },
  { icon: YoutubeIcon, href: 'https://youtube.com/@nayepankh', label: 'YouTube' },
];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer id="contact" style={{ background: '#111111', color: '#F0F0F0', padding: '4rem 0 0' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2.5rem', paddingBottom: '3rem', borderBottom: '1px solid #333' }} className="footer-grid">
          {/* Brand Column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'linear-gradient(135deg, #E87722, #F5A623)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem' }}>🪶</div>
              <div>
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '1.15rem', display: 'block' }}>NayePankh Foundation</span>
                <span className="devanagari" style={{ fontSize: '0.7rem', opacity: 0.7, fontWeight: 600 }}>नये पंख फाउंडेशन</span>
              </div>
            </div>
            <p style={{ color: '#AAAAAA', fontSize: '0.88rem', lineHeight: 1.7, maxWidth: '300px' }}>
              Empowering underprivileged children through education, mentorship, and resources.
              Building wings for a brighter future since 2021.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.25rem' }}>
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label}
                    style={{
                      width: '40px', height: '40px', borderRadius: '50%',
                      background: 'rgba(255,255,255,0.08)', display: 'flex',
                      alignItems: 'center', justifyContent: 'center', color: '#AAAAAA',
                      transition: 'all 0.3s', textDecoration: 'none',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = '#E87722'; e.currentTarget.style.color = '#fff'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = '#AAAAAA'; }}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontSize: '0.95rem', marginBottom: '1rem', color: '#F0F0F0' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}
                    style={{ color: '#AAAAAA', textDecoration: 'none', fontSize: '0.88rem', transition: 'color 0.3s' }}
                    onMouseEnter={(e) => (e.target.style.color = '#F5A623')}
                    onMouseLeave={(e) => (e.target.style.color = '#AAAAAA')}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontSize: '0.95rem', marginBottom: '1rem', color: '#F0F0F0' }}>Contact Us</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <a href="mailto:contact@nayepankh.com" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#AAAAAA', textDecoration: 'none', fontSize: '0.88rem' }}>
                <Mail size={16} style={{ color: '#F5A623' }} /> contact@nayepankh.com
              </a>
              <a href="tel:+918318500748" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#AAAAAA', textDecoration: 'none', fontSize: '0.88rem' }}>
                <Phone size={16} style={{ color: '#F5A623' }} /> +91-8318500748
              </a>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', color: '#AAAAAA', fontSize: '0.88rem' }}>
                <MapPin size={16} style={{ color: '#F5A623', flexShrink: 0, marginTop: '3px' }} />
                <span>Uttar Pradesh, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 0', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ color: '#666', fontSize: '0.8rem' }}>
            © 2021–2026 NayePankh Foundation. All rights reserved.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <p style={{ color: '#666', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              Made with <Heart size={12} style={{ color: '#E87722' }} /> by Proto
            </p>
            <button onClick={scrollToTop} aria-label="Scroll to top"
              style={{
                width: '36px', height: '36px', borderRadius: '50%',
                background: 'rgba(255,255,255,0.08)', border: 'none',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', color: '#AAAAAA', transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = '#E87722'; e.currentTarget.style.color = '#fff'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = '#AAAAAA'; }}
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .footer-grid { grid-template-columns: 2fr 1fr 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
