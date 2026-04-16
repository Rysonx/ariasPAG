'use client'
import { useState } from 'react'
import SocialLinks from './../components/SocialLinks'
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Barra Superior Fija */}
      <nav className="fixed top-0 left-0 w-full z-[60] p-6 flex justify-end items-center bg-zinc-950/80 backdrop-blur-md border-b border-white/5">
        {/* Botón Hamburguesa */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="relative z-[70] space-y-1.5 p-2 focus:outline-none"
        >
          <div className={`w-6 h-0.5 bg-white transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></div>
          <div className={`w-6 h-0.5 bg-white transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`}></div>
          <div className={`w-6 h-0.5 bg-white transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></div>
        </button>
      </nav>

      {/* Menú Fullscreen (Fuera del <nav> para evitar conflictos de posicionamiento) */}
      <div className={`fixed inset-0 bg-black z-[55] flex flex-col items-center justify-center gap-8 transition-all duration-500 ease-in-out ${
        isOpen ? 'opacity-90 pointer-events-auto' : 'opacity-0 pointer-events-none -translate-y-5'
      }`}>
        {['Inicio', 'Música', 'Beats', 'Contacto'].map((item) => (
          <a 
            key={item} 
            href={`#${item.toLowerCase()}`} 
            onClick={() => setIsOpen(false)} 
            className="text-4xl font-light tracking-widest text-white transition-all duration-50 ease-in-out hover:scale-110"
          >
            {item}
          </a>
        ))}
        <SocialLinks />
      </div>
            
        
    </>
  )
}