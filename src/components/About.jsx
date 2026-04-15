import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-6xl mx-auto">

      <motion.h2
        className="text-4xl font-bold mb-12 text-center text-primary"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        About Me
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-10">

        <div className="glass p-8 rounded-2xl">
          <p className="text-gray-300 leading-relaxed">
            B.Tech graduate in Computer Science & Engineering (AI & ML) with
            hands-on experience in full stack development and artificial intelligence.
            I build responsive web applications using React, Node.js and Python
            while also exploring AI systems such as CNN-based image recognition
            and LLM-powered automation tools.
          </p>

          <p className="mt-6 text-gray-400">
            My work combines modern frontend engineering with intelligent
            data-driven systems to build scalable and practical solutions.
          </p>
        </div>

        <div className="glass p-8 rounded-2xl">
          <h3 className="text-xl text-primary mb-4">
            Education
          </h3>

          <p className="text-gray-300">
            B.Tech – Computer Science & Engineering (AI & ML)
          </p>

          <p className="text-gray-400">
            Khwaja Moinuddin Chishti Language University, Lucknow
          </p>

          <p className="text-gray-400 mt-2">
            CGPA: 6.69 | Graduated 2025
          </p>
        </div>

      </div>

    </section>
  );
}