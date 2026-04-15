import { Github, Linkedin } from "lucide-react";

export default function Footer(){

return(

<footer className="py-10 text-center border-t border-purple-900 mt-20">

{/* Social Icons */}

<div className="flex justify-center gap-6 mb-6">

<a
href="https://github.com/umairjs-codes"
target="_blank"
rel="noopener noreferrer"
className="text-gray-400 hover:text-primary transition transform hover:scale-110"
>
<Github size={24}/>
</a>

<a
href="https://www.linkedin.com/in/syed-umair-ali-a01b87262"
target="_blank"
rel="noopener noreferrer"
className="text-gray-400 hover:text-primary transition transform hover:scale-110"
>
<Linkedin size={24}/>
</a>

</div>

<p className="text-gray-400">
Built with React, AI tools and curiosity.
</p>

<p className="text-gray-500 mt-2">
© 2026 Syed Umair Ali
</p>

</footer>

);
}