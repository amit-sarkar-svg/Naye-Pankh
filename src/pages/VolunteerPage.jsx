import Volunteer from '../components/Volunteer';
import { motion, useReducedMotion } from 'framer-motion';
import SectionWrapper from '../components/ui/SectionWrapper';
import volunteerImg from '../assets/images/volunteer-activity.png';

export default function VolunteerPage() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      {/* Page Hero Banner */}
      <section style={{
        paddingTop: '8rem', paddingBottom: '3rem',
        background: 'var(--bg-secondary)', textAlign: 'center',
      }}>
        <div className="container">
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="section-badge" style={{ margin: '0 auto 1rem' }}>Join Us</div>
            <h1>Become a <span style={{ color: 'var(--accent)' }}>Volunteer</span></h1>
            <p className="section-subtitle" style={{ margin: '0.75rem auto 0', maxWidth: '600px' }}>
              Be part of India's largest youth-led movement for social change.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Volunteer */}
      <SectionWrapper style={{ background: 'var(--bg-primary)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '3rem', alignItems: 'center' }} className="vol-grid">
            <div>
              <h2 className="section-title">Why <span style={{ color: 'var(--accent)' }}>Volunteer</span> With Us?</h2>
              <p style={{ marginBottom: '1.5rem' }}>
                Volunteering with NayePankh isn't just about giving back — it's about growing as a person,
                building leadership skills, and being part of something bigger than yourself.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {[
                  { emoji: '🌟', text: 'Gain real-world experience in social work and project management' },
                  { emoji: '📜', text: 'Receive official volunteer certificates and letters of recommendation' },
                  { emoji: '🤝', text: 'Network with like-minded students and professionals across India' },
                  { emoji: '💡', text: 'Lead your own initiatives and make decisions that matter' },
                  { emoji: '❤️', text: 'Create tangible impact in the lives of underprivileged children' },
                ].map((item) => (
                  <div key={item.text} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                    <span style={{ fontSize: '1.3rem', flexShrink: 0 }}>{item.emoji}</span>
                    <p style={{ margin: 0, fontSize: '0.92rem' }}>{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="img-zoom-container" style={{ borderRadius: '1rem', maxHeight: '400px', boxShadow: 'var(--shadow-lg)' }}>
              <img src={volunteerImg} alt="NayePankh volunteers working together" style={{ width: '100%', height: '400px', objectFit: 'cover' }} loading="lazy" />
            </div>
          </div>
        </div>
        <style>{`
          @media (min-width: 768px) { .vol-grid { grid-template-columns: 1fr 1fr !important; } }
        `}</style>
      </SectionWrapper>

      {/* Volunteer Roles */}
      <SectionWrapper style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <h2 className="section-title">Volunteer <span style={{ color: 'var(--accent)' }}>Roles</span></h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.25rem' }} className="roles-grid">
            {[
              { title: 'City Lead', desc: 'Coordinate drives and events in your city. Manage local volunteer teams.', tag: 'Leadership' },
              { title: 'Education Mentor', desc: 'Teach, tutor, or mentor underprivileged children in academics and life skills.', tag: 'Education' },
              { title: 'Social Media Manager', desc: 'Create content, manage campaigns, and amplify our reach on social platforms.', tag: 'Digital' },
              { title: 'Event Coordinator', desc: 'Plan and execute on-ground events — donation drives, workshops, and camps.', tag: 'Operations' },
              { title: 'Graphic Designer', desc: 'Design posters, social media creatives, and marketing materials for our campaigns.', tag: 'Creative' },
              { title: 'Content Writer', desc: 'Write blogs, press releases, and stories that showcase our impact.', tag: 'Content' },
            ].map((role) => (
              <div key={role.title} className="card" style={{ position: 'relative', overflow: 'hidden' }}>
                <span style={{
                  position: 'absolute', top: '1rem', right: '1rem',
                  padding: '0.2rem 0.6rem', borderRadius: '999px',
                  background: 'rgba(232,119,34,0.1)', color: 'var(--accent)',
                  fontSize: '0.72rem', fontWeight: 600,
                }}>{role.tag}</span>
                <h3 style={{ fontSize: '1.05rem', marginBottom: '0.4rem' }}>{role.title}</h3>
                <p style={{ fontSize: '0.88rem' }}>{role.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <style>{`
          @media (min-width: 480px) { .roles-grid { grid-template-columns: repeat(2, 1fr) !important; } }
          @media (min-width: 1024px) { .roles-grid { grid-template-columns: repeat(3, 1fr) !important; } }
        `}</style>
      </SectionWrapper>

      <Volunteer />
    </>
  );
}
