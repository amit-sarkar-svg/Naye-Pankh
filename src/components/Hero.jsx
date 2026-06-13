import { motion, useReducedMotion } from 'framer-motion';
import { Heart, ArrowRight, Shield } from 'lucide-react';
import ScrollArrow from './ui/ScrollArrow';
import heroBg from '../assets/images/hero-bg.png';

const headlineWords = "It's that easy to bring a Smile on Their Faces".split(' ');

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const handleDonateClick = (e) => {
    e.preventDefault();
    document.getElementById('donate')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleLearnClick = (e) => {
    e.preventDefault();
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Background Image */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `url(${heroBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }} />

      {/* Dark Overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.7) 60%, rgba(17,17,17,0.95) 100%)',
      }} />

      {/* Content */}
      <div
        className="container"
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          paddingTop: '6rem',
          paddingBottom: '6rem',
          maxWidth: '900px',
        }}
      >
        {/* Trust Badge */}
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: 'rgba(232, 119, 34, 0.2)',
            border: '1px solid rgba(232, 119, 34, 0.4)',
            borderRadius: '999px',
            padding: '0.4rem 1rem',
            marginBottom: '1.5rem',
            color: '#F5A623',
            fontSize: '0.8rem',
            fontWeight: 600,
            backdropFilter: 'blur(8px)',
          }}
        >
          <Shield size={14} />
          UP Govt. Registered NGO — 80G & 12A Certified
        </motion.div>

        {/* Animated Headline */}
        <h1 style={{
          color: '#fff',
          marginBottom: '1.5rem',
          fontWeight: 800,
          lineHeight: 1.15,
          letterSpacing: '-0.03em',
        }}>
          {headlineWords.map((word, i) => (
            <motion.span
              key={i}
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.5 + i * 0.08,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              style={{
                display: 'inline-block',
                marginRight: '0.3em',
                color: ['Smile', 'Faces'].includes(word) ? '#F5A623' : '#fff',
              }}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        {/* Subtitle */}
        <motion.p
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.3 }}
          style={{
            color: 'rgba(255,255,255,0.8)',
            fontSize: 'clamp(1rem, 2vw, 1.2rem)',
            maxWidth: '600px',
            margin: '0 auto 2.5rem',
            lineHeight: 1.7,
          }}
        >
          NayePankh Foundation empowers underprivileged children through education,
          mentorship, and resources — building wings for a brighter future.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.6 }}
          style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          <a
            href="#donate"
            onClick={handleDonateClick}
            className="btn btn-primary btn-pulse"
            style={{ fontSize: '1rem', padding: '1rem 2.25rem' }}
          >
            <Heart size={18} /> Donate Now
          </a>
          <a
            href="#about"
            onClick={handleLearnClick}
            className="btn btn-outline"
            style={{ fontSize: '1rem', padding: '1rem 2.25rem' }}
          >
            Learn More <ArrowRight size={18} />
          </a>
        </motion.div>

        {/* Hindi Tagline */}
        <motion.p
          initial={shouldReduceMotion ? {} : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 2 }}
          className="devanagari"
          style={{
            color: 'rgba(255,255,255,0.5)',
            fontSize: '0.9rem',
            marginTop: '2rem',
            fontWeight: 600,
          }}
        >
          बदलते भारत की नयी तस्वीर
        </motion.p>
      </div>

      {/* Scroll Down Arrow */}
      <ScrollArrow targetId="about" />
    </section>
  );
}
