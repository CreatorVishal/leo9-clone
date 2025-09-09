import React, { useState } from "react";
import { motion } from "framer-motion";

const links = [
  { name: "Home", href: "#" },
  { name: "Work", href: "#" },
  { name: "Services", href: "#" },
  { name: "Contact", href: "#" },
];

export default function Navbar(){
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white shadow-md fixed w-full z-30">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <a href="#" className="text-2xl font-bold text-indigo-600">Mobix</a>

        {/* desktop links */}
        <nav className="hidden md:flex items-center gap-6">
          {links.map((l)=>(
            <motion.a
              key={l.name}
              href={l.href}
              className="text-gray-700 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-300 rounded px-1"
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {l.name}
            </motion.a>
          ))}
          <a href="#" className="ml-2 bg-indigo-600 text-white px-4 py-2 rounded shadow hover:bg-indigo-500">Get started</a>
        </nav>

        {/* mobile hamburger */}
        <button className="md:hidden p-2 rounded" onClick={()=>setOpen(!open)} aria-label="Toggle menu">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* mobile menu */}
      {open && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="md:hidden bg-white shadow">
          <div className="px-4 py-4 flex flex-col gap-3">
            {links.map(l=>(
              <a key={l.name} href={l.href} className="block text-gray-700 py-2">{l.name}</a>
            ))}
            <a href="#" className="inline-block bg-indigo-600 text-white px-4 py-2 rounded">Get started</a>
          </div>
        </motion.div>
      )}
    </header>
  );
}
