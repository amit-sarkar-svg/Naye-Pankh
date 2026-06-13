import SectionWrapper from './ui/SectionWrapper';
import { Newspaper as NewspaperIcon } from 'lucide-react';
import newspaperImg from '../assets/images/newspaper-clippings.png';

const clippings = [
  { id: 1, title: 'Youth-Led NGO Makes Waves in Education', source: 'Dainik Jagran' },
  { id: 2, title: 'NayePankh Foundation Reaches 2 Lakh Beneficiaries', source: 'Amar Ujala' },
  { id: 3, title: 'Student Volunteers Transform Communities', source: 'Hindustan Times' },
  { id: 4, title: 'COVID Warriors: How Students Stepped Up', source: 'The Pioneer' },
];

export default function Newspaper({ hideHeader = false }) {
  return (
    <SectionWrapper id="newspaper">
      <div className="container">
        {!hideHeader && (
          <div style={{ textAlign: 'center' }}>
            <div className="section-badge" style={{ margin: '0 auto 1rem' }}>
              <NewspaperIcon size={14} /> Media Recognition
            </div>
            <h2 className="section-title">In The <span style={{ color: 'var(--accent)' }}>News</span></h2>
            <p className="section-subtitle" style={{ margin: '0 auto 2.5rem' }}>
              Our work has been recognized by leading national and regional media outlets.
            </p>
          </div>
        )}

        <div style={{
          display: 'flex',
          gap: '1.5rem',
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          paddingBottom: '1rem',
          cursor: 'grab',
          WebkitOverflowScrolling: 'touch',
          scrollbarWidth: 'thin',
        }}>
          {clippings.map((clip) => (
            <div
              key={clip.id}
              style={{
                minWidth: '280px',
                maxWidth: '320px',
                flex: '0 0 auto',
                scrollSnapAlign: 'start',
                background: 'var(--card-bg)',
                border: '1px solid var(--border)',
                borderRadius: '0.75rem',
                overflow: 'hidden',
                boxShadow: 'var(--shadow)',
                transition: 'transform 0.3s, box-shadow 0.3s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'var(--shadow)'; }}
            >
              <div className="img-zoom-container" style={{ height: '200px' }}>
                <img
                  src={newspaperImg}
                  alt={`Newspaper clipping: ${clip.title}`}
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: `${clip.id * 25}% center` }}
                />
              </div>
              <div style={{ padding: '1rem' }}>
                <h4 style={{ fontSize: '0.95rem', marginBottom: '0.35rem', lineHeight: 1.3 }}>{clip.title}</h4>
                <p style={{ fontSize: '0.78rem', color: 'var(--accent)', fontWeight: 600 }}>{clip.source}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
