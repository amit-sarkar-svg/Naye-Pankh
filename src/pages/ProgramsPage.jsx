import Programs from '../components/Programs';
import { motion, useReducedMotion } from 'framer-motion';
import SectionWrapper from '../components/ui/SectionWrapper';
import volunteerImg from '../assets/images/volunteer-activity.png';

export default function ProgramsPage() {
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
            <div className="section-badge" style={{ margin: '0 auto 1rem' }}>Our Programs</div>
            <h1>Initiatives That <span style={{ color: 'var(--accent)' }}>Create Change</span></h1>
            <p className="section-subtitle" style={{ margin: '0.75rem auto 0', maxWidth: '600px' }}>
              From education drives to mental health camps — discover our impactful programs.
            </p>
          </motion.div>
        </div>
      </section>

      <Programs hideHeader />

      {/* How We Work */}
      <SectionWrapper style={{ background: 'var(--bg-primary)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 className="section-title">How We <span style={{ color: 'var(--accent)' }}>Work</span></h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              Our approach is simple: identify needs, mobilize volunteers, and deliver impact.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }} className="howwork-grid">
            {[
              { step: '01', title: 'Identify', text: 'We survey underserved communities to understand their most urgent needs — education, hygiene, clothing, or mental health support.' },
              { step: '02', title: 'Mobilize', text: 'Our network of 500+ student volunteers across India coordinates drives, workshops, and distribution events.' },
              { step: '03', title: 'Deliver', text: 'On-ground execution — from distributing sanitary pads and books to conducting skill workshops and counseling sessions.' },
              { step: '04', title: 'Sustain', text: 'We follow up with communities, track impact metrics, and iterate our programs for lasting, sustainable change.' },
            ].map((item) => (
              <div key={item.step} className="card" style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
                <div style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 800, fontSize: '2rem',
                  color: 'var(--accent)', opacity: 0.3, lineHeight: 1, flexShrink: 0,
                }}>
                  {item.step}
                </div>
                <div>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '0.4rem' }}>{item.title}</h3>
                  <p style={{ fontSize: '0.88rem' }}>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <style>{`
          @media (min-width: 768px) {
            .howwork-grid { grid-template-columns: repeat(2, 1fr) !important; }
          }
        `}</style>
      </SectionWrapper>

      {/* CTA Banner */}
      <section style={{
        background: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${volunteerImg})`,
        backgroundSize: 'cover', backgroundPosition: 'center',
        padding: '5rem 0', textAlign: 'center',
      }}>
        <div className="container">
          <h2 style={{ color: '#fff', marginBottom: '1rem' }}>Want to Start a Program in Your City?</h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', maxWidth: '500px', margin: '0 auto 2rem' }}>
            We're always looking for passionate volunteers to lead initiatives in new cities across India.
          </p>
          <a href="/volunteer" className="btn btn-primary" style={{ fontSize: '1rem', padding: '1rem 2.5rem' }}>
            Get Involved →
          </a>
        </div>
      </section>
    </>
  );
}
