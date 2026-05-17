import { motion } from 'motion/react';
import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react';

export function CTASection() {
  return (
    <section id="contact" style={{ position: 'relative', overflow: 'hidden', background: 'var(--obsidian-900)' }}>
      {/* Dramatic gold-to-crimson gradient band */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(135deg, rgba(209,173,62,0.06) 0%, rgba(194,20,0,0.05) 50%, transparent 100%)',
      }} />
      {/* Crosshatch dots */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'radial-gradient(rgba(209,173,62,0.06) 1px, transparent 1px)',
        backgroundSize: '32px 32px',
        pointerEvents: 'none',
      }} />
      {/* Top rule */}
      <div style={{ position: 'absolute', top: 0, left: '10%', right: '10%', height: '1px', background: 'linear-gradient(to right, transparent, rgba(209,173,62,0.4), transparent)' }} />

      <div className="jg-container relative z-10 py-16 md:py-24 px-8">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-24 items-center">

          {/* Left — main CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {/* Badge */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.375rem 1rem',
              background: 'rgba(209,173,62,0.1)',
              border: '1px solid rgba(209,173,62,0.3)',
              borderRadius: '2rem',
              marginBottom: '1.5rem',
              fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600,
              letterSpacing: '0.1em', textTransform: 'uppercase',
              color: 'var(--jg-gold)',
            }}>
              🎓 Admissions Open — 2025–26
            </div>

            <h2 className="jg-title" style={{ marginBottom: '1.25rem' }}>
              Ready to Shape<br />Your <em>Future?</em>
            </h2>

            <p className="jg-body" style={{ marginBottom: '2.5rem', fontSize: '1rem' }}>
              Join thousands of successful students who have transformed their lives at JG University — the Best University in Ahmedabad. Limited seats available.
            </p>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a href="#" className="jg-btn-primary" style={{ textDecoration: 'none' }}>
                Apply Now <ArrowRight size={15} />
              </a>
              <a href="#" className="jg-btn-outline" style={{ textDecoration: 'none' }}>
                Download Brochure
              </a>
            </div>
          </motion.div>

          {/* Right — contact cards */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
          >
            {[
              { Icon: Phone, label: 'Call Admissions', value: '+91 79-XXXX-XXXX', href: 'tel:+917900000000' },
              { Icon: Mail, label: 'Email Us', value: 'admissions@jgu.edu.in', href: 'mailto:admissions@jgu.edu.in' },
              { Icon: MapPin, label: 'Visit Us', value: 'JG University, Ahmedabad, Gujarat – 382 715', href: '#' },
            ].map(({ Icon, label, value, href }, i) => (
              <a
                key={i}
                href={href}
                style={{
                  display: 'flex', alignItems: 'center', gap: '1.25rem',
                  padding: '1.25rem 1.5rem',
                  background: 'var(--obsidian-700)',
                  border: '1px solid rgba(209,173,62,0.12)',
                  borderRadius: '0.625rem',
                  textDecoration: 'none',
                  transition: 'border-color 0.3s, background 0.3s',
                }}
                className="contact-card"
              >
                <div style={{
                  width: '2.75rem', height: '2.75rem', flexShrink: 0,
                  background: 'linear-gradient(135deg, rgba(209,173,62,0.15), rgba(194,20,0,0.08))',
                  border: '1px solid rgba(209,173,62,0.2)',
                  borderRadius: '0.5rem',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon size={16} style={{ color: 'var(--jg-gold)' }} />
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.725rem', color: 'var(--cream-500)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
                    {label}
                  </div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', fontWeight: 500, color: 'var(--cream-200)' }}>
                    {value}
                  </div>
                </div>
              </a>
            ))}
          </motion.div>
        </div>
      </div>

      <style>{`
        .contact-card:hover { border-color: rgba(209,173,62,0.4) !important; background: var(--obsidian-600) !important; }
      `}</style>
    </section>
  );
}
