import Donate from '../components/Donate';
import Impact from '../components/Impact';
import { motion, useReducedMotion } from 'framer-motion';

export default function DonatePage() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      <section style={{ paddingTop: '8rem', paddingBottom: '3rem', background: 'var(--bg-secondary)', textAlign: 'center' }}>
        <div className="container">
          <motion.div initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="section-badge" style={{ margin: '0 auto 1rem' }}>Support Us</div>
            <h1>Make a <span style={{ color: 'var(--accent)' }}>Donation</span></h1>
            <p className="section-subtitle" style={{ margin: '0.75rem auto 0', maxWidth: '600px' }}>
              Every contribution directly impacts underprivileged children and communities across India.
            </p>
          </motion.div>
        </div>
      </section>
      <Donate hideHeader />
      <Impact />
    </>
  );
}
