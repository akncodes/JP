import { motion } from 'motion/react';
import { Building2, Lightbulb, Globe, Rocket } from 'lucide-react';

export function Strengths() {
  const features = [
    {
      title: 'Industry Integration',
      description: 'Strong partnerships with leading companies for internships, projects, and placements.',
      icon: Building2,
      color: 'from-[#7C3AED] to-[#EC4899]',
      bgColor: 'bg-purple-50',
      iconBg: 'bg-gradient-to-br from-[#7C3AED] to-[#EC4899]',
    },
    {
      title: 'Innovation Ecosystem',
      description: 'State-of-the-art labs and incubation centers fostering creativity and research.',
      icon: Lightbulb,
      color: 'from-[#EC4899] to-[#F97316]',
      bgColor: 'bg-pink-50',
      iconBg: 'bg-gradient-to-br from-[#EC4899] to-[#F97316]',
    },
    {
      title: 'Global Exposure',
      description: 'International collaborations and exchange programs with universities worldwide.',
      icon: Globe,
      color: 'from-[#3B82F6] to-[#7C3AED]',
      bgColor: 'bg-blue-50',
      iconBg: 'bg-gradient-to-br from-[#3B82F6] to-[#7C3AED]',
    },
    {
      title: 'Entrepreneurship Support',
      description: 'Dedicated startup incubation and mentorship programs for budding entrepreneurs.',
      icon: Rocket,
      color: 'from-[#10B981] to-[#3B82F6]',
      bgColor: 'bg-green-50',
      iconBg: 'bg-gradient-to-br from-[#10B981] to-[#3B82F6]',
    },
  ];

  return (
    <section className="py-24 bg-[#F8FAFC]">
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
            Why Choose Us
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-bold text-[#111827] mb-4"
          >
            What Sets Us Apart
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg text-[#64748B] max-w-2xl mx-auto"
          >
            Experience education that goes beyond textbooks with our unique strengths 
            and opportunities.
          </motion.p>
        </div>

        {/* Bento Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-white/70 backdrop-blur-sm rounded-3xl p-8 border border-white/50 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
            >
              {/* Gradient Background Effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity duration-500`}></div>

              {/* Icon */}
              <div className={`relative w-16 h-16 ${feature.iconBg} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                <feature.icon className="w-8 h-8 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-[#111827] mb-4">
                {feature.title}
              </h3>
              <p className="text-[#64748B] leading-relaxed">
                {feature.description}
              </p>

              {/* Decorative Element */}
              <div className={`absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-br ${feature.color} opacity-5 rounded-tl-full`}></div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 bg-gradient-to-r from-[#7C3AED] to-[#EC4899] rounded-3xl p-8 lg:p-12 text-center text-white"
        >
          <h3 className="text-3xl lg:text-4xl font-bold mb-4">
            Join 10,000+ Students Building Their Future
          </h3>
          <p className="text-lg text-white/90 mb-6 max-w-3xl mx-auto">
            Be part of a community that's shaping the leaders of tomorrow through 
            innovation, excellence, and transformative education.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 border border-white/30">
              <span className="font-bold">500+</span> Companies Hiring
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 border border-white/30">
              <span className="font-bold">50+</span> Research Labs
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 border border-white/30">
              <span className="font-bold">30+</span> Global Partners
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
