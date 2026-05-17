'use client';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useEffect, useState } from 'react';

const testimonials = [
  {
    name: 'Rahul Mehta', role: 'MBA Graduate 2024', company: 'Google',
    image: '/images/events/felicitation.webp', rating: 5,
    text: 'JG University transformed my career. The industry exposure, mentorship, and practical learning approach prepared me for the real world. Landing my dream job at Google was a direct result of the skills I gained here.',
  },
  {
    name: 'Priya Sharma', role: 'Computer Science Graduate 2023', company: 'Microsoft',
    image: '/images/events/inauguration.webp', rating: 5,
    text: 'The research opportunities and state-of-the-art labs gave me hands-on experience that set me apart. The faculty\u2019s dedication to student success is unmatched.',

  },
  {
    name: 'Arjun Singh', role: 'Engineering Graduate 2024', company: 'Amazon',
    image: '/images/events/award.webp', rating: 5,
    text: 'Best decision of my life! The entrepreneurship support and startup incubation helped me launch my own venture alongside my studies. JG University truly nurtures innovation.',
  },
];

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCurrent(p => (p + 1) % testimonials.length), 6000);
    return () => clearInterval(t);
  }, []);

  const prev = () => setCurrent(p => (p - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent(p => (p + 1) % testimonials.length);
  const t = testimonials[current];

  return (
    <section className="jg-section" style={{ background: 'var(--obsidian-900)', position: 'relative', overflow: 'hidden' }}>
      {/* Background cross-hatch pattern */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'radial-gradient(rgba(209,173,62,0.04) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
        pointerEvents: 'none',
      }} />
      <div style={{ position: 'absolute', top: 0, left: '10%', right: '10%', height: '1px', background: 'linear-gradient(to right, transparent, rgba(209,173,62,0.3), transparent)' }} />

      <div className="jg-container relative z-10">

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-10 lg:gap-20 items-center">

          {/* Left — header + stats */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="jg-eyebrow" style={{ marginBottom: '1rem' }}>Student Stories</div>
              <h2 className="jg-title" style={{ marginBottom: '1.5rem' }}>
                What Our<br /><em>Students Say</em>
              </h2>
              <p className="jg-body" style={{ marginBottom: '3rem' }}>
                Hear from our successful alumni who have gone on to achieve great things after JG University.
              </p>

              {/* Summary stats */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {[
                  { value: '4.8/5', label: 'Average Rating' },
                  { value: '5,000+', label: 'Success Stories' },
                  { value: '98%', label: 'Would Recommend' },
                ].map((s, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 600, color: 'var(--jg-gold)', lineHeight: 1, minWidth: '5rem' }}>{s.value}</div>
                    <div style={{ height: '1px', flex: 1, background: 'rgba(209,173,62,0.15)' }} />
                    <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'var(--cream-500)' }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right — testimonial card */}
          <div>
            <div style={{ position: 'relative', minHeight: '360px' }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    background: 'var(--obsidian-700)',
                    border: '1px solid rgba(209,173,62,0.18)',
                    borderRadius: '0.75rem',
                    padding: '2.5rem',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {/* Large decorative quote */}
                  <div style={{
                    position: 'absolute', top: '-1rem', right: '1.5rem',
                    fontFamily: 'Georgia, serif', fontSize: '10rem', lineHeight: 1,
                    color: 'rgba(209,173,62,0.06)',
                    pointerEvents: 'none',
                    userSelect: 'none',
                  }}>"</div>

                  {/* Stars */}
                  <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '1.25rem' }}>
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} size={14} style={{ fill: 'var(--jg-gold)', color: 'var(--jg-gold)' }} />
                    ))}
                  </div>

                  {/* Text */}
                  <p style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.1875rem',
                    fontStyle: 'italic',
                    color: 'var(--cream-200)',
                    lineHeight: 1.6,
                    marginBottom: '2rem',
                    position: 'relative',
                  }}>
                    "{t.text}"
                  </p>

                  {/* Author */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderTop: '1px solid rgba(209,173,62,0.1)', paddingTop: '1.25rem' }}>
                    <div style={{ width: '3rem', height: '3rem', borderRadius: '50%', overflow: 'hidden', border: '1.5px solid rgba(209,173,62,0.3)', flexShrink: 0 }}>
                      <ImageWithFallback src={t.image} alt={t.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', fontWeight: 600, color: 'var(--cream-100)' }}>{t.name}</div>
                      <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.775rem', color: 'var(--jg-gold)' }}>{t.role}</div>
                      <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.725rem', color: 'var(--cream-500)' }}>Now at {t.company}</div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '1.25rem', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', gap: '0.375rem' }}>
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrent(i)}
                      style={{
                        height: '2px', width: i === current ? '2rem' : '0.875rem',
                        background: i === current ? 'var(--jg-gold)' : 'rgba(209,173,62,0.25)',
                        border: 'none', cursor: 'pointer', padding: 0, borderRadius: '1px',
                        transition: 'width 0.35s ease, background 0.35s ease',
                      }}
                    />
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button onClick={prev} style={{ width: '2.25rem', height: '2.25rem', borderRadius: '50%', background: 'var(--obsidian-600)', border: '1px solid rgba(209,173,62,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--cream-300)', transition: 'border-color 0.25s, background 0.25s' }}>
                    <ChevronLeft size={16} />
                  </button>
                  <button onClick={next} style={{ width: '2.25rem', height: '2.25rem', borderRadius: '50%', background: 'var(--jg-gold)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--obsidian-900)', transition: 'background 0.25s' }}>
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
