import React from "react";
import { FaInstagram } from 'react-icons/fa';

// Sito di presentazione di un brand casual — Tema scuro

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-gray-100">
      {/* HEADER */}
      <header className="bg-gray-800/70 backdrop-blur sticky top-0 z-30 border-b border-gray-700">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-tight text-white">CasualBrand</h1>
          <nav className="flex gap-6 text-sm">
            <a href="#about" className="hover:text-indigo-400">About</a>
            <a href="#collection" className="hover:text-indigo-400">Collezione</a>
            <a href="#contact" className="hover:text-indigo-400">Contatti</a>
          </nav>
        </div>
      </header>

      {/* HERO SECTION */}
      <main className="max-w-5xl mx-auto px-6 py-16 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold text-white">Scopri il nostro stile casual unico</h2>
        <p className="mt-4 text-gray-400 text-lg">Collezioni curate, design minimal e materiali di qualità per tutti i giorni.</p>
      </main>

      {/* ABOUT SECTION */}
      <section id="about" className="max-w-5xl mx-auto px-6 py-16">
        <h3 className="text-2xl font-bold text-center text-white">Chi siamo</h3>
        <p className="mt-4 text-gray-400 text-center">CasualBrand nasce dall'idea di creare capi confortevoli, versatili e sostenibili, pensati per chi vuole sentirsi a proprio agio senza rinunciare allo stile.</p>
      </section>

      {/* COLLECTION SECTION */}
      <section id="collection" className="max-w-5xl mx-auto px-6 py-16">
        <h3 className="text-2xl font-bold text-center text-white">La nostra collezione</h3>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <ProductCard title="Maglietta Basic" imgUrl="https://placehold.co/400x400/1a1a1a/ffffff?text=Maglietta" desc="Comoda e versatile, perfetta per tutti i giorni." />
          <ProductCard title="Felpa Casual" imgUrl="https://placehold.co/400x400/1a1a1a/ffffff?text=Felpa" desc="Calda, morbida e con un design minimal." />
          <ProductCard title="Pantaloni Chino" imgUrl="https://placehold.co/400x400/1a1a1a/ffffff?text=Pantaloni" desc="Eleganti ma confortevoli, ideali per ogni occasione." />
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="max-w-5xl mx-auto px-6 py-16 text-center">
        <h3 className="text-2xl font-bold text-white">Contattaci</h3>
        <p className="mt-2 text-gray-400">Vuoi saperne di più sulle nostre collezioni o collaborare con noi? Scrivici un messaggio su Instagram!</p>
        <div className="mt-6 flex justify-center">
          <a href="https://instagram.com/tuoaccount" target="_blank" rel="noopener noreferrer" className="text-4xl text-pink-500 hover:text-pink-400">
            <FaInstagram />
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-800 bg-gray-900">
        <div className="max-w-5xl mx-auto px-6 py-6 text-sm text-gray-500 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>© {new Date().getFullYear()} CasualBrand — Tutti i diritti riservati.</div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-gray-300">Privacy</a>
            <a href="#" className="hover:text-gray-300">Termini</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ProductCard({ title, imgUrl, desc }) {
  return (
    <div className="bg-gray-800 border border-gray-700 p-4 rounded-lg shadow-sm text-center">
      <img src={imgUrl} alt={title} className="rounded-xl mx-auto mb-4" />
      <h4 className="font-semibold text-white">{title}</h4>
      <p className="mt-2 text-gray-400 text-sm">{desc}</p>
    </div>
  );
}
