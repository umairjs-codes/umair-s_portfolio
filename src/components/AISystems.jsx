import { motion } from "framer-motion";
import { Bot, Brain, Mail, Cpu } from "lucide-react";

const systems = [
{
title: "Ambient Email Assistant",
icon: <Mail />,
description:
"Autonomous AI agent that classifies, prioritizes, and responds to emails using LLM workflows.",
tech: ["LangGraph","Gemini","AI Agents"],
link: "#"
},

{
title: "Dr Crop AI",
icon: <Brain />,
description:
"CNN-based crop disease detection system that helps farmers identify plant issues in real-time.",
tech: ["Python","CNN","Flask"],
link: "#"
},

{
title: "AI Resume Chatbot",
icon: <Bot />,
description:
"Interactive chatbot trained on my portfolio and resume to answer questions about my skills and projects.",
tech: ["LLM","Prompt Engineering","Context Retrieval"],
link: "#"
},

{
title: "AI Data Analytics System",
icon: <Cpu />,
description:
"Data-driven system for analyzing trends and optimizing performance using machine learning techniques.",
tech: ["Python","Data Analytics","ML"],
link: "#"
}
];

export default function AISystems(){

return(

<section className="py-24 px-6 max-w-6xl mx-auto">

<h2 className="text-4xl font-bold text-center text-primary mb-16">
AI Systems I Built
</h2>

<div className="grid md:grid-cols-2 gap-8">

{systems.map((sys,i)=>(

<motion.div
key={i}
whileHover={{ y:-5 }}
className="glass p-6 rounded-2xl border border-purple-800/40 hover:border-purple-500/60 transition duration-300 hover:shadow-lg hover:shadow-purple-700/20"
>

<div className="flex items-center gap-3 mb-4 text-primary">
{sys.icon}
<h3 className="text-xl font-semibold">
{sys.title}
</h3>
</div>

<p className="text-gray-400 mb-4 leading-relaxed">
{sys.description}
</p>

<div className="flex flex-wrap gap-2 mb-4">

{sys.tech.map((t,index)=>(
<span
key={index}
className="px-3 py-1 text-xs rounded-full bg-purple-600/20 border border-purple-500/30"
>
{t}
</span>
))}

</div>

<a
href={sys.link}
className="text-sm text-purple-400 hover:text-purple-300 transition"
>
View System →
</a>

</motion.div>

))}

</div>

</section>

);
}