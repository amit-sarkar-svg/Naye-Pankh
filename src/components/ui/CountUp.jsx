import { useCountUp } from '../../hooks/useCountUp';

/**
 * Animated counter display that counts up when scrolled into view.
 *
 * @param {number} target - Number to count up to
 * @param {string} suffix - Text after number (e.g. '+')
 * @param {string} label - Description below number
 * @param {number} duration - Animation duration in ms
 * @param {number} delay - Delay before starting
 */
export default function CountUp({
  target,
  suffix = '+',
  label,
  duration = 2000,
  delay = 0,
  style = {},
  numberStyle = {},
  labelStyle = {},
}) {
  const { count, ref } = useCountUp(target, duration, delay);

  return (
    <div ref={ref} style={{ textAlign: 'center', ...style }}>
      <span
        style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 800,
          fontSize: 'clamp(2rem, 5vw, 3rem)',
          color: 'var(--accent)',
          lineHeight: 1.1,
          display: 'block',
          ...numberStyle,
        }}
      >
        {count.toLocaleString()}{suffix}
      </span>
      {label && (
        <span
          style={{
            fontSize: 'clamp(0.8rem, 1.5vw, 0.95rem)',
            color: 'var(--text-muted)',
            fontWeight: 500,
            marginTop: '0.35rem',
            display: 'block',
            ...labelStyle,
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
}
