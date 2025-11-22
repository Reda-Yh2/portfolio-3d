import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, X } from 'lucide-react';
import { Dialog, DialogContent } from '@/components/ui/dialog';

const diplomas = [
  {
    id: 1,
    title: 'Bachelor in Computer Science',
    institution: 'University of Technology',
    year: '2020',
    description: 'Specialized in Software Engineering and Web Development',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80',
  },
  {
    id: 2,
    title: 'Full-Stack Development Certificate',
    institution: 'Tech Academy',
    year: '2021',
    description: 'Advanced training in React, Node.js, and Cloud Technologies',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80',
  },
  {
    id: 3,
    title: 'Mobile Development Certification',
    institution: 'Flutter Institute',
    year: '2022',
    description: 'Expert certification in Flutter and cross-platform development',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80',
  },
  {
    id: 4,
    title: 'Cloud Architecture Certificate',
    institution: 'Cloud Academy',
    year: '2023',
    description: 'AWS and Azure cloud solutions architecture',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80',
  },
];

export default function Diplomas() {
  const [selectedDiploma, setSelectedDiploma] = useState<typeof diplomas[0] | null>(null);

  return (
    <section id="diplomas" className="relative min-h-screen py-20 px-4 bg-[#0a0a0f] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-[#2d1b4e] to-[#0a0a0f] opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white neon-text mb-4">
            Education & Certifications
          </h2>
          <p className="text-xl text-gray-400">
            My academic journey and professional certifications
          </p>
        </motion.div>

        {/* Horizontal scrolling timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-[#00d4ff] via-[#a855f7] to-[#00d4ff] transform -translate-y-1/2" />

          <div className="flex overflow-x-auto pb-8 gap-8 scrollbar-hide">
            {diplomas.map((diploma, index) => (
              <motion.div
                key={diploma.id}
                initial={{ opacity: 0, x: 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="flex-shrink-0 w-80"
              >
                <div className="relative">
                  {/* Timeline dot */}
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-[#00d4ff] rounded-full border-4 border-[#0a0a0f] z-10" />

                  <motion.div
                    whileHover={{ scale: 1.05, y: -10 }}
                    className="glass neon-glow rounded-2xl overflow-hidden cursor-pointer mt-8"
                    onClick={() => setSelectedDiploma(diploma)}
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={diploma.image}
                        alt={diploma.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1a0b2e] to-transparent" />
                    </div>

                    <div className="p-6 space-y-3">
                      <div className="flex items-center gap-2 text-[#00d4ff]">
                        <GraduationCap size={20} />
                        <span className="text-sm font-semibold">{diploma.year}</span>
                      </div>
                      <h3 className="text-xl font-bold text-white">
                        {diploma.title}
                      </h3>
                      <p className="text-gray-400 text-sm">
                        {diploma.institution}
                      </p>
                      <button className="text-[#00d4ff] text-sm hover:text-[#a855f7] transition-colors">
                        View Details →
                      </button>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <Dialog open={!!selectedDiploma} onOpenChange={() => setSelectedDiploma(null)}>
        <DialogContent className="glass border-[#00d4ff]/30 max-w-3xl p-0 overflow-hidden">
          <AnimatePresence>
            {selectedDiploma && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative h-96">
                  <img
                    src={selectedDiploma.image}
                    alt={selectedDiploma.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a0b2e] via-transparent to-transparent" />
                </div>

                <div className="p-8 space-y-4">
                  <div className="flex items-center gap-3 text-[#00d4ff]">
                    <GraduationCap size={24} />
                    <span className="text-lg font-semibold">{selectedDiploma.year}</span>
                  </div>
                  <h3 className="text-3xl font-bold text-white neon-text">
                    {selectedDiploma.title}
                  </h3>
                  <p className="text-xl text-[#a855f7]">
                    {selectedDiploma.institution}
                  </p>
                  <p className="text-gray-300 text-lg leading-relaxed">
                    {selectedDiploma.description}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedDiploma(null)}
                  className="absolute top-4 right-4 p-2 glass rounded-full hover:bg-white/10 transition-colors"
                >
                  <X size={24} className="text-white" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </DialogContent>
      </Dialog>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
