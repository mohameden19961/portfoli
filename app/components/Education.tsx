export default function Education() {
  return (
    <section id="education" className="py-24 px-8 md:px-16 bg-[#f5f1eb]">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex items-center gap-2.5 font-mono text-xs tracking-widest uppercase text-[#c8792a] mb-3">
          <span className="w-6 h-0.5 bg-[#c8792a] rounded" />
          Parcours &amp; Savoir
        </div>
        <h2 className="font-playfair font-bold text-[#1a1714] tracking-tight mb-11"
            style={{ fontSize:"clamp(1.8rem,3.5vw,2.7rem)" }}>
          Formation &amp; Certifications
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Colonne gauche */}
          <div>
            <div className="font-mono text-xs tracking-widest uppercase text-[#c8792a] mb-5">Formation académique</div>
            {[
              { deg:"L2 — Développement Web & Multimédia", school:"SUPNUM, Nouakchott", yr:"2024 — 2026", active:true },
              { deg:"Baccalauréat — Série Mathématiques C", school:"Mauritanie",          yr:"",           active:false },
            ].map(e => (
              <div key={e.deg} className="flex gap-5 mb-8">
                <div className="relative flex-shrink-0 mt-1.5">
                  <div className={`w-3 h-3 rounded-full ${e.active ? "bg-[#c8792a]" : "bg-[#e8e0d4]"}`} />
                  <span className="absolute top-[11px] left-[5px] w-[2px] h-[55px] bg-[#e8e0d4] block" />
                </div>
                <div>
                  <div className="font-playfair font-bold text-base text-[#1a1714] mb-0.5">{e.deg}</div>
                  <div className="text-sm text-[#c8792a] font-medium mb-0.5">{e.school}</div>
                  {e.yr && <div className="font-mono text-xs text-[#8a7d74]">{e.yr}</div>}
                </div>
              </div>
            ))}

            <div className="font-mono text-xs tracking-widest uppercase text-[#c8792a] mb-4 mt-6">Langues</div>
            <div className="flex gap-3">
              {[["Arabe","Maternelle"],["Français","Courant · B2"],["Anglais","Intermédiaire · B1"]].map(([n,lv]) => (
                <div key={n} className="flex-1 bg-white border border-[#e8e0d4] rounded-2xl p-4 text-center">
                  <div className="font-playfair font-bold text-sm text-[#1a1714]">{n}</div>
                  <div className="font-mono text-xs text-[#8a7d74] mt-1">{lv}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Colonne droite */}
          <div>
            <div className="font-mono text-xs tracking-widest uppercase text-[#c8792a] mb-4">Certifications</div>
            {["PIX — Compétences numériques","HP LIFE — Certification (×2)","Alison — Développement Web"].map(c => (
              <div key={c} className="flex items-center gap-3 bg-white border border-[#e8e0d4] rounded-xl px-5 py-3.5 mb-3 text-sm text-[#3a3330] font-medium hover:border-[#c8792a] hover:translate-x-1 transition-all">
                <span className="w-2 h-2 rounded-full bg-[#c8792a] flex-shrink-0" />{c}
              </div>
            ))}

            <div className="font-mono text-xs tracking-widest uppercase text-[#c8792a] mb-4 mt-7">Soft Skills</div>
            {["Travail en équipe","Résolution de problèmes","Autonomie & curiosité","Rigueur & organisation","Veille technologique"].map(s => (
              <div key={s} className="flex items-center gap-3 bg-white border border-[#e8e0d4] rounded-xl px-5 py-3.5 mb-3 text-sm text-[#3a3330] font-medium hover:border-[#c8792a] hover:translate-x-1 transition-all">
                <span className="w-2 h-2 rounded-full bg-[#c8792a] flex-shrink-0" />{s}
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
