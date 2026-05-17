import { motion } from 'motion/react';
import { ArrowRight, Briefcase, Cog, FlaskConical, Brain } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Programs() {
  const programs = [
    {
      title: 'Management',
      description: 'Transform into a strategic business leader with our comprehensive MBA and BBA programs.',
      icon: Briefcase,
      image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1hbmFnZW1lbnQlMjB0ZWFtJTIwbWVldGluZ3xlbnwxfHx8fDE3Nzg4Nzc5MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      gradient: 'from-[#7C3AED] to-[#EC4899]',
    },
    {
      title: 'Polytechnic',
      description: 'Hands-on technical education in engineering and technology disciplines.',
      icon: Cog,
      image: 'https://images.unsplash.com/photo-1581093577421-f561a654a353?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbmdpbmVlcmluZyUyMHRlY2hub2xvZ3klMjBsYWJvcmF0b3J5fGVufDF8fHx8MTc3ODg3NzkzN3ww&ixlib=rb-4.1.0&q=80&w=1080',
      gradient: 'from-[#EC4899] to-[#F97316]',
    },
    {
      title: 'Research',
      description: 'Advanced research programs driving innovation and scientific discovery.',
      icon: FlaskConical,
      image: 'https://images.unsplash.com/photo-1581093577421-f561a654a353?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2llbmNlJTIwcmVzZWFyY2glMjBsYWJvcmF0b3J5fGVufDF8fHx8MTc3ODg3NzkzM3ww&ixlib=rb-4.1.0&q=80&w=1080',
      gradient: 'from-[#10B981] to-[#7C3AED]',
    },
    {
      title: 'Artificial Intelligence',
      description: 'Cutting-edge AI and machine learning programs for the future of technology.',
      icon: Brain,
      image: 'https://images.unsplash.com/photo-1697577418970-95d99b5a55cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3Nzg4NzUxODh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      gradient: 'from-[#3B82F6] to-[#8B5CF6]',
    },
  ];

  return (
    <section id="programs" className="py-24 bg-white">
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
            Our Programs
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-bold text-[#111827] mb-4"
          >
            Discover Your Path to Excellence
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg text-[#64748B] max-w-2xl mx-auto"
          >
            Choose from our diverse range of programs designed to prepare you for success 
            in the rapidly evolving global landscape.
          </motion.p>
        </div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program, index) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <ImageWithFallback
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${program.gradient} opacity-60 group-hover:opacity-70 transition-opacity`}></div>
                
                {/* Icon */}
                <div className="absolute top-6 left-6 w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/30">
                  <program.icon className="w-7 h-7 text-white" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-[#111827] mb-3 group-hover:text-[#7C3AED] transition-colors">
                  {program.title}
                </h3>
                <p className="text-[#64748B] mb-4 leading-relaxed">
                  {program.description}
                </p>
                <div className="flex items-center text-[#7C3AED] font-medium group-hover:gap-2 transition-all">
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
