export default function MusicPlayer() {
  // Reemplaza SOLO el ID después de /track/ con el tuyo
  const trackId = "5dITvojUhNAzONYXbL2amZ"; 
  const embedUrl = `https://open.spotify.com/embed/track/${trackId}?utm_source=generator&theme=0`;

  return (
    <section id="musica" className="w-full max-w-2xl mx-auto py-12 px-6">
      <div className="border border-white/15 hover:border-white/80 transition-all duration-100p-1 bg-zinc-900/50">
        <iframe 
          src={embedUrl}
          width="100%" 
          height="152" 
          frameBorder="0" 
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
          loading="lazy"
          className="border-white/15 contrast-125 hover:border-white/100 transition-all duration-100"
        ></iframe>
      </div>
    </section>
  )
}