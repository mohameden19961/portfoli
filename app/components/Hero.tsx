export default function Hero() {
  const techs = ["React","Next.js","TypeScript","Node.js","Tailwind CSS","Prisma"];
  return (
    <section id="hero" className="min-h-screen grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-16 items-center px-8 md:px-16 pt-28 pb-16 max-w-[1280px] mx-auto">
      <div>
        <div className="inline-flex items-center gap-2 bg-[#f7ead8] text-[#c8792a] font-mono text-xs font-medium px-4 py-1.5 rounded-full border border-[#c8792a]/20 mb-7 tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-[#c8792a] inline-block" />
          Disponible pour un stage
        </div>

        <h1 className="font-playfair font-black leading-[1.05] tracking-tight text-[#1a1714] mb-6"
            style={{ fontSize: "clamp(2.8rem,5vw,5rem)" }}>
          Développeur<br />
          <span className="text-[#c8792a] italic">Full-Stack</span><br />
          &amp; Créatif
        </h1>

        <p className="text-[#6b5b4e] text-base leading-relaxed max-w-xl mb-9">
          Étudiant passionné, spécialisé en <strong className="text-[#1a1714]">React · Next.js · TypeScript</strong>. Rigoureux et curieux, prêt à m&apos;investir pleinement et apporter une valeur immédiate dès le premier jour.
        </p>

        <div className="flex flex-wrap gap-2 mb-10">
          {techs.map(t => (
            <span key={t} className="font-mono text-xs font-medium px-3.5 py-1.5 bg-white border-2 border-[#e8e0d4] rounded-lg text-[#3a3330] hover:border-[#c8792a] hover:text-[#c8792a] transition-colors cursor-default">
              {t}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-4 mb-10">
          <a href="#projects" className="bg-[#1a1714] text-white px-9 py-3.5 rounded-full font-semibold text-sm hover:bg-[#c8792a] transition-colors no-underline">
            Voir mes projets
          </a>
          <a href="#contact" className="border-2 border-[#e8e0d4] text-[#3a3330] px-9 py-3.5 rounded-full font-medium text-sm hover:border-[#c8792a] hover:text-[#c8792a] transition-colors no-underline">
            Me contacter
          </a>
        </div>

        <div className="flex flex-wrap gap-5">
          {[
            { icon:"📞", text:"+222 41 74 59 04", href:"tel:+22241745904" },
            { icon:"✉",  text:"24068@supnum.mr",  href:"mailto:24068@supnum.mr" },
            { icon:"🔗", text:"GitHub",            href:"https://github.com/mohameden19961" },
            { icon:"📍", text:"Nouakchott" },
          ].map(item => (
            <span key={item.text} className="flex items-center gap-1.5 text-sm text-[#8a7d74]">
              {item.icon}
              {item.href
                ? <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="hover:text-[#c8792a] transition-colors no-underline">{item.text}</a>
                : item.text}
            </span>
          ))}
        </div>
      </div>

      {/* PHOTO + STATS */}
      <div className="hidden lg:flex flex-col gap-5">
        <div className="w-full h-[350px] bg-white rounded-3xl overflow-hidden relative shadow-lg">
          <img
            src="/photo.jpg"
            alt="Abdy Mohameden"
            className="w-full h-full object-cover object-top"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          {[
            { n:"2+", l:"Projets livrés" },
            { n:"🥇", l:"Hackathon National" },
            { n:"6+", l:"Technos maîtrisées" },
            { n:"3",  l:"Langues parlées" },
          ].map(s => (
            <div key={s.l} className="bg-white border border-[#e8e0d4] rounded-2xl px-5 py-4 shadow-sm">
              <div className="font-playfair font-bold text-2xl text-[#1a1714] leading-none mb-1">{s.n}</div>
              <div className="text-xs text-[#8a7d74] font-medium">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
