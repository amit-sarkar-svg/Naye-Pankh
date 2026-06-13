import { motion, useReducedMotion } from 'framer-motion';
import SectionWrapper from './ui/SectionWrapper';
import CountUp from './ui/CountUp';
import { Users, Calendar, MapPin, Heart } from 'lucide-react';
import aboutImg from '../assets/images/about-collage.png';

const stats = [
  { icon: Users, target: 200000, suffix: '+', label: 'People Impacted' },
  { icon: Calendar, target: 5, suffix: '+', label: 'Years of Service' },
  { icon: MapPin, target: 10, suffix: '+', label: 'Cities Reached' },
  { icon: Heart, target: 25000, suffix: '+', label: 'Animals Helped' },
];

export default function About({ hideHeader = false }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <SectionWrapper id="about" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        {!hideHeader && <div className="section-badge"><Users size={14} /> About Us</div>}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '3rem', alignItems: 'center' }} className="about-grid">
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">
              Building Wings for a <span style={{ color: 'var(--accent)' }}>Brighter Tomorrow</span>
            </h2>
            <p className="section-subtitle" style={{ maxWidth: 'none' }}>
              Founded in March 2021 by passionate high school students during the COVID-19 pandemic,
              NayePankh Foundation has grown into one of India's largest youth-led NGOs. Registered under
              the UP Government with 12A and 80G certifications.
            </p>
            <p style={{ marginBottom: '1.5rem' }}>
              Our mission is to uplift underprivileged communities by providing education, healthcare,
              and basic necessities. From distributing over 100,000 sanitary pads to providing meals and
              educational supplies — every act of kindness creates ripples of change.
            </p>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1.25rem', background: 'rgba(232,119,34,0.1)', borderRadius: '0.5rem', border: '1px solid var(--border)', fontSize: '0.85rem', fontWeight: 600, color: 'var(--accent)' }}>
              <span className="devanagari">नये पंख</span> — "New Wings" in Hindi
            </div>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="img-zoom-container"
            style={{ borderRadius: '1rem', overflow: 'hidden', boxShadow: 'var(--shadow-lg)', maxHeight: '400px' }}
          >
            <img src={aboutImg} alt="NayePankh volunteers in action" style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
          </motion.div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem', marginTop: '3rem', padding: '2rem', background: 'var(--card-bg)', borderRadius: '1rem', border: '1px solid var(--border)', boxShadow: 'var(--shadow)' }} className="stats-grid">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', padding: '1rem' }}>
                <Icon size={28} style={{ color: 'var(--accent)', marginBottom: '0.25rem' }} />
                <CountUp target={stat.target} suffix={stat.suffix} label={stat.label} duration={2500} delay={i * 200} />
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .about-grid { grid-template-columns: 1fr 1fr !important; }
          .stats-grid { grid-template-columns: repeat(4, 1fr) !important; }
        }
      `}</style>
    </SectionWrapper>
  );
}
