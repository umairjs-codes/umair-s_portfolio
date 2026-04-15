import { useState } from "react";
import { knowledge } from "../data/aiKnowledge";
import { Bot, Send } from "lucide-react";

export default function AIChatbot(){

const [open,setOpen] = useState(false);
const [messages,setMessages] = useState([
{role:"bot",text:"Hi! I'm UmairGPT. Ask me about Umair's skills, projects, or internships."}
]);

const [input,setInput] = useState("");

function generateResponse(question){

const q = question.toLowerCase();

if(q.includes("skill")){
return `Umair works with ${knowledge.skills.join(", ")}`;
}

if(q.includes("project")){
return knowledge.projects.map(p=>`${p.name} - ${p.description}`).join(" | ");
}

if(q.includes("intern")){
return knowledge.internships.map(i=>`${i.role} at ${i.company}`).join(" | ");
}

return "You can ask me about Umair's projects, skills, or internships.";
}

function handleSend(){

if(!input.trim()) return;

const userMessage = {role:"user",text:input};

const botMessage = {
role:"bot",
text:generateResponse(input)
};

setMessages([...messages,userMessage,botMessage]);
setInput("");

}

return(

<div>

{/* Floating Button */}

<button
onClick={()=>setOpen(!open)}
className="fixed bottom-6 right-6 bg-primary p-4 rounded-full shadow-lg hover:scale-110 transition"
>
<Bot size={22}/>
</button>

{/* Chat Panel */}

{open && (

<div className="fixed bottom-20 right-6 w-80 glass rounded-xl p-4">

<div className="h-64 overflow-y-auto space-y-3 mb-3">

{messages.map((msg,i)=>(
<div
key={i}
className={`text-sm ${
msg.role==="bot" ? "text-purple-300" : "text-white"
}`}
>
{msg.text}
</div>
))}

</div>

<div className="flex gap-2">

<input
value={input}
onChange={(e)=>setInput(e.target.value)}
placeholder="Ask about Umair..."
className="flex-1 bg-transparent border border-purple-700 rounded px-3 py-2 text-sm"
/>

<button
onClick={handleSend}
className="bg-primary px-3 rounded"
>
<Send size={16}/>
</button>

</div>

</div>

)}

</div>

);

}