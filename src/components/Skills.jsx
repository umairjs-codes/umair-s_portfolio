import { Code, Brain, Database, Server } from "lucide-react";

export default function Skills() {

const skills = [
{
title:"Frontend",
icon:<Code size={28}/>,
items:["React","JavaScript","Tailwind","Bootstrap"]
},
{
title:"Backend",
icon:<Server size={28}/>,
items:["Node.js","Express","Flask"]
},
{
title:"AI / ML",
icon:<Brain size={28}/>,
items:["Python","CNN","Machine Learning"]
},
{
title:"Data",
icon:<Database size={28}/>,
items:["SQL","Data Analysis","Performance Optimization"]
}
];

return(
<section id="skills" className="py-24 px-6 max-w-6xl mx-auto">

<h2 className="text-4xl font-bold text-center mb-16 text-primary">
Skills
</h2>

<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

{skills.map((skill)=>(
<div key={skill.title} className="glass p-6 rounded-2xl hover:scale-105 transition">

<div className="text-primary mb-4">
{skill.icon}
</div>

<h3 className="text-xl mb-4">{skill.title}</h3>

<ul className="text-gray-400 space-y-2">
{skill.items.map(item=>(
<li key={item}>{item}</li>
))}
</ul>

</div>
))}

</div>
</section>
);
}