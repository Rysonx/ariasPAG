export default function SocialLinks() {
  // Creamos un objeto para cada red con su nombre y su link real
  const socialData = [
    { name: "Instagram", url: "https://www.instagram.com/el.4rias/?hl=es" },
    { name: "Spotify", url: "https://open.spotify.com/intl-es/artist/1SWu9QyMSXPQvkVRkH1MhT?si=3EIL4TgXRGKELiIY21puIw" },
    { name: "YouTube", url: "https://www.youtube.com/@elAriass" },
  ];
  
  return (
    <footer className="mt-20 flex gap-10">
      {socialData.map((social) => (
        <a 
          key={social.name}
          href={social.url} // Aquí es donde se pone el link
          target="_blank"   // Esto hace que se abra en una pestaña nueva
          rel="noopener noreferrer" // Seguridad para links externos
          className="text-zinc-500 hover:text-white text-xs tracking-widest transition-colors"
        >
          {social.name}
        </a>
      ))}
    </footer>
  );
}