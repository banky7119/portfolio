"use client";

export default function Navbar() {
  return (
    <nav className="w-full px-6 py-4 flex justify-between items-center border-b border-white/10 fixed top-0 bg-[#0a0a0a]/90 backdrop-blur-sm z-50">
      <span className="font-semibold text-lg">Ahmad's Space</span>

      <div className="flex gap-6 text-sm text-white/80">
        <a href="#projects" className="hover:text-white">Projects</a>
        <a href="#about" className="hover:text-white">About</a>
        <a href="#contact" className="hover:text-white">Contact</a>
      </div>
    </nav>
  );
}

