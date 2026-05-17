import { motion } from 'motion/react';
import { ArrowRight, BookOpen, GraduationCap, FlaskConical, Award } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const categories = [
  {
    label: 'Undergraduate', icon: BookOpen,
    programs: ['BBA', 'B.Com', 'B.Tech', 'B.Sc', 'BCA', 'LLB', 'B.Design'],
    image: '/images/campus/classroom2.jpg',
    color: 'rgba(209,173,62,0.8)',
    desc: 'Foundation degrees designed to build industry-ready skills',
  },
  {
    label: 'Postgraduate', icon: GraduationCap,
    programs: ['MBA', 'M.Com', 'M.Tech', 'M.Sc', 'MCA', 'LLM'],
    image: '/images/campus/lab.jpg',
    color: 'rgba(194,20,0,0.8)',
    desc: 'Advanced programs with deep industry integration and research',
  },
  {
    label: 'Doctoral', icon: FlaskConical,
    programs: ['Ph.D. (Management)', 'Ph.D. (Engineering)', 'Ph.D. (Commerce)', 'Ph.D. (Science)'],
    image: '/images/campus/office3.jpg',
    color: 'rgba(209,173,62,0.65)',
    desc: 'Research-driven doctoral programs led by expert faculty',
  },
  {
    label: 'Certificate', icon: Award,
    programs: ['AI & Data Science', 'Digital Marketing', 'Financial Analytics', 'Cybersecurity', 'Product Design'],
    image: '/images/campus/classroom4.jpg',
    color: 'rgba(194,20,0,0.65)',
    desc: 'Skill-enhancing short-term courses in emerging technologies',
  },
];

const schools = [
  { name: 'Management', programs: 'BBA · MBA' },
  { name: 'Engineering & Applied Sciences', programs: 'B.Tech · M.Tech' },
  { name: 'Commerce', programs: 'B.Com · M.Com' },
  { name: 'Law', programs: 'LLB · LLM' },
  { name: 'Design', programs: 'B.Design' },
  { name: 'Emerging Technologies', programs: 'AI · Data Science' },
  { name: 'Allied Healthcare', programs: 'Health Sciences' },
];

export function ProgramsSection() {
  return (
    <section id="programs" className="jg-section" style={{ background: 'var(--obsidian-700)', position: 'relative' }}>
      {/* Subtle top border accent */}
      <div style={{ position: 'absolute', top: 0, left: '10%', right: '10%', height: '1px', background: 'linear-gradient(to right, transparent, rgba(209,173,62,0.3), transparent)' }} />

      <div className="jg-container">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '3.5rem', gap: '2rem', flexWrap: 'wrap' }}
        >
          <div>
            <div className="jg-eyebrow" style={{ marginBottom: '1rem' }}>Academic Programs</div>
            <h2 className="jg-title">
              Discover Your Path<br />to <em>Success</em>
            </h2>
          </div>
          <p className="jg-body" style={{ maxWidth: '420px', flexShrink: 0 }}>
            From undergraduate to doctoral studies — a rich portfolio across 7 schools designed to shape future leaders.
          </p>
        </motion.div>

        {/* Program cards — editorial magazine grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1px] mb-16 rounded-xl overflow-hidden" style={{ background: 'rgba(209,173,62,0.08)' }}>
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              style={{ position: 'relative', cursor: 'pointer', overflow: 'hidden', height: '420px' }}
              className="program-card"
            >
              <ImageWithFallback src={cat.image} alt={cat.label} className="w-full h-full object-cover" style={{ transition: 'transform 0.6s ease' }} />
              {/* Gradient overlay */}
              <div style={{
                position: 'absolute', inset: 0,
                background: `linear-gradient(to top, rgba(7,7,9,0.95) 0%, rgba(7,7,9,0.4) 50%, rgba(7,7,9,0.05) 100%)`,
                transition: 'opacity 0.4s',
              }} />
              {/* Gold top accent bar */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: '3px',
                background: cat.color,
              }} />
              {/* Icon */}
              <div style={{
                position: 'absolute', top: '1.25rem', left: '1.25rem',
                width: '2.5rem', height: '2.5rem',
                background: 'rgba(13,13,18,0.7)',
                backdropFilter: 'blur(8px)',
                border: `1px solid ${cat.color}`,
                borderRadius: '0.5rem',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <cat.icon size={16} style={{ color: cat.color }} />
              </div>
              {/* Content */}
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.5rem' }}>
                <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: cat.color, marginBottom: '0.5rem' }}>
                  {cat.label}
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--cream-100)', fontSize: '1.25rem', marginBottom: '0.625rem' }}>
                  {cat.desc}
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem', marginBottom: '1rem' }}>
                  {cat.programs.slice(0, 4).map((p, pi) => (
                    <span key={pi} style={{
                      fontFamily: 'var(--font-body)', fontSize: '0.7rem',
                      padding: '0.2rem 0.625rem',
                      background: 'rgba(255,255,255,0.07)',
                      border: '1px solid rgba(255,255,255,0.12)',
                      borderRadius: '2rem',
                      color: 'var(--cream-300)',
                    }}>
                      {p}
                    </span>
                  ))}
                  {cat.programs.length > 4 && (
                    <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', color: cat.color }}>
                      +{cat.programs.length - 4} more
                    </span>
                  )}
                </div>
                <button style={{
                  display: 'flex', alignItems: 'center', gap: '0.375rem',
                  background: 'none', border: 'none', cursor: 'pointer',
                  fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.1em',
                  textTransform: 'uppercase', color: cat.color,
                  padding: 0,
                }}>
                  Explore <ArrowRight size={12} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Schools — horizontal scroll chips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div className="jg-eyebrow" style={{ fontSize: '0.65rem' }}>Schools & Departments</div>
            <div style={{ flex: 1, height: '1px', background: 'rgba(209,173,62,0.12)' }} />
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '3rem' }}>
            {schools.map((s, i) => (
              <motion.button
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.03 }}
                style={{
                  fontFamily: 'var(--font-body)',
                  background: 'var(--obsidian-600)',
                  border: '1px solid rgba(209,173,62,0.15)',
                  borderRadius: '0.375rem',
                  padding: '0.625rem 1.25rem',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'border-color 0.25s, background 0.25s',
                }}
                className="school-chip"
              >
                <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--cream-200)' }}>
                  School of {s.name}
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--jg-gold)', marginTop: '0.125rem' }}>{s.programs}</div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <div style={{ textAlign: 'center' }}>
          <a href="#" className="jg-btn-primary" style={{ textDecoration: 'none' }}>
            View All Programs <ArrowRight size={15} />
          </a>
        </div>
      </div>

      <style>{`
        .program-card:hover img { transform: scale(1.06); }
        .school-chip:hover { border-color: rgba(209,173,62,0.4) !important; background: var(--obsidian-500) !important; }
      `}</style>
    </section>
  );
}
