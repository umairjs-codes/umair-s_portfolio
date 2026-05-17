import { Github, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

export default function Projects() {

const projects = [

{
title: "Dr Crop AI",
image: "/projects/dr-crop-ai.png",
description:
"AI powered crop disease detection using CNN and Flask that helps farmers identify plant diseases early.",
tech: ["Python","CNN","Flask","Machine Learning"],
github: "https://github.com/umairjs-codes/Plant-disease-detection.git",
demo: "#"
},

{
title: "Ambient Email Assistant",
image: "/projects/email-assistant.png",
description:
"Autonomous AI agent that triages and responds to emails using LangGraph workflows and Google Gemini.",
tech: ["LangGraph","Python","Gemini","NLP + Vector Search"],
github: "https://github.com/springboardmentor74219x/infosys-langgraph-email-assistant-group2.git",
demo: "#"
},

{
title: "Movie Fan Page",
image: "/projects/movie-fan-page.png",
description:
"Interactive movie fan website with character bios, quotes, quizzes, and trailer integration.",
tech: ["HTML","CSS","JavaScript"],
github: "https://github.com/umairjs-codes/Moviefan-page.git",
demo: "#"
},

{
title: "Document Q&A Assistant",
image: "/projects/document-qa-assistant.png",
description:
"AI-powered question answering system for PDFs, audio, and video files using Groq API.",
tech: ["React","FastAPI(Python)","Groq API (LLM & Whisper)", "Tailwind CSS", "Zustand (State management)" ],
github: "https://github.com/umairjs-codes/document-qa-assistant.git",
demo: "#"
},
{
title: "HCP CRM — AI-First CRM for Life Sciences",
image: "/projects/hcp-crm.png",
description:
"An AI-powered Customer Relationship Management system for pharmaceutical field representatives to log and manage interactions with Healthcare Professionals (HCPs).",
tech: ["React","FastAPI(Python)","Groq API (LLM & Whisper)", "LangGraph", "PostgreSQL (SQLAlchemy ORM)" ],
github: "https://github.com/umairjs-codes/hcp-crm.git",
demo: "#"
}

];

return (

<section id="projects" className="py-24 px-6 max-w-7xl mx-auto">

<h2 className="text-4xl font-bold text-primary text-center mb-16">
Projects
</h2>

<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

{projects.map((project) => (

<motion.div
key={project.title}
className="glass rounded-2xl overflow-hidden hover:scale-105 transition"
whileHover={{ y: -10 }}

>

<img
src={project.image}
alt={project.title}
className="w-full h-48 object-cover"
/>

<div className="p-6">

<h3 className="text-xl text-primary mb-2">
{project.title}
</h3>

<p className="text-gray-400 text-sm mb-4">
{project.description}
</p>

{/* Tech stack badges */}

<div className="flex flex-wrap gap-2 mb-6">

{project.tech.map((tech)=>(
<span
key={tech}
className="text-xs px-3 py-1 bg-purple-900/40 rounded-full"

>

{tech} </span>
))}

</div>

{/* Buttons */}

<div className="flex gap-4">

<a
href={project.github}
target="_blank"
className="flex items-center gap-2 text-sm hover:text-primary"

>

<Github size={16}/> Code </a>

<a
href={project.demo}
target="_blank"
className="flex items-center gap-2 text-sm hover:text-primary"

>

<ExternalLink size={16}/> Live </a>

</div>

</div>

</motion.div>

))}

</div>

</section>

);

}
