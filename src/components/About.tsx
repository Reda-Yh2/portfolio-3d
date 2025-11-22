import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="relative min-h-screen py-20 px-4 bg-[#0a0a0f] overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-[#2d1b4e] to-[#0a0a0f] opacity-40" />

      {/* Animated Background */}
      <div className="absolute inset-0 opacity-30">
        <motion.div
          className="absolute top-1/2 left-1/2 w-96 h-96 -translate-x-1/2 -translate-y-1/2"
          animate={{
            rotateY: [0, 360],
            rotateZ: [0, 360],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{ transformStyle: "preserve-3d" }}
        >
          <div className="absolute inset-0 rounded-full border-2 border-[#a855f7] opacity-40" />
          <div className="absolute inset-8 rounded-full border-2 border-[#00d4ff] opacity-30" />
          <div className="absolute inset-16 rounded-full border-2 border-[#a855f7] opacity-20" />
        </motion.div>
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
            About Me
          </h2>
          <p className="text-xl text-gray-400">
            Passionate about building the future
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Image/Avatar */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="glass neon-glow rounded-3xl overflow-hidden aspect-square">
              <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=RedaYahya&backgroundColor=1a0b2e"
                alt="Reda Yahya"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#00d4ff]/20 to-[#a855f7]/20 blur-2xl -z-10" />
          </motion.div>

          {/* Right side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="glass p-8 rounded-2xl space-y-4">
              <h3 className="text-3xl font-bold text-[#00d4ff]">
                Software Engineer
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                Passionate software engineer building scalable apps, modern UIs, and clean architectures. 
                Always learning, always improving.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                With expertise spanning full-stack development, mobile applications, and cloud technologies, 
                I bring ideas to life through elegant code and innovative solutions.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="glass p-6 rounded-xl text-center"
              >
                <div className="text-4xl font-bold text-[#00d4ff] mb-2">5+</div>
                <div className="text-gray-400">Years Experience</div>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="glass p-6 rounded-xl text-center"
              >
                <div className="text-4xl font-bold text-[#a855f7] mb-2">50+</div>
                <div className="text-gray-400">Projects Completed</div>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="glass p-6 rounded-xl text-center"
              >
                <div className="text-4xl font-bold text-[#00d4ff] mb-2">30+</div>
                <div className="text-gray-400">Happy Clients</div>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="glass p-6 rounded-xl text-center"
              >
                <div className="text-4xl font-bold text-[#a855f7] mb-2">10+</div>
                <div className="text-gray-400">Technologies</div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Additional info cards */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid md:grid-cols-3 gap-6 mt-16"
        >
          <div className="glass p-6 rounded-2xl">
            <h4 className="text-xl font-bold text-[#00d4ff] mb-3">Philosophy</h4>
            <p className="text-gray-400">
              Clean code, user-centric design, and continuous innovation drive every project I undertake.
            </p>
          </div>
          <div className="glass p-6 rounded-2xl">
            <h4 className="text-xl font-bold text-[#a855f7] mb-3">Approach</h4>
            <p className="text-gray-400">
              Agile methodologies, test-driven development, and collaborative problem-solving.
            </p>
          </div>
          <div className="glass p-6 rounded-2xl">
            <h4 className="text-xl font-bold text-[#00d4ff] mb-3">Vision</h4>
            <p className="text-gray-400">
              Building tomorrow's digital experiences with cutting-edge technologies and creative solutions.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
