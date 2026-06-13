import Hero from '../components/Hero';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BookOpen, Award, Users, Heart, Newspaper, HandHeart } from 'lucide-react';
import CountUp from '../components/ui/CountUp';

const quickStats = [
  { target: 200000, suffix: '+', label: 'Lives Touched' },
  { target: 5, suffix: '+', label: 'Years Active' },
  { target: 10, suffix: '+', label: 'Cities' },
  { target: 500, suffix: '+', label: 'Volunteers' },
];

const pageLinks = [
  { to: '/about', icon: Users, title: 'About Us', desc: 'Our mission, story, and the team behind NayePankh.', color: '#3B82F6' },
  { to: '/programs', icon: BookOpen, title: 'Our Programs', desc: 'Education drives, skill workshops, and community welfare.', color: '#10B981' },
  { to: '/certificates', icon: Award, title: 'Certificates', desc: 'UP Govt. registration, 12A & 80G certifications.', color: '#F59E0B' },
  { to: '/media', icon: Newspaper, title: 'Media Coverage', desc: 'Newspaper recognition and press features.', color: '#8B5CF6' },
  { to: '/volunteer', icon: HandHeart, title: 'Volunteer', desc: 'Join thousands of changemakers across India.', color: '#EC4899' },
  { to: '/donate', icon: Heart, title: 'Donate', desc: 'Support underprivileged children with your contribution.', color: '#E87722' },
];

export default function HomePage() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      <Hero />

      {/* Quick Stats Strip */}
      <section style={{ background: '#111111', padding: '3rem 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }} className="home-stats-grid">
            {quickStats.map((stat, i) => (
              <div key={stat.label} style={{ textAlign: 'center', padding: '1rem' }}>
                <CountUp
                  target={stat.target}
                  suffix={stat.suffix}
                  label={stat.label}
                  duration={2500}
                  delay={i * 150}
                  numberStyle={{ color: '#F5A623' }}
                  labelStyle={{ color: '#AAAAAA' }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Section — Links to all pages */}
      <section style={{ background: 'var(--bg-secondary)', padding: '5rem 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div className="section-badge" style={{ margin: '0 auto 1rem' }}>Explore</div>
            <h2 className="section-title">
              Discover <span style={{ color: 'var(--accent)' }}>NayePankh</span>
            </h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              Learn about our work, programs, and how you can make a difference.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.25rem' }} className="home-links-grid">
            {pageLinks.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.to}
                  initial={shouldReduceMotion ? {} : { opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                >
                  <Link
                    to={item.to}
                    className="card"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1.25rem',
                      textDecoration: 'none',
                      color: 'inherit',
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                  >
                    <div style={{
                      position: 'absolute', top: 0, left: 0, bottom: 0, width: '4px',
                      background: item.color,
                    }} />
                    <div style={{
                      width: '52px', height: '52px', borderRadius: '0.75rem',
                      background: `${item.color}12`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0,
                    }}>
                      <Icon size={24} style={{ color: item.color }} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1.05rem', marginBottom: '0.2rem' }}>{item.title}</h3>
                      <p style={{ fontSize: '0.85rem', margin: 0 }}>{item.desc}</p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <style>{`
        @media (min-width: 480px) {
          .home-links-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (min-width: 1024px) {
          .home-links-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
        @media (min-width: 768px) {
          .home-stats-grid { grid-template-columns: repeat(4, 1fr) !important; }
        }
      `}</style>
    </>
  );
}
