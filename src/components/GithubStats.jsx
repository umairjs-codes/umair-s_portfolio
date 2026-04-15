import { useState } from "react";
import AIBrainBackground from "./AIBrainBackground";

export default function GithubStats(){

const username = "umairjs-codes";
const [hovered,setHovered] = useState(false);

return(

<section
id="github"
className="relative py-24 px-6 max-w-6xl mx-auto overflow-hidden"
onMouseEnter={()=>setHovered(true)}
onMouseLeave={()=>setHovered(false)}
>

{/* AI Brain Background */}
<AIBrainBackground hovered={hovered} />

<div className="relative z-10">

<h2 className="text-4xl font-bold text-center text-primary mb-16">
GitHub Activity
</h2>

<div className="grid md:grid-cols-2 gap-10">

<div className="glass p-6 rounded-2xl text-center">
<img
src={`https://streak-stats.demolab.com?user=${username}&theme=tokyonight&hide_border=true`}
alt="github streak"
/>
</div>

<div className="glass p-6 rounded-2xl text-center">
<img
src={`https://github-profile-summary-cards.vercel.app/api/cards/repos-per-language?username=${username}&theme=tokyonight`}
alt="top languages"
/>
</div>

</div>

<div className="glass p-6 rounded-2xl mt-10 text-center">

<img
src={`https://github-readme-activity-graph.vercel.app/graph?username=${username}&theme=tokyo-night&hide_border=true&area=true`}
alt="github graph"
/>

</div>

</div>

</section>

);
}