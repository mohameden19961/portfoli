export default function Contact() {
  const cards = [
    { icon:"📞", label:"Téléphone",    value:"+222 41 74 59 04", href:"tel:+22241745904" },
    { icon:"✉️", label:"Email",        value:"24068@supnum.mr",  href:"mailto:24068@supnum.mr" },
    { icon:"🔗", label:"GitHub",       value:"mohameden19961",   href:"https://github.com/mohameden19961" },
    { icon:"📍", label:"Localisation", value:"Nouakchott, MR",  href:null },
  ];
  return (
    <section id="contact" className="py-24 px-8 md:px-16 bg-white text-center">
      <div className="max-w-[1280px] mx-auto">
        <div className="inline-flex items-center gap-2 bg-[#e8f5ee] text-[#3d6b4f] border border-[#b0d9bf] rounded-full font-mono text-xs font-medium px-5 py-2 mb-6 tracking-wider">
          <span className="w-2 h-2 rounded-full bg-[#3d6b4f] animate-pulse inline-block" />
          Disponible immédiatement
        </div>
        <h2 className="font-playfair font-bold text-[#1a1714] tracking-tight mb-3"
            style={{ fontSize:"clamp(1.8rem,3.5vw,2.7rem)" }}>
          Me Contacter
        </h2>
        <p className="text-[#8a7d74] text-sm max-w-md mx-auto mb-10 leading-relaxed">
          À la recherche d&apos;un stage en développement web ou logiciel.
        </p>
        <div className="flex flex-wrap justify-center gap-5">
          {cards.map(c => {
            const inner = (
              <>
                <span className="text-3xl">{c.icon}</span>
                <span className="font-mono text-xs uppercase tracking-widest text-[#8a7d74]">{c.label}</span>
                <span className="text-sm text-[#c8792a] font-semibold">{c.value}</span>
              </>
            );
            return c.href ? (
              <a key={c.label} href={c.href}
                 target={c.href.startsWith("http") ? "_blank" : undefined}
                 rel="noopener noreferrer"
                 className="bg-[#faf8f4] border border-[#e8e0d4] rounded-3xl px-10 py-7 flex flex-col items-center gap-2 min-w-[155px] no-underline hover:-translate-y-1 hover:shadow-lg hover:border-[#c8792a] transition-all duration-300">
                {inner}
              </a>
            ) : (
              <div key={c.label} className="bg-[#faf8f4] border border-[#e8e0d4] rounded-3xl px-10 py-7 flex flex-col items-center gap-2 min-w-[155px]">
                {inner}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
