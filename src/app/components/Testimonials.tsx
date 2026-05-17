import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useEffect, useState } from 'react';

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      name: 'Emma Thompson',
      role: 'MBA Graduate, 2025',
      image: 'https://images.unsplash.com/photo-1517677129300-07b130802f46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWlsaW5nJTIwdW5pdmVyc2l0eSUyMHN0dWRlbnQlMjB3b21hbnxlbnwxfHx8fDE3Nzg4Nzc5NDF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      quote: 'JG University transformed my career. The industry connections and practical learning approach gave me the edge I needed to land my dream job at a Fortune 500 company.',
      rating: 5,
    },
    {
      name: 'David Park',
      role: 'Computer Science, 2024',
      image: 'https://images.unsplash.com/photo-1604494747044-2e080876c5f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMG1hbGUlMjBzdHVkZW50JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc4NzE3MjU3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      quote: 'The faculty here are world-class. They not only teach but mentor you through your journey. The research opportunities are unparalleled.',
      rating: 5,
    },
    {
      name: 'Priya Sharma',
      role: 'AI & ML Graduate, 2025',
      image: 'https://images.unsplash.com/photo-1492462543947-040389c4a66c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGNvbGxlZ2UlMjBzdHVkZW50JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc4ODc3OTQwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      quote: 'The hands-on projects and industry collaborations prepared me for real-world challenges. I graduated with multiple job offers and chose to work at a leading tech company.',
      rating: 5,
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section className="py-24 bg-white overflow-hidden">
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
            Testimonials
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-bold text-[#111827] mb-4"
          >
            What Our Students Say
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg text-[#64748B] max-w-2xl mx-auto"
          >
            Hear from our alumni and current students about their transformative 
            experiences at JG University.
          </motion.p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative bg-white/70 backdrop-blur-sm rounded-3xl p-8 border border-gray-100 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
            >
              {/* Glassmorphism Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#7C3AED]/5 to-[#EC4899]/5 rounded-3xl"></div>

              {/* Content */}
              <div className="relative">
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#F59E0B] text-[#F59E0B]" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-[#64748B] mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </p>

                {/* Student Info */}
                <div className="flex items-center gap-4">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden ring-2 ring-[#7C3AED]/20">
                    <ImageWithFallback
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#111827]">{testimonial.name}</h4>
                    <p className="text-sm text-[#64748B]">{testimonial.role}</p>
                  </div>
                </div>
              </div>

              {/* Decorative Quote Mark */}
              <div className="absolute top-6 right-6 text-[#7C3AED]/10 text-6xl font-serif">
                "
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mt-12">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === activeIndex
                  ? 'w-8 bg-gradient-to-r from-[#7C3AED] to-[#EC4899]'
                  : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
