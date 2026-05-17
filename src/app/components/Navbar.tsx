'use client';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Programs', href: '#programs' },
  { name: 'Campus', href: '#campus' },
  { name: 'Placements', href: '#' },
  { name: 'Research', href: '#' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoHovered, setLogoHovered] = useState(false);
  const [animKey, setAnimKey] = useState(0); // forces SVG animation restart
  const [tooltip, setTooltip] = useState(false);
  const logoRef = useRef<HTMLAnchorElement>(null);

  // Magnetic / tilt effect values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 200, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 200, damping: 20 });
  const rotateX = useTransform(springY, [-30, 30], [8, -8]);
  const rotateY = useTransform(springX, [-30, 30], [-8, 8]);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const handleLogoMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    mouseX.set(e.clientX - cx);
    mouseY.set(e.clientY - cy);
  };

  const handleLogoMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setLogoHovered(false);
    setTooltip(false);
  };

  const handleLogoMouseEnter = () => {
    setLogoHovered(true);
    // Restart the SVG draw animation by remounting the img
    setAnimKey(k => k + 1);
    setTimeout(() => setTooltip(true), 400);
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? 'rgba(13,13,18,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(209,173,62,0.12)' : '1px solid transparent',
        transition: 'background 0.4s, border-color 0.4s, backdrop-filter 0.4s',
      }}
    >
      <div className="jg-container">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '5rem' }}>

          {/* ── Interactive Logo cluster ───────────────────────────────── */}
          <motion.a
            ref={logoRef}
            href="#"
            onClick={handleLogoClick}
            onMouseEnter={handleLogoMouseEnter}
            onMouseLeave={handleLogoMouseLeave}
            onMouseMove={handleLogoMouseMove}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.875rem',
              textDecoration: 'none',
              position: 'relative',
              perspective: '600px',
              cursor: 'pointer',
            }}
          >
            {/* 3-D tilt container */}
            <motion.div
              style={{
                display: 'flex', alignItems: 'center', gap: '0.875rem',
                rotateX, rotateY,
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Animated logo pill */}
              <motion.div
                animate={{
                  scale: logoHovered ? 1.08 : 1,
                  boxShadow: logoHovered
                    ? '0 0 0 2px rgba(209,173,62,0.5), 0 0 28px rgba(209,173,62,0.35), 0 0 60px rgba(209,173,62,0.15)'
                    : '0 0 20px rgba(209,173,62,0.2)',
                }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  background: '#fff',
                  borderRadius: '0.625rem',
                  padding: '0.35rem 0.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Shimmer sweep on hover */}
                <AnimatePresence>
                  {logoHovered && (
                    <motion.div
                      key="shimmer"
                      initial={{ x: '-120%', skewX: -15 }}
                      animate={{ x: '220%' }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.55, ease: 'easeOut' }}
                      style={{
                        position: 'absolute', top: 0, bottom: 0,
                        width: '40%',
                        background: 'linear-gradient(90deg, transparent, rgba(209,173,62,0.35), transparent)',
                        pointerEvents: 'none',
                        zIndex: 1,
                      }}
                    />
                  )}
                </AnimatePresence>

                {/* SVG — key change restarts its CSS animations */}
                <img
                  key={animKey}
                  src="/images/logo/logo-animation.svg"
                  alt=""
                  style={{ height: '2.25rem', width: 'auto', display: 'block', position: 'relative', zIndex: 2 }}
                />
              </motion.div>

              {/* Divider — pulses gold on hover */}
              <motion.span
                animate={{
                  background: logoHovered
                    ? 'rgba(209,173,62,0.8)'
                    : 'rgba(209,173,62,0.3)',
                  boxShadow: logoHovered ? '0 0 6px rgba(209,173,62,0.5)' : 'none',
                }}
                transition={{ duration: 0.3 }}
                style={{ width: '1px', height: '2rem', flexShrink: 0, display: 'block' }}
              />

              {/* Static logo — slides right on hover */}
              <motion.img
                src="/images/logo/jg-logo.svg"
                alt="JG University"
                animate={{
                  x: logoHovered ? 3 : 0,
                  filter: scrolled
                    ? (logoHovered ? 'drop-shadow(0 0 6px rgba(209,173,62,0.6))' : 'none')
                    : (logoHovered ? 'brightness(0) invert(1) drop-shadow(0 0 6px rgba(209,173,62,0.8))' : 'brightness(0) invert(1)'),
                }}
                transition={{ duration: 0.3 }}
                style={{ height: '2.25rem', width: 'auto' }}
              />
            </motion.div>

            {/* Tooltip */}
            <AnimatePresence>
              {tooltip && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 0.75rem)',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: 'rgba(13,13,18,0.96)',
                    border: '1px solid rgba(209,173,62,0.3)',
                    borderRadius: '0.375rem',
                    padding: '0.5rem 1rem',
                    whiteSpace: 'nowrap',
                    pointerEvents: 'none',
                    zIndex: 200,
                  }}
                >
                  {/* Arrow */}
                  <div style={{
                    position: 'absolute', top: '-5px', left: '50%', transform: 'translateX(-50%)',
                    width: '8px', height: '8px',
                    background: 'rgba(13,13,18,0.96)',
                    border: '1px solid rgba(209,173,62,0.3)',
                    borderRight: 'none', borderBottom: 'none',
                    rotate: '45deg',
                  }} />
                  <span style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    color: 'var(--jg-gold)',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                  }}>
                    JG University
                  </span>
                  <span style={{
                    display: 'block',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.675rem',
                    color: 'var(--cream-500)',
                    marginTop: '0.1rem',
                  }}>
                    Excellence by Choice · Back to top ↑
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.a>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i + 0.2 }}
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.8125rem',
                  fontWeight: 500,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--cream-300)',
                  textDecoration: 'none',
                  position: 'relative',
                  padding: '0.25rem 0',
                  transition: 'color 0.25s',
                }}
                className="nav-link"
              >
                {link.name}
              </motion.a>
            ))}
            <motion.a
              href="#"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="jg-btn-primary"
              style={{ textDecoration: 'none', fontSize: '0.8rem' }}
            >
              Apply Now
            </motion.a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden"
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: 'var(--cream-200)', padding: '0.5rem',
            }}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              background: 'var(--obsidian-800)',
              borderTop: '1px solid rgba(209,173,62,0.12)',
              overflow: 'hidden',
            }}
          >
            <div style={{ padding: '1.5rem 2rem 2rem' }}>
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    display: 'block',
                    padding: '0.875rem 0',
                    borderBottom: '1px solid rgba(209,173,62,0.08)',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--cream-300)',
                    textDecoration: 'none',
                  }}
                >
                  {link.name}
                </a>
              ))}
              <div style={{ marginTop: '1.5rem' }}>
                <a href="#" className="jg-btn-primary" style={{ textDecoration: 'none', width: '100%', justifyContent: 'center' }}>
                  Apply Now
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -2px; left: 0; right: 0;
          height: 1.5px;
          background: var(--jg-gold);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.25s ease;
        }
        .nav-link:hover { color: var(--cream-100) !important; }
        .nav-link:hover::after { transform: scaleX(1); }
      `}</style>
    </motion.nav>
  );
}
