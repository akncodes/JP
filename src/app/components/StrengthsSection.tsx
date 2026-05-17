import { motion } from 'motion/react';
import { Building2, Lightbulb, Globe2, Rocket, Users, BookOpen, Zap } from 'lucide-react';

const strengths = [
  { icon: Building2, title: 'Industry Integrated Programs', desc: 'Real-world industry exposure and practical implementation through 500+ leading companies, ensuring you graduate job-ready.', span: 2 },
  { icon: Lightbulb, title: 'Innovative & Experiential Learning', desc: 'Creative, hands-on learning methods and innovation-focused pedagogy.', span: 1 },
  { icon: Globe2, title: 'World Class Learning Pedagogy', desc: 'Modern, technology-enabled teaching with a student-focused approach.', span: 1 },
  { icon: Users, title: 'Faculty from Academia & Industry', desc: 'Experienced academicians and industry professionals who bring research excellence and mentorship-driven education.', span: 2 },
  { icon: Rocket, title: 'Entrepreneurship Support', desc: 'Comprehensive startup support with mentorship, incubation, and resources.', span: 1 },
  { icon: BookOpen, title: 'Research Driven Education', desc: 'A culture of inquiry backed by modern labs, publications, and collaboration.', span: 1 },
  { icon: Zap, title: 'Technology Enabled Learning', desc: 'Smart classrooms, digital tools, and emerging technology across all programs.', span: 2 },
];

const bullets = [
  'Industry Integrated Programs', 'Experienced Faculty', 'Research Driven Education',
  'Modern Infrastructure', 'Practical Learning Approach', 'Career Focused Education',
  'Innovation Ecosystem', 'Skill Enhancement Programs', 'Entrepreneurship Support',
  'Placement Assistance', 'Technology Enabled Learning', 'Student Development Programs',
];

export function StrengthsSection() {
  return (
    <section className="jg-section relative" style={{ background: 'var(--obsidian-800)' }}>
      <div className="absolute top-0 left-[10%] right-[10%] h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(209,173,62,0.3), transparent)' }} />

      <div className="jg-container">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <div className="jg-eyebrow justify-center mb-4">Salient Features</div>
          <h2 className="jg-title mb-4">
            Our <em>Key Strengths</em>
          </h2>
          <p className="jg-body max-w-[520px] mx-auto">
            What sets JG University apart — a unique combination of industry integration, innovation, and student-centric education.
          </p>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-[1px] mb-12 rounded-xl overflow-hidden" style={{ background: 'rgba(209,173,62,0.08)' }}>
          {strengths.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className={`p-8 lg:p-10 relative overflow-hidden cursor-default transition-colors strength-cell ${s.span === 2 ? 'lg:col-span-2' : 'lg:col-span-1'}`}
              style={{ background: 'var(--obsidian-700)' }}
            >
              {/* Subtle gold gradient corner */}
              <div className="absolute top-0 right-0 w-24 h-24 pointer-events-none" style={{
                background: 'radial-gradient(circle at top right, rgba(209,173,62,0.08), transparent)',
              }} />

              <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-5 transition-colors strength-icon" style={{
                background: 'linear-gradient(135deg, rgba(209,173,62,0.12), rgba(194,20,0,0.08))',
                border: '1px solid rgba(209,173,62,0.2)',
              }}>
                <s.icon size={20} style={{ color: 'var(--jg-gold)' }} />
              </div>

              <h3 className="text-xl md:text-2xl font-medium mb-3" style={{
                fontFamily: 'var(--font-display)', color: 'var(--cream-100)',
              }}>
                {s.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ fontFamily: 'var(--font-body)', color: 'var(--cream-500)' }}>
                {s.desc}
              </p>

              {/* Bottom accent line on hover */}
              <div className="absolute bottom-0 left-0 right-0 h-[2px] strength-rule" style={{
                background: 'linear-gradient(to right, var(--jg-gold), var(--jg-crimson))',
                transform: 'scaleX(0)', transformOrigin: 'left', transition: 'transform 0.35s ease',
              }} />
            </motion.div>
          ))}
        </div>

        {/* Why JG — bullet chips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-8 md:p-12 rounded-xl"
          style={{
            background: 'var(--obsidian-700)',
            border: '1px solid rgba(209,173,62,0.12)',
          }}
        >
          <div className="flex items-center gap-4 mb-7">
            <div className="jg-eyebrow text-[0.65rem]">Why Students Choose JG University</div>
            <div className="flex-1 h-px" style={{ background: 'rgba(209,173,62,0.12)' }} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {bullets.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="flex items-center gap-2.5"
              >
                <div className="w-[5px] h-[5px] rounded-full flex-shrink-0" style={{ background: 'var(--jg-gold)' }} />
                <span className="text-[0.8125rem]" style={{ fontFamily: 'var(--font-body)', color: 'var(--cream-400)' }}>{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        .strength-cell:hover { background: var(--obsidian-600) !important; }
        .strength-cell:hover .strength-rule { transform: scaleX(1); }
        .strength-cell:hover .strength-icon { border-color: rgba(209,173,62,0.45) !important; background: linear-gradient(135deg, rgba(209,173,62,0.2), rgba(194,20,0,0.12)) !important; }
      `}</style>
    </section>
  );
}
