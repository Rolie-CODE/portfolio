// src/pages/About.tsx
import { motion } from 'framer-motion';
import {
  Code,
  Database,
  Monitor,
  Cpu
} from 'lucide-react';

const services = [
  {
    icon: Code,
    title: 'Frontend Development',
    description: 'Building fast, responsive, and accessible web applications.',
    color: 'from-cyan-500 to-blue-500'
  },
  {
    icon: Database,
    title: 'Backend Development',
    description: 'Building efficient server-side solutions.',
    color: 'from-cyan-500 to-blue-500'
  },
  {
    icon: Monitor,
    title: 'Desktop App Development',
    description: 'Creating cross-platform desktop applications.',
    color: 'from-cyan-500 to-blue-500'
  },
  {
    icon: Cpu,
    title: 'Systems Programming',
    description: 'Designing and programming low-level system software.',
    color: 'from-cyan-500 to-blue-500'
  }
];

export function About() {
  return (
    <div className="min-h-full text-white">

      {/* Main Content */}
      <div className="p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          {/* Header */}
          <div>
            <h1 className="text-4xl font-bold text-white mb-6">About Me</h1>
            <div className="w-16 h-1 bg-cyan-400 mb-8"></div>
          </div>

          {/* Bio Section */}
          <div className="space-y-6">
            <p className="text-gray-300 leading-relaxed text-lg">
              Hi, I’m Samuel Tagoe — a Full-Stack Developer and Systems Programmer from Accra, Ghana.
              I love turning ideas into clean, efficient software that solves real problems.
            </p>
            <p className="text-gray-300 leading-relaxed text-lg">
              Beyond coding, I’m driven by curiosity and problem-solving. I enjoy tackling challenges, learning new technologies, and building solutions that make a real impact. My long-term goal is to grow as a software engineer and create products that positively shape the future.
            </p>
          </div>

          {/* What I Do Section */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-white mb-8">What I Do</h2>

            <div className="grid md:grid-cols-2 gap-6">
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-gray-700 rounded-xl p-6 hover:bg-gray-650 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10"
                >
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-r ${service.color}`}>
                      <service.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-white mb-2">
                        {service.title}
                      </h3>
                      <p className="text-gray-300 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-12 bg-gray-700 rounded-xl p-6">
            <h3 className="text-xl font-semibold text-white mb-4">My Journey</h3>
            <p className="text-gray-300 leading-relaxed">
              As a 21-year-old Full-Stack Software Engineer and Systems Programmer based in Accra, Ghana,
              I'm passionate about creating innovative technological solutions that make a real-world impact.
              Currently pursuing my Bachelor of Technology in Computer Science Degree at Accra Technical University,
              I'm in my 3rd year of studies. Beyond academics, I'm actively leading AlgoriX, a tech startup
              I founded, where we focus on developing cutting-edge software solutions.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
