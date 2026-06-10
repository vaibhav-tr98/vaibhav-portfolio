import FloatingParticles from "./components/FloatingParticles";
import { motion } from "framer-motion";

export default function App() {
  return (
    <div className="bg-[#050816] text-white">
      <FloatingParticles />
      <nav className="fixed top-0 w-full backdrop-blur-md bg-black/20 border-b border-cyan-500/20 z-50">
  <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
    
    <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
      Vaibhav.dev
    </h1>

    <div className="flex gap-6 text-sm">
      <a href="#about" className="hover:text-cyan-400">About</a>
      <a href="#skills" className="hover:text-cyan-400">Skills</a>
      <a href="#projects" className="hover:text-cyan-400">Projects</a>
      <a href="#contact" className="hover:text-cyan-400">Contact</a>
    </div>

  </div>
</nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center overflow-hidden">

        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
          }}
          className="text-center px-6"
        >
          <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Vaibhav Tripathi
          </h1>

          <p className="mt-6 text-xl md:text-3xl text-gray-400">
            Final Year IT Student
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <span className="px-4 py-2 rounded-full border border-cyan-400">
              Java
            </span>

            <span className="px-4 py-2 rounded-full border border-purple-400">
              Spring Boot
            </span>

            <span className="px-4 py-2 rounded-full border border-pink-400">
              DSA
            </span>

            <span className="px-4 py-2 rounded-full border border-blue-400">
              AI
            </span>
            </div>

<a
  href="/resume.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="mt-8 inline-block px-8 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 font-semibold hover:scale-105 transition-all duration-300"
>
  Download Resume
</a>
  
          
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6">

        <div className="max-w-4xl mx-auto">

          <h2 className="text-5xl font-bold mb-8">
            About Me
          </h2>

          <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-3xl p-8">

            <p className="text-lg leading-8 text-gray-300">
              I am a Final Year IT student passionate about Java,
              Spring Boot, AI Engineering, and Data Structures &
              Algorithms.

              I am currently preparing for placements and GATE while
              building real-world projects, completing internships,
              improving communication skills, and continuously learning
              modern software development technologies.
            </p>

          </div>

        </div>

      </section>
      {/* Skills Section */}
<section id="skills" className="py-24 px-6">

  <div className="max-w-6xl mx-auto">

    <h2 className="text-5xl font-bold mb-12 text-center">
      Skills
    </h2>

    <div className="grid md:grid-cols-3 gap-6">

      {[
        "Java",
        "Spring Boot",
        "Spring AI",
        "SQL",
        "Git/GitHub",
        "DSA",
      ].map((skill) => (
        <motion.div
          key={skill}
          whileHover={{
            scale: 1.05,
            y: -10,
          }}
          className="backdrop-blur-md bg-white/5 border border-purple-500/20 rounded-3xl p-8 text-center"
        >
          <h3 className="text-2xl font-semibold">
            {skill}
          </h3>
        </motion.div>
      ))}

    </div>

  </div>

</section>
{/* Projects Section */}
<section id="projects" className="py-24 px-6">

  <div className="max-w-6xl mx-auto">

    <h2 className="text-5xl font-bold mb-12 text-center">
      Projects
    </h2>

    <div className="grid md:grid-cols-2 gap-8">

      <motion.div
        whileHover={{
          scale: 1.03,
          y: -10,
        }}
        className="backdrop-blur-md bg-white/5 border border-cyan-500/20 rounded-3xl p-8"
      >
        <h3 className="text-3xl font-bold mb-4">
          Mental Wellness Companion
        </h3>

        <p className="text-gray-300 mb-6">
          A platform focused on mental wellness, mood tracking,
          self-reflection, and habit improvement.
        </p>

        <div className="flex gap-3 flex-wrap">
          <span className="border border-cyan-400 px-3 py-1 rounded-full">
            React
          </span>
          <span className="border border-cyan-400 px-3 py-1 rounded-full">
            Spring Boot
          </span>
          <span className="border border-cyan-400 px-3 py-1 rounded-full">
            AI
          </span>
        </div>
        <a
  href="https://github.com/vaibhav-tr98"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-block mt-6 px-5 py-2 border border-cyan-400 rounded-full hover:bg-cyan-400 hover:text-black transition-all"
>
  View Project
</a>
      </motion.div>

      <motion.div
        whileHover={{
          scale: 1.03,
          y: -10,
        }}
        className="backdrop-blur-md bg-white/5 border border-purple-500/20 rounded-3xl p-8"
      >
        <h3 className="text-3xl font-bold mb-4">
          Habit Streak Tracker
        </h3>

        <p className="text-gray-300 mb-6">
          Track habits, build consistency, monitor streaks,
          and improve productivity using Atomic Habits principles.
        </p>

        <div className="flex gap-3 flex-wrap">
          <span className="border border-purple-400 px-3 py-1 rounded-full">
            React
          </span>
          <span className="border border-purple-400 px-3 py-1 rounded-full">
            Java
          </span>
          <span className="border border-purple-400 px-3 py-1 rounded-full">
            SQL
          </span>
        </div>
        <a
  href="https://github.com/vaibhav-tr98"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-block mt-6 px-5 py-2 border border-cyan-400 rounded-full hover:bg-cyan-400 hover:text-black transition-all"
>
  View Project
</a>
      </motion.div>

    </div>

  </div>

</section>
{/* Internship Section */}
<section className="py-24 px-6">

  <div className="max-w-6xl mx-auto">

    <h2 className="text-5xl font-bold text-center mb-12">
      Internships
    </h2>

    <div className="grid md:grid-cols-2 gap-8">

      <motion.div
        whileHover={{ scale: 1.03, y: -10 }}
        className="backdrop-blur-md bg-white/5 border border-blue-500/20 rounded-3xl p-8"
      >
        <h3 className="text-2xl font-bold mb-4">
          IBM SkillsBuild AI Internship
        </h3>

        <p className="text-gray-300">
          Learning AI concepts, modern development practices,
          problem solving, and industry-oriented skills.
        </p>
      </motion.div>

      <motion.div
        whileHover={{ scale: 1.03, y: -10 }}
        className="backdrop-blur-md bg-white/5 border border-pink-500/20 rounded-3xl p-8"
      >
        <h3 className="text-2xl font-bold mb-4">
          College Internship
        </h3>

        <p className="text-gray-300">
          Working on real-world development tasks while gaining
          practical software engineering experience.
        </p>
      </motion.div>

    </div>

  </div>

</section>
{/* DSA Stats */}
<section className="py-24 px-6">

  <div className="max-w-6xl mx-auto">

    <h2 className="text-5xl font-bold text-center mb-12">
      DSA Progress
    </h2>

    <div className="grid md:grid-cols-4 gap-6">

      {[
        ["150+", "Problems"],
        ["Arrays", "Strong"],
        ["Trees", "Practice"],
        ["Graphs", "Learning"],
      ].map(([title, subtitle]) => (
        <div
          key={title}
          className="backdrop-blur-md bg-white/5 border border-cyan-500/20 rounded-3xl p-8 text-center"
        >
          <h3 className="text-4xl font-bold">
            {title}
          </h3>

          <p className="text-gray-400 mt-2">
            {subtitle}
          </p>
        </div>
      ))}

    </div>

  </div>

</section>
{/* Contact */}
<section id="contact" className="py-24 px-6">

  <div className="max-w-4xl mx-auto text-center">

    <h2 className="text-5xl font-bold mb-8">
      Connect With Me
    </h2>

    <p className="text-gray-400 mb-10">
      Let's connect and build something amazing.
    </p>

    <div className="flex justify-center gap-6 flex-wrap">

      <a
        href="https://github.com/vaibhav-tr98"
        target="_blank"
        rel="noopener noreferrer"
        className="px-6 py-3 rounded-full border border-cyan-400 hover:shadow-[0_0_20px_#22d3ee] transition-all duration-300"
      >
        GitHub
      </a>

      <a
        href="https://www.linkedin.com/in/vaibhav-tripathi-b89b30282"
        target="_blank"
        rel="noopener noreferrer"
        className="px-6 py-3 rounded-full border border-purple-400 hover:shadow-[0_0_20px_#a855f7] transition-all duration-300"
      >
        LinkedIn
      </a>

      <a
        href="mailto:vaibhavtripathi99a@gmail.com"
        className="px-6 py-3 rounded-full border border-pink-400 hover:shadow-[0_0_20px_#ec4899] transition-all duration-300"
      >
        Email
      </a>
      <a
  href="https://leetcode.com/u/tomUIxboWU/"
  target="_blank"
  rel="noopener noreferrer"
  className="px-6 py-3 rounded-full border border-yellow-400 hover:shadow-[0_0_20px_#facc15] transition-all duration-300"
>
  LeetCode
</a>

    </div>

  </div>

</section>

    </div>
  );
}