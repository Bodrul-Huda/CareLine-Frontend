const milestones = [
  {
    year: "2013–2015",
    title: "Foundation",
    description: "Online appointment booking launched in Europe.",
  },
  {
    year: "2016–2018",
    title: "Expansion",
    description: "Teleconsultation and multi-specialty support added.",
  },
  {
    year: "2019–2021",
    title: "Acceleration",
    description: "COVID response tools and vaccination platform deployed.",
  },
  {
    year: "2022–2023",
    title: "Platform era",
    description:
      "Full operating system with AI, billing, and care coordination.",
  },
  {
    year: "2024–2026",
    title: "Next frontier",
    description:
      "Predictive health insights and cross-border interoperability.",
  },
];

const TimelineSection = () => (
  <section className="py-20 md:py-28 bg-gradient-to-br from-primary to-[hsl(var(--hero-gradient-end))] text-primary-foreground">
    <div className="max-w-7xl mx-auto px-6">
      <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-16">
        The Evolution of CareLine
      </h2>

      <div className="relative">
        {/* Desktop line */}
        <div className="hidden md:block absolute top-8 left-0 right-0 h-0.5 bg-primary-foreground/20" />

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {milestones.map((m, i) => (
            <div key={i} className="relative text-center md:text-left">
              <div className="hidden md:flex w-4 h-4 rounded-full bg-primary-foreground mx-auto md:mx-0 mb-4 ring-4 ring-primary-foreground/20 relative z-10" />
              <p className="text-xs font-bold tracking-wider uppercase opacity-70 mb-1">
                {m.year}
              </p>
              <h4 className="text-base font-bold mb-1">{m.title}</h4>
              <p className="text-sm opacity-80 leading-relaxed">
                {m.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default TimelineSection;
