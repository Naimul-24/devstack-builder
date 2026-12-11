import { useState } from "react";

const links = [
  ["Home", "#home"], ["Technologies", "#technologies"], ["Projects", "#stack"],
  ["About", "#about"], ["Contact", "#contact"],
];

export function Logo() {
  return (
    <a href="#home" className="flex items-center gap-1.5 whitespace-nowrap">
      <img src="/logo.svg" alt="" className="size-6 sm:size-8" />
      <span className="text-brand text-sm font-extrabold sm:text-xl">Dev Stack</span>
    </a>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-2 px-4 py-3 lg:grid-cols-[auto_1fr_auto]">
        <button className="justify-self-start p-1 text-2xl leading-none lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? "✕" : "☰"}
        </button>
        <Logo />
        <ul className="hidden justify-center gap-8 text-sm font-medium text-slate-600 lg:flex">
          {links.map(([label, href]) => (
            <li key={label}><a href={href} className="hover:text-pink-600">{label}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-1 justify-self-end whitespace-nowrap text-xs font-semibold sm:gap-3 sm:text-sm">
          <button className="px-1 py-2 text-slate-700">Sign In</button>
          <button className="bg-brand rounded-full px-3 py-2 text-white sm:px-5">Sign Up</button>
        </div>
      </nav>
      {open && (
        <ul className="border-t border-slate-100 px-4 py-2 font-medium lg:hidden">
          {links.map(([label, href]) => (
            <li key={label}><a href={href} className="block py-2" onClick={() => setOpen(false)}>{label}</a></li>
          ))}
        </ul>
      )}
    </header>
  );
}