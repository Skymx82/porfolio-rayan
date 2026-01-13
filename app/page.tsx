import Image from "next/image";
import Link from "next/link";
import { Github, Linkedin, Mail, FileText, ExternalLink, Code, Server, Database, Globe } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 font-sans selection:bg-neutral-700 selection:text-white">
      
      {/* --- HEADER / NAV --- */}
      <header className="fixed top-0 w-full z-50 bg-neutral-950/80 backdrop-blur-sm border-b border-neutral-800">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-bold text-xl tracking-tight">RG.</div>
          <nav className="hidden sm:flex gap-6 text-sm font-medium text-neutral-400">
            <Link href="#projets" className="hover:text-white transition-colors">Projets</Link>
            <Link href="#competences" className="hover:text-white transition-colors">Compétences</Link>
            <Link href="#veille" className="hover:text-white transition-colors">Veille</Link>
            <Link href="#contact" className="hover:text-white transition-colors">Contact</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 pt-32 pb-20">
        
        {/* --- HERO SECTION --- */}
        <section className="mb-24">
          <h1 className="text-5xl sm:text-7xl font-bold tracking-tighter text-white mb-6">
            Rayan Guyot
          </h1>
          <p className="text-xl text-neutral-400 max-w-2xl leading-relaxed mb-8">
            Étudiant en <span className="text-white font-medium">BTS SIO 2</span> (Services Informatiques aux Organisations). 
            Passionné par le développement web et l'administration système.
            J'aime construire des solutions simples et efficaces.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <a href="mailto:rayan.guyot@email.com" className="flex items-center gap-2 bg-white text-black px-5 py-3 rounded-md font-medium hover:bg-neutral-200 transition-colors">
              <Mail size={18} /> Me contacter
            </a>
            <a href="#" className="flex items-center gap-2 bg-neutral-800 text-white px-5 py-3 rounded-md font-medium hover:bg-neutral-700 transition-colors border border-neutral-700">
              <Github size={18} /> GitHub
            </a>
             <a href="#" className="flex items-center gap-2 bg-neutral-800 text-white px-5 py-3 rounded-md font-medium hover:bg-neutral-700 transition-colors border border-neutral-700">
              <Linkedin size={18} /> LinkedIn
            </a>
            {/* Bouton CV téléchargeable - Indispensable pour le BTS */}
            <a href="/cv.pdf" target="_blank" className="flex items-center gap-2 px-5 py-3 text-neutral-400 hover:text-white transition-colors">
              <FileText size={18} /> Voir mon CV
            </a>
          </div>
        </section>

        {/* --- COMPÉTENCES --- */}
        <section id="competences" className="mb-24">
          <h2 className="text-2xl font-semibold text-white mb-8 flex items-center gap-2">
            <Code size={24} /> Compétences Techniques
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {/* Liste des compétences - À MODIFIER SELON SLAM OU SISR */}
            {[
              { name: "HTML/CSS", icon: Globe },
              { name: "JavaScript / React", icon: Code },
              { name: "PHP / Symfony", icon: Server },
              { name: "MySQL / SQL", icon: Database },
              { name: "Git / GitHub", icon: Code },
              { name: "Docker", icon: Server },
              { name: "Tailwind CSS", icon: Globe },
              { name: "Linux", icon: Server },
            ].map((skill, index) => (
              <div key={index} className="flex items-center gap-3 p-4 rounded-lg bg-neutral-900 border border-neutral-800 hover:border-neutral-600 transition-colors">
                <skill.icon size={20} className="text-neutral-400" />
                <span className="font-medium">{skill.name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* --- PROJETS (Tableau E4) --- */}
        <section id="projets" className="mb-24">
          <h2 className="text-2xl font-semibold text-white mb-8">Projets Récents</h2>
          <div className="grid gap-6">
            
            {/* PROJET 1 */}
            <div className="group relative overflow-hidden rounded-xl bg-neutral-900 border border-neutral-800 p-6 hover:border-neutral-600 transition-all">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-white">Gestion de Parc (GLPI)</h3>
                <ExternalLink size={20} className="text-neutral-500 group-hover:text-white transition-colors" />
              </div>
              <p className="text-neutral-400 mb-6">
                Mise en place d'une solution de ticketing et gestion de parc informatique. 
                Configuration des droits utilisateurs et automatisation des inventaires.
              </p>
              <div className="flex gap-2 text-xs font-mono text-neutral-500">
                <span className="bg-neutral-800 px-2 py-1 rounded">PHP</span>
                <span className="bg-neutral-800 px-2 py-1 rounded">MySQL</span>
                <span className="bg-neutral-800 px-2 py-1 rounded">Apache</span>
              </div>
            </div>

            {/* PROJET 2 */}
            <div className="group relative overflow-hidden rounded-xl bg-neutral-900 border border-neutral-800 p-6 hover:border-neutral-600 transition-all">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-white">Site E-commerce</h3>
                <ExternalLink size={20} className="text-neutral-500 group-hover:text-white transition-colors" />
              </div>
              <p className="text-neutral-400 mb-6">
                Développement d'une application web de vente en ligne avec gestion de panier, 
                authentification client et panel administrateur (CRUD).
              </p>
              <div className="flex gap-2 text-xs font-mono text-neutral-500">
                <span className="bg-neutral-800 px-2 py-1 rounded">Symfony</span>
                <span className="bg-neutral-800 px-2 py-1 rounded">Twig</span>
                <span className="bg-neutral-800 px-2 py-1 rounded">Bootstrap</span>
              </div>
            </div>

             {/* PROJET 3 */}
             <div className="group relative overflow-hidden rounded-xl bg-neutral-900 border border-neutral-800 p-6 hover:border-neutral-600 transition-all">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-white">Portfolio Personnel</h3>
                <ExternalLink size={20} className="text-neutral-500 group-hover:text-white transition-colors" />
              </div>
              <p className="text-neutral-400 mb-6">
                Conception et développement de ce portfolio pour présenter mes compétences et projets de BTS SIO.
                Déploiement continu via Vercel.
              </p>
              <div className="flex gap-2 text-xs font-mono text-neutral-500">
                <span className="bg-neutral-800 px-2 py-1 rounded">Next.js</span>
                <span className="bg-neutral-800 px-2 py-1 rounded">Tailwind</span>
              </div>
            </div>

          </div>
        </section>

        {/* --- VEILLE TECHNOLOGIQUE --- */}
        <section id="veille" className="mb-24">
          <h2 className="text-2xl font-semibold text-white mb-6">Veille Technologique</h2>
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-8">
            <h3 className="text-lg font-bold text-white mb-2">Sujet : L'Intelligence Artificielle dans le dev (Exemple)</h3>
            <p className="text-neutral-400 mb-6">
              Ma veille se concentre sur l'impact des outils comme GitHub Copilot et ChatGPT 
              sur la productivité des développeurs et la qualité du code.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-4 text-sm text-neutral-500">
                <span className="w-24 font-mono text-neutral-600">Outils</span>
                <span>Feedly, Google Alerts, Twitter Tech</span>
              </div>
              <div className="flex items-center gap-4 text-sm text-neutral-500">
                <span className="w-24 font-mono text-neutral-600">Fréquence</span>
                <span>Hebdomadaire</span>
              </div>
            </div>
          </div>
        </section>

        {/* --- FOOTER --- */}
        <footer id="contact" className="border-t border-neutral-800 pt-10 text-center text-neutral-500 text-sm">
          <p className="mb-4">
            Développé par Rayan Guyot avec Next.js & Tailwind.
          </p>
          <div className="flex justify-center gap-6 mb-8">
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors">GitHub</a>
          </div>
          <p>© {new Date().getFullYear()} Rayan Guyot. BTS SIO 2.</p>
        </footer>

      </main>
    </div>
  );
}