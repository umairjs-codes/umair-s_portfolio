export default function Experience() {

const experience = [
{
company: "Infosys Springboard",
role: "AI Intern – Ambient Email Agent",
year: "2025 - 2026"
},
{
company: "Edunet Foundation (Microsoft, SAP, AICTE)",
role: "AI/ML Intern – Plant Disease Detection",
year: "2024 - 2025"
},
{
company: "MotionCut",
role: "Web Development Intern",
year: "2024"
}
];

return (

<section id="experience" className="py-24 px-6 max-w-5xl mx-auto">

<h2 className="text-4xl font-bold text-center text-primary mb-16">
Experience
</h2>

<div className="space-y-8">

{experience.map((exp) => (
<div key={exp.company} className="glass p-6 rounded-xl hover:scale-105 transition">

<h3 className="text-xl text-primary">{exp.company}</h3>

<p className="text-gray-300">{exp.role}</p>

<p className="text-gray-500">{exp.year}</p>

</div>
))}

</div>

</section>

);
}