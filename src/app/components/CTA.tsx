import { motion } from 'motion/react';
import { Button } from './ui/button';
import { ArrowRight, Phone } from 'lucide-react';

export function CTA() {
  return (
    <section className="py-24 bg-[#F8FAFC] relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-[#7C3AED]/20 to-[#EC4899]/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-[#7C3AED] to-[#EC4899] rounded-[3rem] p-12 lg:p-20 text-center relative overflow-hidden"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          </div>

          {/* Content */}
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full text-white text-sm font-medium mb-6"
            >
              <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
              Limited Seats Available
            </motion.div>

            <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6">
              Ready to Shape Your Future?
            </h2>

            <p className="text-xl text-white/90 mb-10 max-w-3xl mx-auto">
              Join thousands of students who are building successful careers through 
              world-class education. Start your journey today.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-[#7C3AED] hover:bg-white/90 rounded-full px-8 group text-lg h-14"
              >
                Apply Now
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white/10 rounded-full px-8 text-lg h-14 backdrop-blur-sm"
              >
                <Phone className="mr-2 w-5 h-5" />
                Contact Admissions
              </Button>
            </div>

            {/* Stats */}
            <div className="grid sm:grid-cols-3 gap-8 mt-16 max-w-3xl mx-auto">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                <div className="text-4xl font-bold text-white mb-2">24/7</div>
                <div className="text-white/80">Admission Support</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                <div className="text-4xl font-bold text-white mb-2">100%</div>
                <div className="text-white/80">Scholarship Available</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                <div className="text-4xl font-bold text-white mb-2">2026</div>
                <div className="text-white/80">Admissions Open</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
