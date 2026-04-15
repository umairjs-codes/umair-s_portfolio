import Navbar from "./components/Navbar";
import Hero from "./components/hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Experience from "./components/previouswork";
import GithubStats from "./components/GithubStats";
import SkillArchitecture from "./components/SkillArchitecture";
import AISystems from "./components/AISystems";
import AIChatbot from "./components/AIChatbot";

import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-background text-white">
      <Navbar />
      <Hero />
      <About />
      <Skills />
    <SkillArchitecture />
    <AISystems />
       <Experience />
      <Projects />
      <GithubStats />
      <Contact />
      <Footer />
      <AIChatbot />
    </div>
  );
}

export default App;