import { motion } from 'framer-motion';
import { Code2, Database, Smartphone, GitBranch, Globe, Server } from 'lucide-react';

const skills = [
  { name: 'React', icon: Code2, color: '#00d4ff' },
  { name: 'Java', icon: Server, color: '#a855f7' },
  { name: 'Flutter', icon: Smartphone, color: '#00d4ff' },
  { name: 'SQL', icon: Database, color: '#a855f7' },
  { name: 'MongoDB', icon: Database, color: '#00d4ff' },
  { name: 'Angular', icon: Globe, color: '#a855f7' },
  { name: 'Git', icon: GitBranch, color: '#00d4ff' },
];

export default function Skills() {
  return (
    <section id="skills" className="relative min-h-screen py-20 px-4 bg-[#0a0a0f] overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-[#1a0b2e] to-[#0a0a0f] opacity-50" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white neon-text mb-4">
            Technical Skills
          </h2>
          <p className="text-xl text-gray-400">
            Technologies I work with
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.05,
                rotateY: 180,
                transition: { duration: 0.6 }
              }}
              className="relative group"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Front of card */}
              <div
                className="glass neon-glow p-8 rounded-2xl h-48 flex flex-col items-center justify-center gap-4 transition-all duration-300"
                style={{
                  backfaceVisibility: 'hidden',
                  boxShadow: `0 0 30px ${skill.color}20, 0 0 60px ${skill.color}10`,
                }}
              >
                <skill.icon 
                  size={48} 
                  style={{ color: skill.color }}
                  className="group-hover:scale-110 transition-transform duration-300"
                />
                <h3 
                  className="text-2xl font-semibold"
                  style={{ color: skill.color }}
                >
                  {skill.name}
                </h3>
              </div>

              {/* Glow effect on hover */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"
                style={{
                  background: `radial-gradient(circle, ${skill.color}40 0%, transparent 70%)`,
                  zIndex: -1,
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
