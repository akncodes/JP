import { motion } from 'motion/react';

const partners = [
  'Yudiz', 'DEV IT', 'Aventus Systems', 'Samyak', 'Asian-African Chamber',
  'Coursera', 'SAP', 'Samsung', 'Acer', 'D2L',
  'SAS', 'MAPPLS', 'Nobl', 'ardorComm', 'TCS',
];

export function PartnersSection() {
  return (
    <section style={{ background: 'var(--obsidian-800)', padding: '4rem 0', overflow: 'hidden', position: 'relative' }}>
      <div style={{ position: 'absolute', top: 0, left: '10%', right: '10%', height: '1px', background: 'linear-gradient(to right, transparent, rgba(209,173,62,0.3), transparent)' }} />

      <div className="jg-container" style={{ marginBottom: '2.5rem' }}>
        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 text-center md:text-left">
          <div className="jg-eyebrow" style={{ whiteSpace: 'nowrap' }}>500+ Industry Partners</div>
          <div className="hidden md:block flex-1 h-px" style={{ background: 'rgba(209,173,62,0.12)' }} />
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--cream-500)' }}>
            Strategic alliances with leading companies & institutions
          </p>
        </div>
      </div>

      {/* Marquee */}
      <div style={{ position: 'relative' }}>
        {/* Fade edges */}
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '8rem', background: 'linear-gradient(to right, var(--obsidian-800), transparent)', zIndex: 1, pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '8rem', background: 'linear-gradient(to left, var(--obsidian-800), transparent)', zIndex: 1, pointerEvents: 'none' }} />

        <div style={{ display: 'flex', overflow: 'hidden' }}>
          <motion.div
            animate={{ x: [0, -2100] }}
            transition={{ x: { repeat: Infinity, repeatType: 'loop', duration: 32, ease: 'linear' } }}
            style={{ display: 'flex', gap: '1rem', paddingRight: '1rem', flexShrink: 0 }}
          >
            {[...partners, ...partners, ...partners].map((p, i) => (
              <div key={i} style={{
                flexShrink: 0,
                height: '3.25rem',
                padding: '0 1.5rem',
                background: 'var(--obsidian-700)',
                border: '1px solid rgba(209,173,62,0.1)',
                borderRadius: '0.375rem',
                display: 'flex',
                alignItems: 'center',
                whiteSpace: 'nowrap',
                fontFamily: 'var(--font-body)',
                fontSize: '0.8125rem',
                fontWeight: 600,
                color: 'var(--cream-400)',
                letterSpacing: '0.04em',
                transition: 'border-color 0.25s, color 0.25s',
              }}>
                {p}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
