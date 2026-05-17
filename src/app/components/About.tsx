import { motion } from 'motion/react';
import { Target, Eye, TrendingUp, Users } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function About() {
  const stats = [
    { value: '50+', label: 'Years of Excellence' },
    { value: '10,000+', label: 'Active Students' },
    { value: '95%', label: 'Placement Rate' },
    { value: '500+', label: 'Industry Partners' },
  ];

  return (
    <section id="about" className="py-24 bg-[#F8FAFC]">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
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
                src="https://images.unsplash.com/photo-1664273891579-22f28332f3c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB1bml2ZXJzaXR5JTIwY2FtcHVzJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzc4ODI2NzgzfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="JG University Campus"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-transparent to-transparent"></div>
              
              {/* Floating Card */}
              <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                <div className="grid grid-cols-2 gap-4">
                  {stats.slice(0, 2).map((stat) => (
                    <div key={stat.label}>
                      <div className="text-3xl font-bold text-white">{stat.value}</div>
                      <div className="text-sm text-white/80">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 bg-[#7C3AED]/10 px-4 py-2 rounded-full text-[#7C3AED] text-sm font-medium mb-4">
              About University
            </div>

            <h2 className="text-4xl lg:text-5xl font-bold text-[#111827] mb-6">
              Pioneering Excellence in Education Since 1976
            </h2>

            <p className="text-lg text-[#64748B] mb-6 leading-relaxed">
              JG University stands as a beacon of academic excellence, innovation, and 
              transformative education. For over five decades, we've been shaping future 
              leaders through our commitment to quality education and holistic development.
            </p>

            <p className="text-lg text-[#64748B] mb-8 leading-relaxed">
              Our modern academic environment combines cutting-edge research facilities, 
              experienced faculty, and industry partnerships to deliver an education that 
              prepares students for the challenges of tomorrow.
            </p>

            {/* Mission & Vision Cards */}
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-gradient-to-br from-[#7C3AED] to-[#EC4899] rounded-xl flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#111827] mb-2">Our Mission</h3>
                <p className="text-[#64748B]">
                  To provide world-class education that empowers students to become 
                  innovative thinkers and responsible global citizens.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-gradient-to-br from-[#EC4899] to-[#7C3AED] rounded-xl flex items-center justify-center mb-4">
                  <Eye className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#111827] mb-2">Our Vision</h3>
                <p className="text-[#64748B]">
                  To be a globally recognized institution that leads in innovation, 
                  research, and transformative education.
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              {stats.slice(2).map((stat) => (
                <div key={stat.label} className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#7C3AED]/10 rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-[#7C3AED]" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-[#111827]">{stat.value}</div>
                    <div className="text-sm text-[#64748B]">{stat.label}</div>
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
