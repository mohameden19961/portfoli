export default function Awards() {
  return (
    <section id="awards" className="py-24 px-8 md:px-16 bg-[#1a1714]">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex items-center gap-2.5 font-mono text-xs tracking-widest uppercase text-[#e8a86a] mb-3">
          <span className="w-6 h-0.5 bg-[#e8a86a] rounded" />
          Compétitions nationales
        </div>
        <h2 className="font-playfair font-bold text-white tracking-tight mb-11"
            style={{ fontSize:"clamp(1.8rem,3.5vw,2.7rem)" }}>
          Distinctions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {[
            { ico:"🥇", title:"Médaille d'Or — Nuit de l'Info",     desc:"1ère place au hackathon national. Application complète livrée en moins de 24h en équipe." },
            { ico:"🥈", title:"2ème Place — Défi de Programmation",  desc:"2ème place à une compétition algorithmique nationale. Résolution de problèmes sous contrainte de temps." },
          ].map(a => (
            <div key={a.title} className="bg-white/[0.04] border border-white/10 rounded-[20px] p-9 flex gap-6 items-start hover:bg-white/[0.07] hover:border-[#c8792a]/40 hover:-translate-y-1 transition-all duration-300">
              <span className="text-5xl flex-shrink-0">{a.ico}</span>
              <div>
                <div className="font-playfair font-bold text-lg text-white mb-2">{a.title}</div>
                <div className="text-sm text-white/50 leading-relaxed">{a.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
