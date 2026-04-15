import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 bg-background/80 backdrop-blur-lg border-b border-purple-900">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between">
        <h1 className="text-primary font-bold text-lg">
          Syed Umair Ali
        </h1>
        <div className="space-x-6 hidden md:flex">
          {["about", "skills","experience", "projects", "contact"].map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className="hover:text-neon transition"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}