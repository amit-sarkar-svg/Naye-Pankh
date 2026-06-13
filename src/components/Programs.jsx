import { motion, useReducedMotion } from 'framer-motion';
import SectionWrapper from './ui/SectionWrapper';
import { BookOpen, Wrench, Shirt, Brain, PawPrint, Heart } from 'lucide-react';

const programs = [
  { icon: BookOpen, title: 'Education Drives', description: 'Providing books, stationery, and tutoring to underprivileged children to bridge the education gap.', color: '#3B82F6' },
  { icon: Wrench, title: 'Skill Workshops', description: 'Vocational training and skill development programs for youth and women empowerment.', color: '#8B5CF6' },
  { icon: Shirt, title: 'Clothing Donation', description: 'Collecting and distributing quality clothing to families in need across multiple cities.', color: '#10B981' },
  { icon: Brain, title: 'Mental Health Camps', description: 'Awareness sessions and counseling support for mental well-being in underserved communities.', color: '#F59E0B' },
  { icon: PawPrint, title: 'Animal Welfare', description: 'Rescuing, feeding, and providing medical care to stray and abandoned animals.', color: '#EF4444' },
  { icon: Heart, title: 'Sanitary Pad Distribution', description: 'Breaking taboos and ensuring menstrual hygiene with free sanitary pad drives.', color: '#EC4899' },
];

export default function Programs({ hideHeader = false }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <SectionWrapper id="programs" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        {!hideHeader && (
          <div style={{ textAlign: 'center' }}>
            <div className="section-badge" style={{ margin: '0 auto 1rem' }}>
              <BookOpen size={14} /> Our Programs
            </div>
            <h2 className="section-title">Initiatives That <span style={{ color: 'var(--accent)' }}>Create Change</span></h2>
            <p className="section-subtitle" style={{ margin: '0 auto 3rem' }}>
              We run impactful programs across education, health, and community welfare.
            </p>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }} className="programs-grid">
          {programs.map((prog, i) => {
            const Icon = prog.icon;
            return (
              <motion.div
                key={prog.title}
                className="card"
                initial={shouldReduceMotion ? {} : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                style={{ textAlign: 'center', position: 'relative', overflow: 'hidden' }}
              >
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: `linear-gradient(90deg, ${prog.color}, transparent)` }} />
                <div style={{ width: '56px', height: '56px', borderRadius: '0.75rem', background: `${prog.color}12`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                  <Icon size={26} style={{ color: prog.color }} />
                </div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{prog.title}</h3>
                <p style={{ fontSize: '0.88rem', lineHeight: 1.6 }}>{prog.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (min-width: 480px) { .programs-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (min-width: 1024px) { .programs-grid { grid-template-columns: repeat(3, 1fr) !important; } }
      `}</style>
    </SectionWrapper>
  );
}
