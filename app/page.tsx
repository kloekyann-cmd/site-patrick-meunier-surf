import Navbar from "@/src/components/Navbar";
import Hero from "@/src/components/Hero";
import Shaping from "@/src/components/Shaping";
import Atelier from "@/src/components/Atelier";
import Gallery from "@/src/components/Gallery";
import Contact from "@/src/components/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Shaping />
        <Atelier />
        <Gallery />
        <Contact />
      </main>
      <footer className="bg-anthracite border-t border-sable/10 py-8 px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">

          {/* Mentions légales */}
          <p className="text-[11px] text-sable/30 tracking-wide text-center sm:text-left">
            © {new Date().getFullYear()} Mola Mola · Artisan-shaper · Penmarc'h – Plomeur
            <br />
            <span className="text-sable/20">
              SIRET 987 781 010 00010 · RCS Quimper · Responsable : Patrick Meunier
            </span>
          </p>

          {/* Réseaux sociaux */}
          <div className="flex items-center gap-5">
            <a
              href="#"
              aria-label="Instagram"
              className="text-sable/30 hover:text-sable/60 transition-colors"
            >
              {/* Instagram */}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
              </svg>
            </a>
            <a
              href="#"
              aria-label="Facebook"
              className="text-sable/30 hover:text-sable/60 transition-colors"
            >
              {/* Facebook */}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
            </a>
          </div>

        </div>
      </footer>
    </>
  );
}
