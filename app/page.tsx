import Image from 'next/image' // Importamos el componente de imagen optimizado
import Navbar from './components/Navbar'
import MusicPlayer from './components/MusicPlayer'
import SocialLinks from './components/SocialLinks'

export default function Home() {
  return (
    // Contenedor principal con el color de fondo base (negro/zinc-950)
    <main className="min-h-screen bg-zinc-950 text-white selection:bg-white selection:text-black relative overflow-hidden">
      
      {/* --- SECCIÓN DE IMAGEN DE FONDO Y DEGRADADO --- */}
      <div className="absolute inset-0 z-0 h-[60vh] w-full"> {/* h-[80vh] controla hasta dónde llega la imagen */}
        <Image
          src="/img/arias_img.jpg" // Cambia esto por el nombre de tu imagen en /public
          alt="Arias - Background"
          fill // Ocupa todo el contenedor padre
          className="object-cover object-center opacity-40" // Ajusta la opacidad para que no compita con el texto
          priority // Carga esta imagen primero
        />
        
        {/* Capa de Degradado: Se funde de transparente (arriba) a negro (abajo) */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-zinc-950/50 to-zinc-950"></div>
      </div>
      {/* ----------------------------------------------- */}

      {/* Contenido de la página (z-10 para estar sobre el fondo) */}
      <div className="relative z-10">
        <Navbar />
        
        {/* Hero Section */}
        <section className="h-[80vh] flex flex-col items-center justify-end pb-20 text-center px-6">
        {/* justify-end lo tira al fondo, pb-20 lo separa un poco del borde final */}
        <h1 className="text-[15vw] font-black leading-none tracking-tighter mix-blend-difference">
          elArias
        </h1>
        <p className="text-zinc-400 tracking-[0.8em] lowercase text-[11px] mt-6 bg-zinc-950/40 px-4 py-1 backdrop-blur-sm inline-block">
          Urban Producer / Sound Engineer
        </p>
      </section>
        {/* Footer */}
        
        {/* Sección de Música */}
        <div id="música" className=" bg-zinc-950"> {/* Fondo negro sólido aquí */}
          <MusicPlayer />
        </div>
        
        
      </div>
    </main>
  )
}