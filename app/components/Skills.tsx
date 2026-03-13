const groups = [
  { icon:"🌐", cat:"Langages Web",      tags:["HTML5","CSS3","JavaScript ES6+","TypeScript","PHP"] },
  { icon:"⚛️", cat:"Frameworks & Libs", tags:["React","Next.js","Tailwind CSS","Express.js"] },
  { icon:"🗄️", cat:"Back-end & BDD",   tags:["Node.js","SQLite","MySQL","Prisma ORM"] },
  { icon:"💻", cat:"Programmation",     tags:["Python","Java","C++","POO"] },
  { icon:"🛠️", cat:"Outils & CMS",     tags:["Git","GitHub","VS Code","Linux","PrestaShop"] },
  { icon:"📱", cat:"En apprentissage",  tags:["Flutter","Mobile Cross-Platform","AI / ML"], learning:true },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-8 md:px-16 bg-white">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex items-center gap-2.5 font-mono text-xs tracking-widest uppercase text-[#c8792a] mb-3">
          <span className="w-6 h-0.5 bg-[#c8792a] rounded" />
          Expertise technique
        </div>
        <h2 className="font-playfair font-bold text-[#1a1714] tracking-tight mb-11"
            style={{ fontSize:"clamp(1.8rem,3.5vw,2.7rem)" }}>
          Mes Compétences
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {groups.map(g => (
            <div key={g.cat} className="bg-[#faf8f4] rounded-[20px] p-7 border border-[#e8e0d4] hover:-translate-y-1 hover:shadow-xl hover:border-[#e8a86a] transition-all duration-300">
              <div className="w-11 h-11 bg-[#f7ead8] rounded-xl flex items-center justify-center text-xl mb-4">{g.icon}</div>
              <div className="text-xs font-semibold tracking-widest uppercase text-[#6b5b4e] mb-4">{g.cat}</div>
              <div className="flex flex-wrap gap-2">
                {g.tags.map(t => (
                  <span key={t} className={`font-mono text-xs px-2.5 py-1.5 rounded-lg border ${
                    g.learning
                      ? "bg-[#fffbec] border-[#f0d47a] text-[#9a7010]"
                      : "bg-white border-[#e8e0d4] text-[#3a3330]"
                  }`}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
