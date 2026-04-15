import { Typewriter } from "react-simple-typewriter";
import { motion } from "framer-motion";
import ParticleBackground from "./ParticleBackground";
import { useInView } from "react-intersection-observer";

export default function Hero() {

const { ref, inView } = useInView({
  threshold: 0.3
});

return (

<section
  ref={ref}
  className="relative min-h-screen flex items-center justify-center px-6 pt-24 overflow-hidden bg-[#020617]"
>

{/* Neural Network Background */}
{inView && <ParticleBackground />}

<div className="relative z-10 flex flex-col items-center text-center max-w-4xl">

<motion.img
  src="/profile.png"
  alt="profile"
  className="w-40 h-40 rounded-full border-4 border-primary shadow-xl mb-6"
  initial={{ opacity: 0, scale: 0.8 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.8 }}
/>

<h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
  Hi, I'm <span className="text-primary">Syed Umair Ali</span>
</h1>

<h2 className="text-xl md:text-2xl text-gray-300 mb-10">
<Typewriter
  words={[
    "AI/ML Engineer",
    "Frontend Developer",
    "Full Stack Developer",
    "AI Enthusiast",
    "Prompt Engineer"
  ]}
  loop={0}
  cursor
  cursorStyle="_"
  typeSpeed={70}
  deleteSpeed={50}
  delaySpeed={1500}
/>
</h2>

<a
  href="/resume.pdf"
  download
  className="px-8 py-3 rounded-xl bg-primary hover:bg-secondary transition duration-300 shadow-lg hover:shadow-purple-700/50 hover:scale-105"
>
Download Resume
</a>

</div>

</section>

);
}