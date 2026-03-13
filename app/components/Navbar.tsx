"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between px-8 md:px-16 bg-[#faf8f4]/93 backdrop-blur-xl border-b border-[#e8e0d4]">
      <Link href="#hero" className="font-playfair font-bold text-lg text-[#1a1714] no-underline">
        Abdy<span className="text-[#c8792a]">.</span>
      </Link>
      <ul className="hidden md:flex gap-8 list-none">
        {[["#skills","Compétences"],["#projects","Projets"],["#awards","Distinctions"],["#education","Formation"]].map(([href,label]) => (
          <li key={href}>
            <a href={href} className="text-sm font-medium text-[#8a7d74] hover:text-[#c8792a] transition-colors no-underline">{label}</a>
          </li>
        ))}
        <li>
          <a href="#contact" className="text-sm font-semibold text-white bg-[#c8792a] hover:bg-[#1a1714] px-5 py-2 rounded-full transition-colors no-underline">
            Me contacter
          </a>
        </li>
      </ul>
    </nav>
  );
}
