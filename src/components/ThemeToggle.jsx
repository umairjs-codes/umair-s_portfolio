import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <nav className="fixed w-full bg-background/80 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto flex justify-between px-6 py-4">
        <h1 className="text-primary font-bold">
          Syed Umair Ali
        </h1>

        <div className="flex items-center gap-6">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>

          <ThemeToggle />  {/* 👈 HERE */}
        </div>
      </div>
    </nav>
  );
}