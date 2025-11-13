'use client';

import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-20 px-4 relative z-10">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            About Me
          </h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-8">
              <h3 className="text-2xl font-semibold mb-4 text-white">My Journey</h3>
              <p className="text-gray-300 mb-4 leading-relaxed">
                I&apos;m Ares — a passionate full-stack developer and creative thinker who&apos;s been exploring the digital world 
                since I first wrote my first line of code in C++. What started as simple curiosity quickly turned into 
                a deep love for building, experimenting, and bringing ideas to life.
              </p>
              <p className="text-gray-300 mb-4 leading-relaxed">
                I&apos;m currently focused on mastering JavaScript, React, and Next.js — creating clean, fast, and expressive 
                interfaces. I enjoy the challenge of turning complex problems into smooth, intuitive user experiences 
                that feel effortless.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Outside of coding, I&apos;m constantly improving myself — from design and modeling to fitness and learning 
                new languages. I believe that creativity, discipline, and curiosity together build the strongest developer.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-3 text-white">Frontend Development</h3>
              <div className="flex flex-wrap gap-2">
                {['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Redux'].map((tech) => (
                  <span 
                    key={tech} 
                    className="px-3 py-1 bg-blue-900/50 text-blue-300 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-3 text-white">Backend Development</h3>
              <div className="flex flex-wrap gap-2">
                {['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Redis'].map((tech) => (
                  <span 
                    key={tech} 
                    className="px-3 py-1 bg-green-900/50 text-green-300 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-3 text-white">Tools & Others</h3>
              <div className="flex flex-wrap gap-2">
                {['Git', 'Docker', 'AWS', 'Jest', 'Figma'].map((tech) => (
                  <span 
                    key={tech} 
                    className="px-3 py-1 bg-purple-900/50 text-purple-300 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}