import { motion } from 'motion/react';
import { Quote } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Leadership() {
  return (
    <section className="py-24 bg-white">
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
            Leadership
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-bold text-[#111827] mb-4"
          >
            Visionary Leadership
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg text-[#64748B] max-w-2xl mx-auto"
          >
            Guided by experienced leaders committed to academic excellence and 
            student success.
          </motion.p>
        </div>

        {/* Leadership Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzc21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc3ODgzMzkwMHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Dr. John Smith - Director"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-transparent to-transparent"></div>
              
              {/* Name Card */}
              <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                <h3 className="text-3xl font-bold text-white mb-2">Dr. John Smith</h3>
                <p className="text-white/80 text-lg">Director & Chairman</p>
                <p className="text-white/70 text-sm mt-2">Ph.D. in Educational Leadership, Harvard University</p>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-[#7C3AED] to-[#EC4899] rounded-3xl blur-2xl opacity-50"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-[#EC4899] to-[#7C3AED] rounded-3xl blur-2xl opacity-50"></div>
          </motion.div>

          {/* Right - Message */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-[#7C3AED] to-[#EC4899] rounded-2xl flex items-center justify-center">
              <Quote className="w-8 h-8 text-white" />
            </div>

            <h3 className="text-3xl lg:text-4xl font-bold text-[#111827]">
              Message from the Director
            </h3>

            <div className="space-y-4 text-lg text-[#64748B] leading-relaxed">
              <p>
                "At JG University, we believe that education is not just about acquiring 
                knowledge—it's about transforming lives and shaping futures. Our commitment 
                to excellence has remained unwavering for over five decades."
              </p>

              <p>
                "We've built an ecosystem that nurtures innovation, encourages critical 
                thinking, and prepares students to be leaders in their chosen fields. Our 
                state-of-the-art facilities, world-class faculty, and industry partnerships 
                ensure that our students are always ahead of the curve."
              </p>

              <p>
                "As we look to the future, our vision is clear: to create a community of 
                lifelong learners who are equipped to tackle global challenges and drive 
                positive change in society."
              </p>
            </div>

            {/* Signature */}
            <div className="pt-6 border-t border-gray-200">
              <div className="flex items-center gap-4">
                <div className="w-px h-12 bg-gradient-to-b from-[#7C3AED] to-[#EC4899]"></div>
                <div>
                  <p className="font-bold text-[#111827] text-xl">Dr. John Smith</p>
                  <p className="text-[#64748B]">Director & Chairman, JG University</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
