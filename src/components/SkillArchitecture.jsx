import { motion } from "framer-motion";
import {
  FaReact,
  FaPython,
  FaNodeJs,
  FaJs,
  FaDatabase
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiLangchain,
  SiTensorflow
} from "react-icons/si";

const skills = [
{
title: "AI / Machine Learning",
items: [
{ name: "Python", icon: <FaPython />, level: 85 },
{ name: "Machine Learning", icon: <SiTensorflow />, level: 80 },
{ name: "CNN", icon: <FaDatabase />, level: 70 },
{ name: "Data Analytics", icon: <FaDatabase />, level: 80 }
]
},
{
title: "AI Engineering",
items: [
{ name: "AI Agents", icon: <SiLangchain />, level: 80 },
{ name: "LangGraph", icon: <SiLangchain />, level: 75 },
{ name: "Gemini API", icon: <FaDatabase />, level: 80 }
]
},
{
title: "Frontend",
items: [
{ name: "React", icon: <FaReact />, level: 90 },
{ name: "JavaScript", icon: <FaJs />, level: 90 },
{ name: "Tailwind", icon: <SiTailwindcss />, level: 85 }
]
},
{
title: "Backend",
items: [
{ name: "Node.js", icon: <FaNodeJs />, level: 80 },
{ name: "APIs", icon: <FaDatabase />, level: 85 }
]
}
];

export default function SkillArchitecture(){

return(

<section id="skills" className="py-24 px-6 max-w-6xl mx-auto">

<h2 className="text-4xl font-bold text-center text-primary mb-16">
Skill Architecture
</h2>

<div className="grid md:grid-cols-2 gap-8">

{skills.map((category,i)=>(

<div
key={i}
className="glass p-6 rounded-2xl border border-purple-800/40 hover:border-purple-500/60 transition duration-300 hover:shadow-lg hover:shadow-purple-700/20"
>

<h3 className="text-xl font-semibold mb-6 text-primary">
{category.title}
</h3>

<div className="space-y-5">

{category.items.map((skill,index)=>(

<div key={index}>

<div className="flex items-center justify-between mb-1">

<div className="flex items-center gap-2">

<span className="text-primary text-lg">
{skill.icon}
</span>

<span className="text-gray-200">
{skill.name}
</span>

</div>

<span className="text-sm text-gray-400">
{skill.level}%
</span>

</div>

<div className="w-full h-2 bg-gray-700/60 rounded-full overflow-hidden">

<motion.div
initial={{ width: 0 }}
whileInView={{ width: `${skill.level}%` }}
viewport={{ once: true }}
transition={{ duration: 0.8 }}
className="h-full bg-gradient-to-r from-purple-500 to-indigo-500"
/>

</div>

</div>

))}

</div>

</div>

))}

</div>

{/* Clean AI Pipeline */}

<div className="mt-20 text-center">

<h3 className="text-2xl font-semibold text-primary mb-8">
AI System Pipeline
</h3>

<div className="flex flex-wrap justify-center items-center gap-4 text-sm">

{[
"Data",
"Model",
"AI Agents",
"LangGraph",
"LLM",
"Frontend"
].map((step,i)=>(
<span
key={i}
className="px-4 py-2 glass rounded-full border border-purple-800/40 hover:border-purple-500/60 transition"
>
{step}
</span>
))}

</div>

</div>

</section>

)

}