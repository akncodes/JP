import { motion } from 'motion/react';
import { CheckCircle2, Target, Eye, Lightbulb } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const stats = [
  { value: '2019', label: 'Established' },
  { value: '15,000+', label: 'Active Students' },
  { value: '95%', label: 'Placement Rate' },
  { value: '500+', label: 'Industry Partners' },
];

const features = [
  { icon: Target, title: 'Industry-Integrated Programs', desc: 'Real-world exposure and practical implementation with 500+ leading companies.' },
  { icon: Eye, title: 'Research & Innovation', desc: 'Research-driven education supported by state-of-the-art infrastructure.' },
  { icon: Lightbulb, title: 'Entrepreneurship Support', desc: 'Fostering startup culture and an entrepreneurial mindset from day one.' },
  { icon: CheckCircle2, title: 'Career Development', desc: 'Placement assistance, skill enhancement and career-focused learning paths.' },
];

export function AboutSection() {
  return (
    <section id="about" className="jg-section relative overflow-hidden" style={{ background: 'var(--obsidian-800)' }}>
      {/* Decorative background accent */}
      <div className="absolute right-0 top-0 bottom-0 w-1/3 pointer-events-none" style={{
        background: 'linear-gradient(to left, rgba(209,173,62,0.03), transparent)',
      }} />

      <div className="jg-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left — editorial image block */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Main image */}
            <div className="relative rounded-xl overflow-hidden">
              <ImageWithFallback
                src="/images/campus/classroom1.jpg"
                alt="JG University modern classroom"
                className="w-full object-cover h-[400px] md:h-[520px]"
              />
              {/* Dark overlay */}
              <div className="absolute inset-0" style={{
                background: 'linear-gradient(to top, rgba(7,7,9,0.75) 0%, rgba(7,7,9,0.1) 50%)',
              }} />
              {/* Gold frame accent */}
              <div className="absolute inset-0 rounded-xl pointer-events-none" style={{
                border: '1px solid rgba(209,173,62,0.2)',
              }} />
            </div>

            {/* Floating stat cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="absolute bottom-6 left-6 right-6 grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              {stats.slice(0, 2).map((s, i) => (
                <div key={i} className="rounded-lg p-4" style={{
                  background: 'rgba(13,13,18,0.88)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(209,173,62,0.25)',
                }}>
                  <div className="text-2xl sm:text-3xl font-semibold leading-none" style={{ fontFamily: 'var(--font-display)', color: 'var(--jg-gold)' }}>
                    {s.value}
                  </div>
                  <div className="text-[0.75rem] tracking-wider mt-1" style={{ fontFamily: 'var(--font-body)', color: 'var(--cream-500)' }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* NAAC badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="absolute -top-4 -right-4 w-20 h-20 md:w-24 md:h-24 rounded-xl flex flex-col items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, var(--jg-gold), var(--jg-gold-dim))',
                boxShadow: '0 8px 32px rgba(209,173,62,0.3)',
              }}
            >
              <div className="text-2xl md:text-3xl font-bold leading-none" style={{ fontFamily: 'var(--font-display)', color: 'var(--obsidian-900)' }}>A+</div>
              <div className="text-[0.625rem] font-semibold tracking-widest mt-0.5" style={{ fontFamily: 'var(--font-body)', color: 'var(--obsidian-700)' }}>NAAC</div>
            </motion.div>
          </motion.div>

          {/* Right — content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="jg-eyebrow mb-5">About JG University</div>

            <h2 className="jg-title mb-6 text-3xl md:text-4xl">
              Welcome to <em>JG University</em> — the Best in Ahmedabad
            </h2>

            <p className="jg-body mb-5">
              Established in 2019, JG University is a modern, innovation-driven institution committed to providing quality, industry-oriented education. We blend academic excellence with practical exposure to prepare students for a rapidly evolving world.
            </p>
            <p className="jg-body mb-10">
              Our student-centric approach fosters research, entrepreneurship, and holistic development — creating graduates who don't just enter the workforce, but lead it.
            </p>

            {/* Feature grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {features.map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="jg-card p-4 transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center mb-3" style={{
                    background: 'linear-gradient(135deg, rgba(209,173,62,0.15), rgba(194,20,0,0.1))',
                  }}>
                    <f.icon size={16} style={{ color: 'var(--jg-gold)' }} />
                  </div>
                  <h4 className="text-sm mb-1" style={{ color: 'var(--cream-200)' }}>{f.title}</h4>
                  <p className="text-xs leading-relaxed" style={{ fontFamily: 'var(--font-body)', color: 'var(--cream-500)' }}>{f.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* Bottom stats */}
            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-[rgba(209,173,62,0.12)]">
              {stats.slice(2).map((s, i) => (
                <div key={i}>
                  <div className="text-3xl font-semibold leading-none" style={{ fontFamily: 'var(--font-display)', color: 'var(--cream-100)' }}>
                    {s.value}
                  </div>
                  <div className="text-xs tracking-wider mt-1.5" style={{ fontFamily: 'var(--font-body)', color: 'var(--cream-500)' }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
