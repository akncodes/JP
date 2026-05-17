'use client';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Users, Award, TrendingUp, GraduationCap, ChevronDown } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState, useEffect } from 'react';

const slides = [
  {
    src: '/images/campus/lobby.jpg',
    alt: 'JG University Campus',
    eyebrow: 'Best University in Ahmedabad',
    heading: ['Building Future', 'Leaders Through'],
    accent: 'Innovation & Excellence',
    sub: 'Established in 2019 — delivering industry-oriented, skill-based education that empowers students to lead, innovate, and grow.',
  },
  {
    src: '/images/events/award.webp',
    alt: 'JG University Awards',
    eyebrow: 'Excellence by Choice',
    heading: ['Recognized for', 'Academic'],
    accent: 'Excellence & Innovation',
    sub: 'Award-winning institution fostering research, entrepreneurship, and career-focused education for the next generation.',
  },
  {
    src: '/images/events/concert.webp',
    alt: 'JG University Events',
    eyebrow: 'JG YCF 2.0',
    heading: ['Vibrant Campus Life &', ''],
    accent: 'Unforgettable Experiences',
    sub: 'Beyond academics — a thriving campus culture with events, fests, and opportunities that shape you into a complete professional.',
  },
];

const stats = [
  { icon: Users, value: '15,000+', label: 'Students' },
  { icon: Award, value: '95%', label: 'Placement Rate' },
  { icon: TrendingUp, value: '500+', label: 'Industry Partners' },
  { icon: GraduationCap, value: 'A+', label: 'NAAC Rating' },
];

export function HeroSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive(p => (p + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, []);

  const slide = slides[active];

  return (
    <section id="home" className="relative min-h-screen flex items-end overflow-hidden" style={{ background: 'var(--obsidian-900)' }}>

      {/* Full-bleed background images */}
      {slides.map((s, i) => (
        <div key={i} className="absolute inset-0" style={{
          opacity: i === active ? 1 : 0,
          transition: 'opacity 1.2s ease',
        }}>
          <ImageWithFallback src={s.src} alt={s.alt} className="w-full h-full object-cover" />
          {/* Deep gradient vignette */}
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to right, rgba(7,7,9,0.92) 0%, rgba(7,7,9,0.6) 55%, rgba(7,7,9,0.15) 100%)',
          }} />
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to top, rgba(7,7,9,0.9) 0%, transparent 50%)',
          }} />
        </div>
      ))}

      {/* Decorative thin gold vertical line */}
      <div className="absolute left-[10%] top-[15%] bottom-[15%] w-px hidden lg:block" style={{
        background: 'linear-gradient(to bottom, transparent, rgba(209,173,62,0.4), transparent)',
      }} />

      {/* Main content */}
      <div className="jg-container relative z-10 pt-32 pb-24 w-full">
        <div className="max-w-[780px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Eyebrow */}
              <div className="jg-eyebrow mb-6">
                {slide.eyebrow}
              </div>

              {/* Main heading */}
              <h1 className="font-semibold leading-tight mb-1" style={{
                fontFamily: 'var(--font-display)',
                color: 'var(--cream-100)',
              }}>
                {slide.heading[0]}
                {slide.heading[1] && <><br />{slide.heading[1]}</>}
              </h1>
              <h1 className="font-semibold leading-tight italic mb-8" style={{
                fontFamily: 'var(--font-display)',
                color: 'var(--jg-gold)',
              }}>
                {slide.accent}
              </h1>

              <p className="text-lg leading-relaxed max-w-[560px] mb-10" style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--cream-400)',
              }}>
                {slide.sub}
              </p>

              <div className="flex flex-wrap gap-4 mb-16">
                <a href="#programs" className="jg-btn-primary no-underline w-full sm:w-auto justify-center">
                  Explore Programs <ArrowRight size={16} />
                </a>
                <a href="#" className="jg-btn-outline no-underline w-full sm:w-auto justify-center">
                  Apply Now
                </a>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-0 pt-8 max-w-[620px]"
            style={{ borderTop: '1px solid rgba(209,173,62,0.2)' }}
          >
            {stats.map((stat, i) => (
              <div key={i} className={`pr-4 pl-0 md:px-6 ${i === 0 ? 'md:pl-0' : ''} ${i % 2 === 0 ? 'border-r border-[rgba(209,173,62,0.15)] md:border-r' : 'md:border-r border-[rgba(209,173,62,0.15)]'} ${i === stats.length - 1 ? 'md:border-r-0 md:pr-0' : ''}`}>
                <stat.icon size={16} className="mb-2" style={{ color: 'var(--jg-gold)' }} />
                <div className="font-semibold leading-none text-2xl md:text-3xl" style={{ fontFamily: 'var(--font-display)', color: 'var(--cream-100)' }}>
                  {stat.value}
                </div>
                <div className="text-xs tracking-wide mt-1" style={{ fontFamily: 'var(--font-body)', color: 'var(--cream-500)' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right-side slide selector — editorial thumbnail strip */}
        <div className="hidden xl:flex absolute right-0 top-1/2 -translate-y-1/2 flex-col gap-4 w-[340px]">
          {slides.map((s, i) => (
            <motion.button
              key={i}
              onClick={() => setActive(i)}
              whileHover={{ scale: 1.02 }}
              className="relative rounded-xl overflow-hidden cursor-pointer bg-none p-0"
              style={{
                height: i === active ? '200px' : '80px',
                border: i === active ? '1.5px solid var(--jg-gold)' : '1px solid rgba(209,173,62,0.15)',
                transition: 'height 0.5s cubic-bezier(0.22,1,0.36,1), border-color 0.3s',
              }}
            >
              <ImageWithFallback src={s.src} alt={s.alt} className="w-full h-full object-cover" />
              <div className="absolute inset-0" style={{
                background: i === active
                  ? 'linear-gradient(to top, rgba(7,7,9,0.85) 0%, transparent 60%)'
                  : 'rgba(7,7,9,0.55)',
              }} />
              {i === active && (
                <div className="absolute bottom-4 left-4 text-left">
                  <div className="jg-eyebrow text-[0.65rem] mb-1">
                    {s.eyebrow}
                  </div>
                  <div className="text-base font-medium" style={{ fontFamily: 'var(--font-display)', color: 'var(--cream-100)' }}>
                    {s.accent}
                  </div>
                </div>
              )}
              {i === active && (
                <div className="absolute top-3 right-3 w-2 h-2 rounded-full" style={{
                  background: 'var(--jg-gold)',
                  boxShadow: '0 0 10px var(--jg-gold)',
                }} />
              )}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Slide dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className="h-[2px] border-none rounded-[1px] cursor-pointer p-0"
            style={{
              width: i === active ? '2.5rem' : '1rem',
              background: i === active ? 'var(--jg-gold)' : 'rgba(209,173,62,0.3)',
              transition: 'width 0.35s ease, background 0.35s ease',
            }}
          />
        ))}
      </div>

      {/* Scroll cue */}
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-10 right-10 flex-col items-center gap-1 z-10 hidden md:flex"
      >
        <span className="text-[0.625rem] tracking-[0.2em] uppercase" style={{ fontFamily: 'var(--font-body)', color: 'rgba(209,173,62,0.6)' }}>Scroll</span>
        <ChevronDown size={14} style={{ color: 'rgba(209,173,62,0.6)' }} />
      </motion.div>
    </section>
  );
}
