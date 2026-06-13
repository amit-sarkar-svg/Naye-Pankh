import { motion, useReducedMotion } from 'framer-motion';
import { UserPlus, Heart, ArrowRight } from 'lucide-react';
import volunteerImg from '../assets/images/volunteer-activity.png';

export default function Volunteer() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="volunteer" style={{
      background: 'linear-gradient(135deg, #E87722 0%, #D06A1F 50%, #1A1A2E 100%)',
      padding: '5rem 0',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Decorative bg image */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.1,
        backgroundImage: `url(${volunteerImg})`,
        backgroundSize: 'cover', backgroundPosition: 'center',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <motion.h2
            initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{ color: '#fff', marginBottom: '1rem' }}
          >
            Be the Change You Wish to See
          </motion.h2>
          <motion.p
            initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            style={{ color: 'rgba(255,255,255,0.85)', maxWidth: '550px', margin: '0 auto' }}
          >
            Join thousands of young changemakers across India. Whether you volunteer
            your time or contribute financially, every effort counts.
          </motion.p>
        </div>

        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
          style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <a
            href="https://forms.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
            style={{
              background: '#fff', color: '#E87722',
              padding: '1rem 2.5rem', fontSize: '1rem',
              fontWeight: 700, boxShadow: '0 8px 30px rgba(0,0,0,0.2)',
            }}
          >
            <UserPlus size={20} /> Join as Volunteer <ArrowRight size={16} />
          </a>
          <a
            href="#donate"
            onClick={(e) => { e.preventDefault(); document.getElementById('donate')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="btn btn-outline"
            style={{ padding: '1rem 2.5rem', fontSize: '1rem', borderColor: '#fff' }}
          >
            <Heart size={20} /> Make a Donation
          </a>
        </motion.div>
      </div>
    </section>
  );
}
