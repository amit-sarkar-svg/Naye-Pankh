import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import SectionWrapper from './ui/SectionWrapper';
import Lightbox from './ui/Lightbox';
import { Award, FileCheck, ShieldCheck } from 'lucide-react';

const certificates = [
  {
    id: 'society',
    title: 'Society Registration',
    subtitle: 'UP Government',
    description: 'Officially registered as a society under the UP Societies Registration Act.',
    icon: FileCheck,
    color: '#3B82F6',
  },
  {
    id: '12a',
    title: '12A Certificate',
    subtitle: 'Income Tax Act, 1961',
    description: 'Granted 12A registration — income of the trust is exempt from taxation.',
    icon: Award,
    color: '#10B981',
  },
  {
    id: '80g',
    title: '80G Certificate',
    subtitle: 'Income Tax Act, 1961',
    description: 'Donors can claim tax deduction on contributions made to NayePankh Foundation.',
    icon: ShieldCheck,
    color: '#E87722',
  },
];

export default function Certificates({ hideHeader = false }) {
  const [lightbox, setLightbox] = useState({ open: false, cert: null });
  const shouldReduceMotion = useReducedMotion();

  return (
    <SectionWrapper id="certificates">
      <div className="container">
        {!hideHeader && (
          <div style={{ textAlign: 'center' }}>
            <div className="section-badge" style={{ margin: '0 auto 1rem' }}>
              <Award size={14} /> Our Certificates
            </div>
            <h2 className="section-title">Verified & <span style={{ color: 'var(--accent)' }}>Trusted</span></h2>
            <p className="section-subtitle" style={{ margin: '0 auto 3rem' }}>
              NayePankh Foundation is fully registered and certified, ensuring complete transparency
              and accountability for all donations.
            </p>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }} className="cert-grid">
          {certificates.map((cert, i) => {
            const Icon = cert.icon;
            return (
              <motion.div
                key={cert.id}
                className="card"
                initial={shouldReduceMotion ? {} : { opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                onClick={() => setLightbox({ open: true, cert })}
                style={{ cursor: 'pointer', textAlign: 'center', position: 'relative', overflow: 'hidden' }}
              >
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: cert.color }} />
                <div style={{ width: '64px', height: '64px', borderRadius: '1rem', background: `${cert.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                  <Icon size={28} style={{ color: cert.color }} />
                </div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.25rem' }}>{cert.title}</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--accent)', fontWeight: 600, marginBottom: '0.75rem' }}>{cert.subtitle}</p>
                <p style={{ fontSize: '0.9rem' }}>{cert.description}</p>
                <p style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 600, marginTop: '1rem' }}>Click to view certificate →</p>
              </motion.div>
            );
          })}
        </div>
      </div>

      <Lightbox
        isOpen={lightbox.open}
        onClose={() => setLightbox({ open: false, cert: null })}
        imageSrc={`https://placehold.co/800x600/${lightbox.cert?.color?.replace('#', '') || 'E87722'}/ffffff?text=${encodeURIComponent(lightbox.cert?.title || 'Certificate')}`}
        title={lightbox.cert?.title}
      />

      <style>{`
        @media (min-width: 480px) {
          .cert-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (min-width: 768px) {
          .cert-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
      `}</style>
    </SectionWrapper>
  );
}
