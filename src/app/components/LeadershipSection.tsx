import { motion } from 'motion/react';
import { Quote } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const leaders = [
  {
    name: 'M P Chandran',
    title: 'Chancellor',
    image: '/images/events/award.webp',
    quote: 'Education is not just about acquiring knowledge; it is about transforming lives and building a better tomorrow.',
    message: `JG University stands as a beacon of academic excellence, innovation, and student empowerment. Since our establishment, we have been committed to creating an institution that blends traditional values with modern innovation — preparing students not just for careers, but for life.\n\nOur focus on holistic development, industry partnerships, and research-driven learning ensures that every student who walks through our doors is equipped to make a meaningful impact on the world.`,
    stats: [{ label: 'Years Experience', value: '30+' }, { label: 'Awards Won', value: '20+' }, { label: 'Publications', value: '50+' }],
  },
  {
    name: 'Dr. K. A. Patel',
    title: 'Vice Chancellor',
    image: '/images/events/inauguration.webp',
    quote: 'We believe in the power of education to transform societies, communities, and individual lives.',
    message: `Our academic leadership is dedicated to nurturing the next generation of leaders, innovators, and changemakers. Through rigorous academic programs, world-class faculty, and state-of-the-art infrastructure, we create an environment where curiosity thrives.\n\nTogether, we are shaping an institution recognised for its research, student development, and contributions to the nation's growth.`,
    stats: [{ label: 'Years Experience', value: '25+' }, { label: 'Research Papers', value: '100+' }, { label: 'PhD Guided', value: '40+' }],
  },
];

export function LeadershipSection() {
  return (
    <section className="jg-section relative" style={{ background: 'var(--obsidian-700)' }}>
      <div className="absolute top-0 left-[10%] right-[10%] h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(209,173,62,0.3), transparent)' }} />

      <div className="jg-container">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="jg-eyebrow justify-center mb-4">Our Leaders</div>
          <h2 className="jg-title mb-4">
            Visionary <em>Leadership</em>
          </h2>
          <p className="jg-body max-w-[480px] mx-auto">
            Guided by experienced academic and industry leaders committed to institutional excellence and student empowerment.
          </p>
        </motion.div>

        {/* Leader entries */}
        <div className="flex flex-col gap-16 md:gap-24">
          {leaders.map((leader, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className={`grid grid-cols-1 gap-12 lg:gap-16 items-center ${i % 2 === 0 ? 'lg:grid-cols-[1fr_1.4fr]' : 'lg:grid-cols-[1.4fr_1fr]'}`}
            >
              {/* Image */}
              <div className={`relative ${i % 2 === 0 ? 'order-1 lg:order-1' : 'order-1 lg:order-2'}`}>
                <div className="relative rounded-xl overflow-hidden">
                  <ImageWithFallback
                    src={leader.image}
                    alt={leader.name}
                    className="w-full object-cover h-[340px] md:h-[460px]"
                  />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(7,7,9,0.8) 0%, transparent 50%)' }} />
                  {/* Name plate */}
                  <div className="absolute bottom-6 left-6 p-4 md:px-5 md:py-4 rounded-lg" style={{
                    background: 'rgba(13,13,18,0.88)',
                    backdropFilter: 'blur(12px)',
                    border: '1px solid rgba(209,173,62,0.25)',
                  }}>
                    <div className="text-lg md:text-xl font-semibold" style={{ fontFamily: 'var(--font-display)', color: 'var(--cream-100)' }}>{leader.name}</div>
                    <div className="text-xs mt-1" style={{ fontFamily: 'var(--font-body)', color: 'var(--jg-gold)' }}>{leader.title}, JG University</div>
                  </div>
                </div>
                {/* Decorative offset frame */}
                <div className="absolute -top-3 w-16 h-16 rounded-lg -z-10 opacity-60 hidden md:block" style={{
                  [i % 2 === 0 ? 'right' : 'left']: '-0.75rem',
                  background: 'linear-gradient(135deg, var(--jg-gold), var(--jg-crimson))',
                }} />
              </div>

              {/* Content */}
              <div className={i % 2 === 0 ? 'order-2 lg:order-2' : 'order-2 lg:order-1'}>
                {/* Blockquote */}
                <div className="relative mb-7">
                  <Quote className="absolute -top-2 -left-2 w-10 h-10" style={{ color: 'rgba(209,173,62,0.15)' }} />
                  <blockquote className="pl-6 border-l-2 font-light italic" style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.25rem, 2vw, 1.625rem)',
                    color: 'var(--cream-100)',
                    lineHeight: 1.45,
                    borderColor: 'var(--jg-gold)',
                  }}>
                    "{leader.quote}"
                  </blockquote>
                </div>

                {/* Message */}
                <div className="text-sm leading-relaxed whitespace-pre-line mb-7" style={{ fontFamily: 'var(--font-body)', color: 'var(--cream-500)' }}>
                  {leader.message}
                </div>

                {/* Link */}
                <button className="flex items-center gap-2 bg-none border-none cursor-pointer p-0 text-xs font-semibold tracking-wider uppercase mb-8" style={{
                  fontFamily: 'var(--font-body)',
                  color: 'var(--jg-gold)',
                }}>
                  View Full Message →
                </button>

                {/* Stat row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {leader.stats.map((s, si) => (
                    <div key={si} className="p-5 rounded-lg text-center" style={{
                      background: 'var(--obsidian-600)',
                      border: '1px solid rgba(209,173,62,0.12)',
                    }}>
                      <div className="text-2xl md:text-3xl font-semibold leading-none" style={{ fontFamily: 'var(--font-display)', color: 'var(--jg-gold)' }}>{s.value}</div>
                      <div className="text-[0.725rem] mt-1.5" style={{ fontFamily: 'var(--font-body)', color: 'var(--cream-500)' }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
