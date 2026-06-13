import { motion, useReducedMotion } from 'framer-motion';
import CountUp from './ui/CountUp';
import { Users, Calendar, MapPin, PawPrint, BookOpen, HeartHandshake } from 'lucide-react';

const impactStats = [
  { icon: Users, target: 200000, suffix: '+', label: 'Lives Touched' },
  { icon: Calendar, target: 5, suffix: '+', label: 'Years Active' },
  { icon: MapPin, target: 10, suffix: '+', label: 'Cities' },
  { icon: PawPrint, target: 25000, suffix: '+', label: 'Animals Rescued' },
  { icon: BookOpen, target: 100000, suffix: '+', label: 'Sanitary Pads Distributed' },
  { icon: HeartHandshake, target: 500, suffix: '+', label: 'Active Volunteers' },
];

export default function Impact() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="impact" style={{ background: '#111111', padding: '4rem 0' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h2 style={{ color: '#F0F0F0', marginBottom: '0.75rem' }}>
            Our <span style={{ color: '#F5A623' }}>Impact</span> in Numbers
          </h2>
          <p style={{ color: '#AAAAAA', maxWidth: '500px', margin: '0 auto' }}>
            Every number represents a life changed, a smile created, and hope restored.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem' }} className="impact-grid">
          {impactStats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={shouldReduceMotion ? {} : { opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', padding: '1.5rem 1rem', background: 'rgba(255,255,255,0.04)', borderRadius: '0.75rem', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                <Icon size={24} style={{ color: '#F5A623' }} />
                <CountUp target={stat.target} suffix={stat.suffix} label={stat.label} duration={2500} delay={i * 150} numberStyle={{ color: '#F5A623' }} labelStyle={{ color: '#AAAAAA' }} />
              </motion.div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .impact-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
        @media (min-width: 1024px) {
          .impact-grid { grid-template-columns: repeat(6, 1fr) !important; }
        }
      `}</style>
    </section>
  );
}
