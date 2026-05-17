import { motion } from 'motion/react';
import { Facebook, Twitter, Instagram, Linkedin, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const schools = [
  'School of Management', 'School of Engineering & Applied Sciences',
  'School of Commerce', 'School of Law', 'School of Design',
  'School of Emerging Technologies', 'School of Allied Healthcare',
];

const quickLinks = [
  { label: 'Programs', href: '#programs' },
  { label: 'Campus', href: '#campus' },
  { label: 'Placements', href: '#' },
  { label: 'Research', href: '#' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
  { label: 'Apply Now', href: '#' },
];

const social = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

export function Footer() {
  return (
    <footer style={{ background: 'var(--obsidian-900)', borderTop: '1px solid rgba(209,173,62,0.12)' }}>

      {/* Main footer */}
      <div className="jg-container py-16 px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.4fr_1fr] gap-10 lg:gap-12">

          {/* Brand */}
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            {/* Logos */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', marginBottom: '1.25rem' }}>
              <div style={{ background: '#fff', borderRadius: '0.5rem', padding: '0.3rem 0.4rem' }}>
                <img src="/images/logo/logo-animation.svg" alt="" style={{ height: '2rem', width: 'auto', display: 'block' }} />
              </div>
              <span style={{ width: '1px', height: '1.5rem', background: 'rgba(209,173,62,0.3)' }} />
              <img src="/images/logo/jg-logo.svg" alt="JG University" style={{ height: '2rem', width: 'auto', filter: 'brightness(0) invert(1)' }} />
            </div>

            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 500, color: 'var(--cream-100)', marginBottom: '0.375rem' }}>JG University</div>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--jg-gold)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '1rem' }}>
              Excellence by Choice
            </div>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.825rem', color: 'var(--cream-500)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
              The best university in Ahmedabad, established in 2019 — delivering industry-integrated, innovation-driven education for the leaders of tomorrow.
            </p>

            <div style={{ display: 'flex', gap: '0.625rem' }}>
              {social.map((s, i) => (
                <a key={i} href={s.href} aria-label={s.label} style={{
                  width: '2.25rem', height: '2.25rem',
                  background: 'var(--obsidian-600)',
                  border: '1px solid rgba(209,173,62,0.12)',
                  borderRadius: '0.375rem',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--cream-400)',
                  transition: 'border-color 0.25s, color 0.25s, background 0.25s',
                }} className="social-icon">
                  <s.icon size={15} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--cream-400)', marginBottom: '1.25rem' }}>
              Quick Links
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <a href={link.href} style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--cream-500)', textDecoration: 'none', transition: 'color 0.25s', display: 'flex', alignItems: 'center', gap: '0.5rem' }} className="footer-link">
                    <span style={{ width: '0', height: '1px', background: 'var(--jg-gold)', transition: 'width 0.25s', display: 'inline-block' }} className="footer-link-bar" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Schools */}
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--cream-400)', marginBottom: '1.25rem' }}>
              Schools
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              {schools.map((school, i) => (
                <li key={i}>
                  <a href="#" style={{ fontFamily: 'var(--font-body)', fontSize: '0.825rem', color: 'var(--cream-500)', textDecoration: 'none', transition: 'color 0.25s', display: 'flex', alignItems: 'center', gap: '0.5rem' }} className="footer-link">
                    <span style={{ width: '0', height: '1px', background: 'var(--jg-gold)', transition: 'width 0.25s', display: 'inline-block' }} className="footer-link-bar" />
                    {school}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--cream-400)', marginBottom: '1.25rem' }}>
              Contact
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { Icon: MapPin, text: 'JG University, Ahmedabad, Gujarat – 382 715, India' },
                { Icon: Phone, text: '+91 79-XXXX-XXXX' },
                { Icon: Mail, text: 'info@jgu.edu.in' },
              ].map(({ Icon, text }, i) => (
                <div key={i} style={{ display: 'flex', gap: '0.625rem', alignItems: 'flex-start' }}>
                  <Icon size={14} style={{ color: 'var(--jg-gold)', marginTop: '0.125rem', flexShrink: 0 }} />
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.825rem', color: 'var(--cream-500)', lineHeight: 1.5 }}>{text}</span>
                </div>
              ))}
            </div>

            {/* Admissions pill */}
            <div style={{
              marginTop: '1.5rem',
              padding: '1rem',
              background: 'rgba(209,173,62,0.06)',
              border: '1px solid rgba(209,173,62,0.2)',
              borderRadius: '0.5rem',
            }}>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', fontWeight: 600, color: 'var(--cream-200)', marginBottom: '0.5rem' }}>
                Admissions Open 2025–26
              </div>
              <a href="#" style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', fontWeight: 600, color: 'var(--jg-gold)', textDecoration: 'none', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                Apply Now →
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid rgba(209,173,62,0.08)' }}>
        <div className="jg-container" style={{ padding: '1.25rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.775rem', color: 'var(--cream-500)', margin: 0 }}>
            © 2025 JG University. All rights reserved. | Best University in Ahmedabad
          </p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((s, i) => (
              <a key={i} href="#" style={{ fontFamily: 'var(--font-body)', fontSize: '0.775rem', color: 'var(--cream-500)', textDecoration: 'none', transition: 'color 0.25s' }} className="footer-link">
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .social-icon:hover { border-color: rgba(209,173,62,0.45) !important; color: var(--jg-gold) !important; background: rgba(209,173,62,0.08) !important; }
        .footer-link:hover { color: var(--cream-200) !important; }
        .footer-link:hover .footer-link-bar { width: 0.75rem !important; }
      `}</style>
    </footer>
  );
}
