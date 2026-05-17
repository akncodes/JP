import { motion } from 'motion/react';

export function Partners() {
  // Mock partner logos - in a real scenario, these would be actual company logos
  const partners = [
    'Google',
    'Microsoft',
    'Amazon',
    'IBM',
    'Intel',
    'Apple',
    'Meta',
    'Tesla',
    'Adobe',
    'Oracle',
    'Salesforce',
    'Cisco',
  ];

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
            Our Partners
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-bold text-[#111827] mb-4"
          >
            Trusted by Industry Leaders
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg text-[#64748B] max-w-2xl mx-auto"
          >
            Our strong partnerships with global corporations provide students with 
            unparalleled opportunities for internships and placements.
          </motion.p>
        </div>

        {/* Partners Marquee */}
        <div className="relative">
          {/* Gradient Overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10"></div>

          {/* Marquee Container */}
          <div className="flex overflow-hidden">
            <motion.div
              animate={{
                x: [0, -1920],
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: 'loop',
                  duration: 30,
                  ease: 'linear',
                },
              }}
              className="flex gap-12 pr-12"
            >
              {[...partners, ...partners].map((partner, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 w-48 h-24 bg-gray-50 rounded-2xl flex items-center justify-center border border-gray-100 hover:border-[#7C3AED] hover:shadow-lg transition-all duration-300 group"
                >
                  <span className="text-2xl font-bold text-gray-400 group-hover:text-[#7C3AED] transition-colors">
                    {partner}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="grid sm:grid-cols-3 gap-8 mt-16 max-w-4xl mx-auto"
        >
          <div className="text-center">
            <div className="text-4xl font-bold text-[#7C3AED] mb-2">500+</div>
            <div className="text-[#64748B]">Industry Partners</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-[#EC4899] mb-2">10,000+</div>
            <div className="text-[#64748B]">Annual Internships</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-[#7C3AED] mb-2">95%</div>
            <div className="text-[#64748B]">Placement Success</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
