import { motion } from 'motion/react';
import { Award, BookOpen, Users } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const faculty = [
  { name: 'Dr. Nandita Patel', designation: 'Dean of Management', image: '/images/events/inauguration.webp', expertise: 'Strategic Management' },
  { name: 'Dr. Amit Shah', designation: 'Professor of Engineering', image: '/images/events/felicitation.webp', expertise: 'Robotics & Automation' },
  { name: 'Prof. Kavita Mehta', designation: 'Head of Research', image: '/images/events/award.webp', expertise: 'Innovation & R&D' },
  { name: 'Dr. Rajiv Desai', designation: 'Professor of Commerce', image: '/images/events/inauguration.webp', expertise: 'Finance & Economics' },
];

const facultyStats = [
  { icon: Award, value: '200+', label: 'Expert Faculty', sub: 'From academia & industry' },
  { icon: BookOpen, value: '1000+', label: 'Research Publications', sub: 'Peer-reviewed journals' },
  { icon: Users, value: '25+', label: 'Years Avg. Experience', sub: 'Mentorship-driven education' },
];

export function FacultySection() {
  return (
    <section id="faculty" className="jg-section" style={{ background: 'var(--obsidian-700)', position: 'relative' }}>
      <div style={{ position: 'absolute', top: 0, left: '10%', right: '10%', height: '1px', background: 'linear-gradient(to right, transparent, rgba(209,173,62,0.3), transparent)' }} />

      <div className="jg-container">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '3.5rem' }}
        >
          <div className="jg-eyebrow" style={{ justifyContent: 'center', marginBottom: '1rem' }}>Faculty Members</div>
          <h2 className="jg-title" style={{ textAlign: 'center', marginBottom: '1rem' }}>
            Learn from the <em>Best Minds</em>
          </h2>
          <p className="jg-body" style={{ maxWidth: '520px', margin: '0 auto' }}>
            Our distinguished faculty bring decades of industry experience and academic excellence to guide you toward success.
          </p>
        </motion.div>

        {/* Faculty grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {faculty.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              style={{ position: 'relative', overflow: 'hidden', borderRadius: '0.75rem', cursor: 'pointer' }}
              className="faculty-card"
            >
              {/* Image */}
              <div style={{ height: '280px', overflow: 'hidden', position: 'relative' }}>
                <ImageWithFallback
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                  style={{ transition: 'transform 0.55s ease' }}
                />
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to top, rgba(7,7,9,0.9) 0%, rgba(7,7,9,0.1) 60%)',
                }} />
                {/* Expertise tag */}
                <div style={{
                  position: 'absolute', top: '0.875rem', left: '0.875rem',
                  padding: '0.25rem 0.75rem',
                  background: 'rgba(13,13,18,0.75)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(209,173,62,0.3)',
                  borderRadius: '0.25rem',
                  fontFamily: 'var(--font-body)', fontSize: '0.65rem', fontWeight: 600,
                  color: 'var(--jg-gold)', letterSpacing: '0.08em', textTransform: 'uppercase',
                }}>
                  {member.expertise}
                </div>
              </div>

              {/* Info */}
              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                padding: '1.25rem',
                background: 'var(--obsidian-700)',
                borderTop: '1px solid rgba(209,173,62,0.15)',
              }}>
                <h3 style={{
                  fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 500,
                  color: 'var(--cream-100)', marginBottom: '0.25rem',
                }}>
                  {member.name}
                </h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'var(--cream-500)' }}>
                  {member.designation}
                </p>
                {/* Gold underline on hover */}
                <div style={{ height: '1.5px', background: 'var(--jg-gold)', marginTop: '0.875rem', transform: 'scaleX(0)', transformOrigin: 'left', transition: 'transform 0.3s ease' }} className="faculty-rule" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {facultyStats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="jg-card"
              style={{ padding: '2rem' }}
            >
              <div style={{
                width: '2.75rem', height: '2.75rem',
                background: 'linear-gradient(135deg, rgba(209,173,62,0.15), rgba(194,20,0,0.1))',
                border: '1px solid rgba(209,173,62,0.2)',
                borderRadius: '0.625rem',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '1.25rem',
              }}>
                <s.icon size={18} style={{ color: 'var(--jg-gold)' }} />
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.25rem', fontWeight: 600, color: 'var(--cream-100)', lineHeight: 1, marginBottom: '0.375rem' }}>
                {s.value}
              </div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: 500, color: 'var(--cream-300)', marginBottom: '0.25rem' }}>
                {s.label}
              </div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'var(--cream-500)' }}>
                {s.sub}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .faculty-card:hover img { transform: scale(1.06); }
        .faculty-card:hover .faculty-rule { transform: scaleX(1); }
      `}</style>
    </section>
  );
}
