"use client";

import { motion } from 'motion/react';
import Masonry from 'react-responsive-masonry';
import { Library, Utensils, Trophy, Building } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState, useEffect } from 'react';

export function Campus() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const campusImages = [
    {
      url: 'https://images.unsplash.com/photo-1664273891579-22f28332f3c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB1bml2ZXJzaXR5JTIwY2FtcHVzJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzc4ODI2NzgzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Modern Campus',
    },
    {
      url: 'https://images.unsplash.com/photo-1728206313441-281ef4ea5d62?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwY2FtcHVzJTIwbGlicmFyeSUyMGJ1aWxkaW5nfGVufDF8fHx8MTc3ODg3NzkzOXww&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Library',
    },
    {
      url: 'https://images.unsplash.com/photo-1775702764288-847dbb75a163?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwc3BvcnRzJTIwZmFjaWxpdGllc3xlbnwxfHx8fDE3Nzg4Nzc5Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Sports Complex',
    },
    {
      url: 'https://images.unsplash.com/photo-1595760867694-fd5132a92955?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwY2FmZXRlcmlhJTIwc3R1ZGVudHN8ZW58MXx8fHwxNzc4ODc3OTM2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Cafeteria',
    },
    {
      url: 'https://images.unsplash.com/photo-1606761568499-6d2451b23c66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwbGVjdHVyZSUyMGhhbGwlMjBjbGFzc3Jvb218ZW58MXx8fHwxNzc4ODc3OTM2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Lecture Hall',
    },
    {
      url: 'https://images.unsplash.com/photo-1581093577421-f561a654a353?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbmdpbmVlcmluZyUyMHRlY2hub2xvZ3klMjBsYWJvcmF0b3J5fGVufDF8fHx8MTc3ODg3NzkzN3ww&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Research Labs',
    },
  ];

  const facilities = [
    {
      icon: Library,
      title: 'World-Class Library',
      description: '100,000+ books & digital resources',
    },
    {
      icon: Building,
      title: 'Modern Infrastructure',
      description: 'State-of-the-art classrooms & labs',
    },
    {
      icon: Trophy,
      title: 'Sports Facilities',
      description: 'Olympic-size pool & sports complex',
    },
    {
      icon: Utensils,
      title: 'Dining Services',
      description: 'Healthy & diverse food options',
    },
  ];

  return (
    <section id="campus" className="py-24 bg-[#F8FAFC]">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-[#7C3AED]/10 px-4 py-2 rounded-full text-[#7C3AED] text-sm font-medium mb-4"
          >
            Our Campus
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-bold text-[#111827] mb-4"
          >
            A Campus Built for Excellence
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg text-[#64748B] max-w-2xl mx-auto"
          >
            Experience a vibrant campus life with modern facilities, green spaces, 
            and everything you need to thrive.
          </motion.p>
        </div>

        {/* Facilities */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {facilities.map((facility, index) => (
            <motion.div
              key={facility.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-[#7C3AED] to-[#EC4899] rounded-xl flex items-center justify-center mb-4">
                <facility.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-[#111827] mb-2">{facility.title}</h3>
              <p className="text-[#64748B] text-sm">{facility.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="min-h-[500px]"
        >
          {isMounted && (
            <Masonry columnsCount={3} gutter="1.5rem">
              {campusImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer"
              >
                <ImageWithFallback
                  src={image.url}
                  alt={image.title}
                  className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white text-xl font-bold">{image.title}</h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </Masonry>
          )}
        </motion.div>
      </div>
    </section>
  );
}
