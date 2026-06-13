import Newspaper from '../components/Newspaper';
import { motion, useReducedMotion } from 'framer-motion';
import SectionWrapper from '../components/ui/SectionWrapper';

export default function MediaPage() {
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
            <div className="section-badge" style={{ margin: '0 auto 1rem' }}>Media</div>
            <h1>In The <span style={{ color: 'var(--accent)' }}>News</span></h1>
            <p className="section-subtitle" style={{ margin: '0.75rem auto 0', maxWidth: '600px' }}>
              Our work has been recognized by leading national and regional media outlets.
            </p>
          </motion.div>
        </div>
      </section>

      <Newspaper hideHeader />

      {/* Press & Media Kit */}
      <SectionWrapper style={{ background: 'var(--bg-primary)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <h2 className="section-title">Press & <span style={{ color: 'var(--accent)' }}>Media Kit</span></h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              For media inquiries, collaborations, or to feature NayePankh Foundation in your publication.
            </p>
          </div>

          <div style={{
            background: 'var(--card-bg)', border: '1px solid var(--border)',
            borderRadius: '1rem', padding: '2.5rem', textAlign: 'center',
            maxWidth: '600px', margin: '0 auto', boxShadow: 'var(--shadow)',
          }}>
            <h3 style={{ marginBottom: '1rem' }}>Get in Touch</h3>
            <p style={{ marginBottom: '0.5rem' }}>
              <strong>Email:</strong>{' '}
              <a href="mailto:contact@nayepankh.com" style={{ color: 'var(--accent)', textDecoration: 'none' }}>contact@nayepankh.com</a>
            </p>
            <p style={{ marginBottom: '1.5rem' }}>
              <strong>Phone:</strong>{' '}
              <a href="tel:+918318500748" style={{ color: 'var(--accent)', textDecoration: 'none' }}>+91-8318500748</a>
            </p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              We'd love to share our story, impact data, and volunteer testimonials for your coverage.
            </p>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
