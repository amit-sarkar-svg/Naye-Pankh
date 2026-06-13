import { motion, useReducedMotion } from 'framer-motion';
import SectionWrapper from './ui/SectionWrapper';
import { Heart, ShieldCheck, CreditCard, QrCode, IndianRupee, Building2 } from 'lucide-react';
import donateImg from '../assets/images/donate-child.png';

const bankDetails = [
  { label: 'Account Name', value: 'NayePankh Foundation' },
  { label: 'Account Number', value: 'XXXX XXXX XXXX 1234' },
  { label: 'IFSC Code', value: 'SBIN0XXXXXX' },
  { label: 'Bank', value: 'State Bank of India' },
  { label: 'Branch', value: 'Lucknow Main Branch' },
  { label: 'UPI ID', value: 'nayepankh@upi' },
];

export default function Donate({ hideHeader = false }) {
  const shouldReduceMotion = useReducedMotion();

  const handleRazorpay = () => {
    alert('Razorpay integration requires an API key. This is a placeholder hook — connect your Razorpay dashboard to activate payments.');
  };

  return (
    <SectionWrapper id="donate" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        {!hideHeader && (
          <div style={{ textAlign: 'center' }}>
            <div className="section-badge" style={{ margin: '0 auto 1rem' }}>
              <Heart size={14} /> Support Us
            </div>
            <h2 className="section-title">Every Contribution <span style={{ color: 'var(--accent)' }}>Matters</span></h2>
            <p className="section-subtitle" style={{ margin: '0 auto 3rem' }}>
              Your donation directly impacts the lives of underprivileged children and communities.
            </p>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }} className="donate-grid">
          {/* Left — Image + QR */}
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            <div className="img-zoom-container" style={{ borderRadius: '1rem', maxHeight: '300px', boxShadow: 'var(--shadow-lg)' }}>
              <img src={donateImg} alt="A child smiling with hope" style={{ width: '100%', height: '300px', objectFit: 'cover' }} loading="lazy" />
            </div>

            {/* QR Code Placeholder */}
            <div style={{
              background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: '1rem',
              padding: '2rem', textAlign: 'center', boxShadow: 'var(--shadow)',
            }}>
              <QrCode size={40} style={{ color: 'var(--accent)', marginBottom: '0.75rem' }} />
              <h4 style={{ marginBottom: '0.5rem' }}>Scan to Donate via UPI</h4>
              <div style={{
                width: '180px', height: '180px', background: 'var(--bg-secondary)',
                border: '2px dashed var(--border)', borderRadius: '0.75rem',
                margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--text-muted)', fontSize: '0.8rem',
              }}>
                QR Code Placeholder
              </div>
              <p style={{ fontSize: '0.8rem', marginTop: '0.75rem' }}>UPI: nayepankh@upi</p>
            </div>
          </motion.div>

          {/* Right — Bank Details + Razorpay */}
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            {/* Bank Details Table */}
            <div style={{
              background: 'var(--card-bg)', border: '1px solid var(--border)',
              borderRadius: '1rem', padding: '1.5rem', boxShadow: 'var(--shadow)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <Building2 size={20} style={{ color: 'var(--accent)' }} />
                <h4 style={{ fontSize: '1.05rem' }}>Bank Transfer Details</h4>
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <tbody>
                  {bankDetails.map((item) => (
                    <tr key={item.label} style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.65rem 0.5rem', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>{item.label}</td>
                      <td style={{ padding: '0.65rem 0.5rem', fontSize: '0.85rem', color: 'var(--text-primary)', textAlign: 'right' }}>{item.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Razorpay Button */}
            <button onClick={handleRazorpay} className="btn btn-primary btn-pulse" style={{ width: '100%', padding: '1rem', fontSize: '1.05rem' }}>
              <CreditCard size={20} /> Pay with Razorpay
            </button>

            {/* 80G Tax Note */}
            <div style={{
              background: 'rgba(232,119,34,0.08)', border: '1px solid rgba(232,119,34,0.25)',
              borderRadius: '0.75rem', padding: '1.25rem', display: 'flex', gap: '0.75rem', alignItems: 'flex-start',
            }}>
              <ShieldCheck size={24} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: '2px' }} />
              <div>
                <h5 style={{ fontSize: '0.9rem', color: 'var(--accent)', marginBottom: '0.3rem' }}>80G Tax Benefit</h5>
                <p style={{ fontSize: '0.82rem', lineHeight: 1.6 }}>
                  All donations to NayePankh Foundation are eligible for tax deduction under Section 80G
                  of the Income Tax Act, 1961. You will receive a donation receipt for tax filing.
                </p>
              </div>
            </div>

            {/* Trust Badges */}
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              {['80G Certified', '12A Registered', 'UP Govt. Registered', 'SSL Secure'].map((badge) => (
                <span key={badge} style={{
                  padding: '0.35rem 0.75rem', background: 'var(--card-bg)',
                  border: '1px solid var(--border)', borderRadius: '999px',
                  fontSize: '0.72rem', fontWeight: 600, color: 'var(--text-muted)',
                  display: 'flex', alignItems: 'center', gap: '0.3rem',
                }}>
                  <IndianRupee size={10} /> {badge}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .donate-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </SectionWrapper>
  );
}
