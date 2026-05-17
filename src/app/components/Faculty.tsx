import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Faculty() {
  const facultyMembers = [
    {
      name: 'Dr. Sarah Johnson',
      designation: 'Professor of Computer Science',
      image: 'https://images.unsplash.com/photo-1573496527892-904f897eb744?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHRlYWNoZXIlMjBwb3J0cmFpdHxlbnwxfHx8fDE3Nzg4Nzc5Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Dr. Michael Chen',
      designation: 'Head of Business Management',
      image: 'https://images.unsplash.com/photo-1641260774125-04d527b376a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxlJTIwcHJvZmVzc29yJTIwYWNhZGVtaWMlMjBwb3J0cmFpdHxlbnwxfHx8fDE3Nzg4Nzc5Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Dr. Emily Rodriguez',
      designation: 'Professor of Artificial Intelligence',
      image: 'https://images.unsplash.com/photo-1693434234552-d9913a8dcaf9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBwcm9mZXNzb3IlMjBhY2FkZW1pYyUyMHBvcnRyYWl0fGVufDF8fHx8MTc3ODg3NzkzOXww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Dr. Robert Williams',
      designation: 'Dean of Engineering',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzc21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc3ODgzMzkwMHww&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  return (
    <section id="faculty" className="py-24 bg-[#F8FAFC]">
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
            Our Faculty
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-bold text-[#111827] mb-4"
          >
            Meet Our Expert Faculty
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg text-[#64748B] max-w-2xl mx-auto"
          >
            Learn from distinguished professors and industry experts dedicated to 
            your academic and professional growth.
          </motion.p>
        </div>

        {/* Faculty Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {facultyMembers.map((faculty, index) => (
            <motion.div
              key={faculty.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500">
                {/* Image */}
                <div className="relative h-80 overflow-hidden">
                  <ImageWithFallback
                    src={faculty.image}
                    alt={faculty.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/60 via-transparent to-transparent"></div>
                </div>

                {/* Info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#111827] mb-2 group-hover:text-[#7C3AED] transition-colors">
                    {faculty.name}
                  </h3>
                  <p className="text-[#64748B]">{faculty.designation}</p>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#7C3AED] to-[#EC4899] opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-3xl"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
