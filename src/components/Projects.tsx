import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Eye, X } from 'lucide-react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'Full-stack e-commerce solution with React, Node.js, and MongoDB',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80',
    tags: ['React', 'Node.js', 'MongoDB'],
    demoUrl: '#',
    details: 'A comprehensive e-commerce platform featuring real-time inventory management, secure payment processing, and an intuitive admin dashboard. Built with modern technologies for optimal performance and scalability.',
  },
  {
    id: 2,
    title: 'Mobile Fitness App',
    description: 'Cross-platform fitness tracking app built with Flutter',
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&q=80',
    tags: ['Flutter', 'Firebase', 'Dart'],
    demoUrl: '#',
    details: 'A feature-rich fitness application with workout tracking, nutrition planning, and social features. Includes real-time synchronization across devices and personalized workout recommendations.',
  },
  {
    id: 3,
    title: 'Task Management System',
    description: 'Enterprise task management with real-time collaboration',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
    tags: ['Angular', 'Java', 'PostgreSQL'],
    demoUrl: '#',
    details: 'An enterprise-grade task management system with advanced features like Gantt charts, time tracking, and team collaboration tools. Designed for scalability and high performance.',
  },
  {
    id: 4,
    title: 'AI Chat Application',
    description: 'Real-time chat app with AI-powered features',
    image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=800&q=80',
    tags: ['React', 'WebSocket', 'AI'],
    demoUrl: '#',
    details: 'Modern chat application featuring AI-powered message suggestions, sentiment analysis, and smart notifications. Built with WebSocket for real-time communication.',
  },
  {
    id: 5,
    title: 'Analytics Dashboard',
    description: 'Data visualization dashboard with interactive charts',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    tags: ['React', 'D3.js', 'SQL'],
    demoUrl: '#',
    details: 'Comprehensive analytics dashboard with customizable widgets, real-time data updates, and advanced filtering capabilities. Supports multiple data sources and export formats.',
  },
  {
    id: 6,
    title: 'Cloud Storage Solution',
    description: 'Secure cloud storage with file sharing capabilities',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=80',
    tags: ['Node.js', 'AWS', 'MongoDB'],
    demoUrl: '#',
    details: 'Secure cloud storage platform with end-to-end encryption, file versioning, and collaborative features. Optimized for large file uploads and downloads.',
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  return (
    <section id="projects" className="relative min-h-screen py-20 px-4 bg-[#0a0a0f] overflow-hidden">
      {/* Background */}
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
            Featured Projects
          </h2>
          <p className="text-xl text-gray-400">
            Showcasing my best work and innovations
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <div className="glass neon-glow rounded-2xl overflow-hidden h-full flex flex-col">
                {/* Project Image */}
                <div className="relative h-56 overflow-hidden">
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.4 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a0b2e] to-transparent opacity-60" />
                  
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-[#00d4ff]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    <Button
                      onClick={() => setSelectedProject(project)}
                      className="glass bg-white/10 hover:bg-white/20 text-white border border-white/30"
                    >
                      <Eye size={18} className="mr-2" />
                      Show
                    </Button>
                    <Button
                      onClick={() => window.open(project.demoUrl, '_blank')}
                      className="glass bg-[#00d4ff]/20 hover:bg-[#00d4ff]/30 text-[#00d4ff] border border-[#00d4ff]/30"
                    >
                      <ExternalLink size={18} className="mr-2" />
                      Demo
                    </Button>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-[#00d4ff] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 mb-4 flex-1">
                    {project.description}
                  </p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs font-semibold rounded-full bg-[#00d4ff]/10 text-[#00d4ff] border border-[#00d4ff]/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Glow effect */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl -z-10 bg-gradient-to-br from-[#00d4ff]/30 to-[#a855f7]/30" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Modal */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="glass border-[#00d4ff]/30 max-w-4xl p-0 overflow-hidden">
          <AnimatePresence>
            {selectedProject && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative h-96">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a0b2e] via-transparent to-transparent" />
                </div>

                <div className="p-8 space-y-6">
                  <div>
                    <h3 className="text-4xl font-bold text-white neon-text mb-2">
                      {selectedProject.title}
                    </h3>
                    <p className="text-xl text-gray-400">
                      {selectedProject.description}
                    </p>
                  </div>

                  <p className="text-gray-300 text-lg leading-relaxed">
                    {selectedProject.details}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-4 py-2 text-sm font-semibold rounded-full bg-[#00d4ff]/10 text-[#00d4ff] border border-[#00d4ff]/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4 pt-4">
                    <Button
                      onClick={() => window.open(selectedProject.demoUrl, '_blank')}
                      className="flex-1 bg-[#00d4ff] hover:bg-[#00d4ff]/80 text-[#0a0a0f] font-semibold py-6 text-lg"
                    >
                      <ExternalLink size={20} className="mr-2" />
                      View Live Demo
                    </Button>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2 glass rounded-full hover:bg-white/10 transition-colors"
                >
                  <X size={24} className="text-white" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </DialogContent>
      </Dialog>
    </section>
  );
}
