import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Send, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="relative min-h-screen py-20 px-4 bg-[#0a0a0f] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-[#1a0b2e] to-[#0a0a0f] opacity-50" />

      {/* Animated particles */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-[#00d4ff] rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white neon-text mb-4">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-400">
            Let's build something amazing together
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="glass neon-glow p-8 rounded-2xl">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-[#00d4ff] mb-2">
                      Name
                    </label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="glass border-[#00d4ff]/30 focus:border-[#00d4ff] bg-transparent text-white placeholder:text-gray-500"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-[#00d4ff] mb-2">
                      Email
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="glass border-[#00d4ff]/30 focus:border-[#00d4ff] bg-transparent text-white placeholder:text-gray-500"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-[#00d4ff] mb-2">
                      Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="glass border-[#00d4ff]/30 focus:border-[#00d4ff] bg-transparent text-white placeholder:text-gray-500 resize-none"
                      placeholder="Tell me about your project..."
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-[#00d4ff] hover:bg-[#00d4ff]/80 text-[#0a0a0f] font-semibold py-6 text-lg neon-glow"
                  >
                    <Send size={20} className="mr-2" />
                    Send Message
                  </Button>
                </form>
              ) : (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex flex-col items-center justify-center py-12 space-y-4"
                >
                  <CheckCircle2 size={64} className="text-[#00d4ff]" />
                  <h3 className="text-2xl font-bold text-white">Message Sent!</h3>
                  <p className="text-gray-400 text-center">
                    Thank you for reaching out. I'll get back to you soon!
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="glass p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-white mb-6">
                Connect With Me
              </h3>
              <p className="text-gray-400 mb-8">
                Feel free to reach out through any of these platforms. I'm always open to discussing new projects, creative ideas, or opportunities.
              </p>

              <div className="space-y-4">
                <motion.a
                  href="mailto:reda.yahya@example.com"
                  whileHover={{ scale: 1.05, x: 10 }}
                  className="flex items-center gap-4 p-4 glass rounded-xl hover:border-[#00d4ff]/50 transition-all group"
                >
                  <div className="p-3 rounded-lg bg-[#00d4ff]/10 group-hover:bg-[#00d4ff]/20 transition-colors">
                    <Mail size={24} className="text-[#00d4ff]" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">Email</div>
                    <div className="text-white font-semibold">reda.yahya@example.com</div>
                  </div>
                </motion.a>

                <motion.a
                  href="https://github.com/redayahya"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05, x: 10 }}
                  className="flex items-center gap-4 p-4 glass rounded-xl hover:border-[#a855f7]/50 transition-all group"
                >
                  <div className="p-3 rounded-lg bg-[#a855f7]/10 group-hover:bg-[#a855f7]/20 transition-colors">
                    <Github size={24} className="text-[#a855f7]" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">GitHub</div>
                    <div className="text-white font-semibold">@redayahya</div>
                  </div>
                </motion.a>

                <motion.a
                  href="https://linkedin.com/in/redayahya"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05, x: 10 }}
                  className="flex items-center gap-4 p-4 glass rounded-xl hover:border-[#00d4ff]/50 transition-all group"
                >
                  <div className="p-3 rounded-lg bg-[#00d4ff]/10 group-hover:bg-[#00d4ff]/20 transition-colors">
                    <Linkedin size={24} className="text-[#00d4ff]" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">LinkedIn</div>
                    <div className="text-white font-semibold">Reda Yahya</div>
                  </div>
                </motion.a>
              </div>
            </div>

            <div className="glass p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-white mb-4">
                Location
              </h3>
              <p className="text-gray-400">
                Based in Morocco, working with clients worldwide
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
