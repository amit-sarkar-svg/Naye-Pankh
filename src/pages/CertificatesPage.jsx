import Certificates from '../components/Certificates';
import { motion, useReducedMotion } from 'framer-motion';
import SectionWrapper from '../components/ui/SectionWrapper';
import { ShieldCheck } from 'lucide-react';

export default function CertificatesPage() {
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
            <div className="section-badge" style={{ margin: '0 auto 1rem' }}>
              <ShieldCheck size={14} /> Verified & Trusted
            </div>
            <h1>Our <span style={{ color: 'var(--accent)' }}>Certificates</span></h1>
            <p className="section-subtitle" style={{ margin: '0.75rem auto 0', maxWidth: '600px' }}>
              NayePankh Foundation is fully registered and certified, ensuring transparency and accountability.
            </p>
          </motion.div>
        </div>
      </section>

      <Certificates hideHeader />

      {/* Trust & Transparency Section */}
      <SectionWrapper style={{ background: 'var(--bg-primary)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 className="section-title">Trust & <span style={{ color: 'var(--accent)' }}>Transparency</span></h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              We believe in complete transparency with our donors and supporters.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }} className="trust-grid">
            {[
              { title: 'Government Registered', text: 'Registered as a society under the UP Societies Registration Act, providing legal recognition and accountability.', icon: '🏛️' },
              { title: '12A Exemption', text: 'Section 12A of the Income Tax Act grants tax exemption on our income, ensuring maximum funds go toward our programs.', icon: '📋' },
              { title: '80G Tax Benefits', text: 'Donors to NayePankh Foundation can claim 50% tax deduction on their contributions under Section 80G.', icon: '💰' },
              { title: 'Annual Reports', text: 'We publish detailed annual reports with financial statements, impact metrics, and program outcomes.', icon: '📊' },
              { title: 'Donor Receipts', text: 'Every donor receives an official receipt for their contribution, valid for income tax filing.', icon: '🧾' },
              { title: 'Open Governance', text: 'Our board of directors and advisory council oversee all operations, ensuring ethical governance.', icon: '👥' },
            ].map((item) => (
              <div key={item.title} className="card" style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ fontSize: '1.8rem', flexShrink: 0 }}>{item.icon}</div>
                <div>
                  <h3 style={{ fontSize: '1.05rem', marginBottom: '0.3rem' }}>{item.title}</h3>
                  <p style={{ fontSize: '0.88rem' }}>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <style>{`
          @media (min-width: 480px) { .trust-grid { grid-template-columns: repeat(2, 1fr) !important; } }
          @media (min-width: 1024px) { .trust-grid { grid-template-columns: repeat(3, 1fr) !important; } }
        `}</style>
      </SectionWrapper>
    </>
  );
}
