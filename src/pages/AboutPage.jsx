import About from '../components/About';
import Impact from '../components/Impact';
import SectionWrapper from '../components/ui/SectionWrapper';
import { motion, useReducedMotion } from 'framer-motion';
import aboutImg from '../assets/images/about-collage.png';
import volunteerImg from '../assets/images/volunteer-activity.png';

export default function AboutPage() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      {/* Page Hero Banner */}
      <section style={{
        paddingTop: '8rem', paddingBottom: '3rem',
        background: 'var(--bg-secondary)',
        textAlign: 'center',
      }}>
        <div className="container">
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="section-badge" style={{ margin: '0 auto 1rem' }}>About Us</div>
            <h1>Who We Are</h1>
            <p className="section-subtitle" style={{ margin: '0.75rem auto 0', maxWidth: '600px' }}>
              A youth-led movement transforming lives through education, empathy, and action.
            </p>
          </motion.div>
        </div>
      </section>

      <About hideHeader />

      {/* Our Story Section */}
      <SectionWrapper style={{ background: 'var(--bg-primary)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '3rem', alignItems: 'center' }} className="story-grid">
            <div className="img-zoom-container" style={{ borderRadius: '1rem', maxHeight: '400px', boxShadow: 'var(--shadow-lg)' }}>
              <img src={volunteerImg} alt="NayePankh volunteers" style={{ width: '100%', height: '400px', objectFit: 'cover' }} loading="lazy" />
            </div>
            <div>
              <h2 className="section-title">Our <span style={{ color: 'var(--accent)' }}>Story</span></h2>
              <p style={{ marginBottom: '1rem' }}>
                NayePankh Foundation was born during the darkest days of the COVID-19 pandemic in 2020, when a group
                of high school students in Uttar Pradesh saw their communities struggling and decided to act. What started
                as small relief efforts — distributing food packets and essentials — quickly evolved into something much larger.
              </p>
              <p style={{ marginBottom: '1rem' }}>
                Officially registered on March 28, 2021, the name "NayePankh" (नये पंख) means "New Wings" — symbolizing
                the belief that every child deserves the wings to fly, regardless of their circumstances. Today, we are one
                of India's largest student-led organizations, with volunteers across 10+ cities.
              </p>
              <p>
                Our tagline, <em className="devanagari" style={{ color: 'var(--accent)', fontWeight: 600 }}>"बदलते भारत की नयी तस्वीर"</em> — "A New Image of a Changing India" —
                captures our vision of grassroots change driven by the youth.
              </p>
            </div>
          </div>
        </div>
        <style>{`
          @media (min-width: 768px) {
            .story-grid { grid-template-columns: 1fr 1fr !important; }
          }
        `}</style>
      </SectionWrapper>

      {/* Our Values */}
      <SectionWrapper style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <h2 className="section-title">Our Core <span style={{ color: 'var(--accent)' }}>Values</span></h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }} className="values-grid">
            {[
              { emoji: '📚', title: 'Education First', text: 'Every child deserves access to quality education, regardless of their socioeconomic background.' },
              { emoji: '🤝', title: 'Community Driven', text: 'We believe in the power of community — volunteers, donors, and beneficiaries working together.' },
              { emoji: '🌱', title: 'Sustainable Impact', text: 'We focus on long-term change, not just temporary relief, building self-sufficient communities.' },
              { emoji: '💛', title: 'Empathy in Action', text: 'Every initiative starts with understanding the real needs of the people we serve.' },
            ].map((val) => (
              <div key={val.title} className="card" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>{val.emoji}</div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{val.title}</h3>
                <p style={{ fontSize: '0.88rem' }}>{val.text}</p>
              </div>
            ))}
          </div>
        </div>
        <style>{`
          @media (min-width: 480px) { .values-grid { grid-template-columns: repeat(2, 1fr) !important; } }
          @media (min-width: 1024px) { .values-grid { grid-template-columns: repeat(4, 1fr) !important; } }
        `}</style>
      </SectionWrapper>

      <Impact />
    </>
  );
}
