import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "./imgs/logo.jpg";


export default function Navbar() {
const [open, setOpen] = useState(false);


return (
<nav className="sticky top-0 w-full bg-black text-white px-6 py-4 flex items-center justify-between relative z-50">
{/* Logo */}
<div className="text-4xl font-bold">
Rent a car <span className="text-yellow-500">55</span>
</div>


{/* Desktop links */}
<div className="hidden md:flex gap-8 items-center">
<a href="#" className="hover:text-yellow-500 transition">Početna</a>
<a href="#cars" className="hover:text-yellow-500 transition">Vozila</a>
<a href="#contact" className="hover:text-yellow-500 transition">Kontakt</a>
<button  className="bg-yellow-500 text-black font-semibold rounded-xl px-6 py-2 hover:bg-yellow-400 transition">
<a href="#rezervacija">Rezerviši odmah</a>
</button>
</div>


{/* Mobile menu button */}
<button
className="md:hidden"
onClick={() => setOpen(!open)}
>
{open ? <X size={28} /> : <Menu size={28} />}
</button>


{/* Mobile dropdown */}
{open && (
<div className="absolute top-full left-0 w-full bg-black flex flex-col items-start p-6 gap-4 md:hidden shadow-lg z-20">
<a href="#" className="hover:text-yellow-500 transition text-lg">Početna</a>
<a href="#cars" className="hover:text-yellow-500 transition text-lg">Vozila</a>
<a href="#contact" className="hover:text-yellow-500 transition text-lg">Kontakt</a>
<button href="#rezervacija" className="bg-yellow-500 text-black font-semibold rounded-xl px-6 py-2 w-full hover:bg-yellow-400 transition">
Rezerviši odmah
</button>
</div>
)}
</nav>
);
}