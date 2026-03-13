const projects = [
  {
    num:"01", color:"from-[#2d4a3e] to-[#5a8a6a]",
    type:"Projet de groupe · Web médical",
    title:"Gestion des Dossiers Patients",
    desc:"Application CRUD complète pour les dossiers médicaux avec gestion des rôles (médecin / administrateur), interface responsive et sessions sécurisées.",
    stack:["PHP","MySQL","HTML5","CSS3","JavaScript"]
  },
  {
    num:"02", color:"from-[#2a3d6b] to-[#5a6aba]",
    type:"Projet de groupe · Full-Stack",
    title:"Détection de Triche aux Examens (PSE)",
    desc:"Système full-stack avec API REST, détection comportementale en temps réel et rapports automatisés. Interface Next.js + TypeScript stylisée avec Tailwind.",
    stack:["Next.js","React","TypeScript","Node.js","Prisma","Tailwind"]
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-8 md:px-16 bg-[#f5f1eb]">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex items-center gap-2.5 font-mono text-xs tracking-widest uppercase text-[#c8792a] mb-3">
          <span className="w-6 h-0.5 bg-[#c8792a] rounded" />
          Réalisations académiques
        </div>
        <h2 className="font-playfair font-bold text-[#1a1714] tracking-tight mb-11"
            style={{ fontSize:"clamp(1.8rem,3.5vw,2.7rem)" }}>
          Projets
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map(p => (
            <div key={p.num} className="bg-white rounded-3xl overflow-hidden border border-[#e8e0d4] hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">
              <div className={`h-40 bg-gradient-to-br ${p.color} relative flex items-end p-5`}>
                <span className="font-playfair font-black text-[5rem] text-white/10 absolute top-[-8px] right-4 leading-none">{p.num}</span>
                <span className="font-mono text-xs text-white/75 bg-white/15 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/20">{p.type}</span>
              </div>
              <div className="p-7">
                <h3 className="font-playfair font-bold text-xl text-[#1a1714] mb-3 leading-snug">{p.title}</h3>
                <p className="text-sm text-[#6b5b4e] leading-relaxed mb-5">{p.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {p.stack.map(s => (
                    <span key={s} className="font-mono text-xs px-2.5 py-1 bg-[#f7ead8] text-[#c8792a] rounded-md">{s}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
