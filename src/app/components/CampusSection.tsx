"use client";

import { motion } from 'motion/react';
import Masonry, { ResponsiveMasonry } from 'react-responsive-masonry';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Building, BookOpen, Dumbbell, Coffee, Beaker, Users } from 'lucide-react';
import { useState, useEffect } from 'react';

const campusImages = [
  { src: '/images/campus/lobby.jpg', alt: 'Campus Lobby' },
  { src: '/images/campus/computer-lab.webp', alt: 'Computer Lab' },
  { src: '/images/campus/classroom2.jpg', alt: 'Smart Classroom' },
  { src: '/images/campus/lab.jpg', alt: 'Innovation Lab' },
  { src: '/images/campus/classroom4.jpg', alt: 'Modern Classroom' },
  { src: '/images/campus/classroom3.jpg', alt: 'Learning Space' },
];

const facilities = [
  { icon: Building, title: 'Modern Infrastructure' },
  { icon: BookOpen, title: 'Digital Library' },
  { icon: Dumbbell, title: 'Sports Complex' },
  { icon: Coffee, title: 'Campus Cafeteria' },
  { icon: Beaker, title: 'Research Labs' },
  { icon: Users, title: 'Student Centers' },
];

const campusStats = [
  { value: '100+', label: 'Acres Campus' },
  { value: '50+', label: 'Smart Classrooms' },
  { value: '24/7', label: 'Library Access' },
  { value: '100%', label: 'WiFi Coverage' },
];

export function CampusSection() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <section id="campus" className="jg-section relative overflow-hidden" style={{ background: 'var(--obsidian-800)' }}>
      <div className="absolute top-0 left-[10%] right-[10%] h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(209,173,62,0.3), transparent)' }} />

      <div className="jg-container">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <div className="jg-eyebrow mb-4">Campus Life</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-end">
            <h2 className="jg-title">
              World-Class<br /><em>Campus Facilities</em>
            </h2>
            <p className="jg-body">
              Experience a vibrant campus life with state-of-the-art facilities designed to support your academic and personal growth.
            </p>
          </div>
        </motion.div>

        {/* Facility icons — grid */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 border border-[rgba(209,173,62,0.12)] rounded-xl overflow-hidden mb-12"
        >
          {facilities.map((f, i) => (
            <div key={i} className={`flex flex-col items-center justify-center gap-2.5 p-6 md:p-6 border-b lg:border-b-0 lg:border-r border-[rgba(209,173,62,0.1)] facility-chip cursor-pointer transition-colors ${i % 2 === 0 ? 'border-r md:border-r' : 'md:border-r'} ${i === facilities.length - 1 ? 'lg:border-r-0' : ''}`} style={{
              background: 'var(--obsidian-700)',
            }}>
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{
                background: 'linear-gradient(135deg, rgba(209,173,62,0.15), rgba(194,20,0,0.08))',
                border: '1px solid rgba(209,173,62,0.2)',
              }}>
                <f.icon size={16} style={{ color: 'var(--jg-gold)' }} />
              </div>
              <span className="text-center font-medium tracking-wide" style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--cream-400)' }}>
                {f.title}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Gallery masonry */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 min-h-[500px]"
        >
          {isMounted && (
            <ResponsiveMasonry columnsCountBreakPoints={{ 350: 1, 750: 2, 900: 3 }}>
              <Masonry gutter="0.875rem">
                {campusImages.map((img, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="relative rounded-xl overflow-hidden cursor-pointer gallery-item group"
                >
                  <ImageWithFallback src={img.src} alt={img.alt} className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105 block" />
                  <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{
                    background: 'linear-gradient(to top, rgba(7,7,9,0.8) 0%, transparent 50%)',
                  }} />
                  <div className="absolute bottom-4 left-4 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 text-lg" style={{
                    fontFamily: 'var(--font-display)', color: 'var(--cream-100)',
                  }}>
                    {img.alt}
                  </div>
                  {/* Gold corner on first image */}
                  {i === 0 && (
                    <div className="absolute top-4 right-4 px-3 py-1 rounded font-bold tracking-widest uppercase text-[0.65rem]" style={{
                      background: 'var(--jg-gold)',
                      fontFamily: 'var(--font-body)',
                      color: 'var(--obsidian-900)',
                    }}>
                      Campus
                    </div>
                  )}
                </motion.div>
              ))}
            </Masonry>
          </ResponsiveMasonry>
          )}
        </motion.div>

        {/* Campus stats */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-0 pt-10 border-t border-[rgba(209,173,62,0.12)]"
        >
          {campusStats.map((s, i) => (
            <div key={i} className={`pr-4 pl-0 lg:px-8 ${i === 0 ? 'lg:pl-0' : ''} ${i % 2 === 0 ? 'border-r border-[rgba(209,173,62,0.1)] lg:border-r' : 'lg:border-r border-[rgba(209,173,62,0.1)]'} ${i === campusStats.length - 1 ? 'lg:border-r-0 lg:pr-0' : ''}`}>
              <div className="text-3xl md:text-4xl font-semibold leading-none" style={{ fontFamily: 'var(--font-display)', color: 'var(--jg-gold)' }}>{s.value}</div>
              <div className="text-xs mt-1.5" style={{ fontFamily: 'var(--font-body)', color: 'var(--cream-500)' }}>{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <style>{`
        .facility-chip:hover { background: var(--obsidian-600) !important; }
      `}</style>
    </section>
  );
}
