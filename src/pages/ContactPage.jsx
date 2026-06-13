import { motion, useReducedMotion } from 'framer-motion';
import SectionWrapper from '../components/ui/SectionWrapper';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';

export default function ContactPage() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      <section style={{ paddingTop: '8rem', paddingBottom: '3rem', background: 'var(--bg-secondary)', textAlign: 'center' }}>
        <div className="container">
          <motion.div initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="section-badge" style={{ margin: '0 auto 1rem' }}>Contact</div>
            <h1>Get in <span style={{ color: 'var(--accent)' }}>Touch</span></h1>
            <p className="section-subtitle" style={{ margin: '0.75rem auto 0', maxWidth: '600px' }}>
              Have questions? Want to collaborate? We'd love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      <SectionWrapper style={{ background: 'var(--bg-primary)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2.5rem' }} className="contact-grid">
            {/* Contact Info Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {[
                { icon: Mail, title: 'Email', value: 'contact@nayepankh.com', href: 'mailto:contact@nayepankh.com' },
                { icon: Phone, title: 'Phone', value: '+91-8318500748', href: 'tel:+918318500748' },
                { icon: MapPin, title: 'Location', value: 'Uttar Pradesh, India', href: null },
                { icon: Clock, title: 'Working Hours', value: 'Mon–Sat, 10:00 AM – 7:00 PM IST', href: null },
              ].map((item) => {
                const Icon = item.icon;
                const Wrapper = item.href ? 'a' : 'div';
                return (
                  <Wrapper
                    key={item.title}
                    {...(item.href ? { href: item.href } : {})}
                    className="card"
                    style={{ display: 'flex', gap: '1rem', alignItems: 'center', textDecoration: 'none', color: 'inherit' }}
                  >
                    <div style={{ width: '48px', height: '48px', borderRadius: '0.75rem', background: 'rgba(232,119,34,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon size={22} style={{ color: 'var(--accent)' }} />
                    </div>
                    <div>
                      <h4 style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.15rem' }}>{item.title}</h4>
                      <p style={{ fontSize: '1rem', color: 'var(--text-primary)', fontWeight: 600, margin: 0 }}>{item.value}</p>
                    </div>
                  </Wrapper>
                );
              })}
            </div>

            {/* Contact Form */}
            <div className="card" style={{ padding: '2rem' }}>
              <h3 style={{ marginBottom: '1.5rem' }}>Send Us a <span style={{ color: 'var(--accent)' }}>Message</span></h3>
              <form onSubmit={(e) => { e.preventDefault(); alert('Form submitted! In production, connect this to a backend or email service.'); }}
                style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
              >
                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }} className="form-row">
                  <input type="text" placeholder="Your Name" required style={inputStyle} />
                  <input type="email" placeholder="Your Email" required style={inputStyle} />
                </div>
                <input type="text" placeholder="Subject" style={inputStyle} />
                <textarea placeholder="Your Message" rows={5} required style={{ ...inputStyle, resize: 'vertical' }} />
                <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
                  <Send size={16} /> Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
        <style>{`
          @media (min-width: 768px) {
            .contact-grid { grid-template-columns: 1fr 1.2fr !important; }
            .form-row { grid-template-columns: 1fr 1fr !important; }
          }
        `}</style>
      </SectionWrapper>
    </>
  );
}

const inputStyle = {
  width: '100%',
  padding: '0.75rem 1rem',
  borderRadius: '0.5rem',
  border: '1px solid var(--border)',
  background: 'var(--bg-secondary)',
  color: 'var(--text-primary)',
  fontSize: '0.9rem',
  fontFamily: "'Inter', sans-serif",
  outline: 'none',
  transition: 'border-color 0.3s',
};
