import {
  CalendarDays,
  Users,
  HeartPulse,
  Handshake,
  Stethoscope,
  Landmark,
} from "lucide-react";

const features = [
  {
    icon: CalendarDays,
    title: "Management Tools & Digital Secretariat",
    description:
      "Scheduling and management tools for patient reception, online payments, and revenue management.",
  },
  {
    icon: Users,
    title: "Patient Acquisition",
    description:
      "Increase online visibility, reach patients easily, and access a strong referral network.",
  },
  {
    icon: HeartPulse,
    title: "Prevention & Continuous Care",
    description:
      "Preventive care campaigns, patient messaging, and remote health monitoring tools.",
  },
  {
    icon: Handshake,
    title: "Care Cooperation",
    description:
      "Seamless collaboration between health professionals with secure messaging and shared records.",
  },
  {
    icon: Stethoscope,
    title: "Clinical Solutions",
    description:
      "Electronic health records, clinical decision support, and diagnostic assistance tools.",
  },
  {
    icon: Landmark,
    title: "Financial Solutions",
    description:
      "Billing automation, insurance processing, and comprehensive financial performance dashboards.",
  },
];

const ProfessionGrid = () => (
  <section id="features" className="py-20 md:py-28 bg-indigo-950 text-white">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-3xl md:text-4xl font-extrabold  leading-tight">
          Over the past decade, we have built a full Operating System for health
          professionals
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((f) => (
          <article
            key={f.title}
            className="group bg-card/20 rounded-2xl border border-border p-7 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
              <f.icon
                size={24}
                className="text-accent-foreground group-hover:text-primary-foreground transition-colors"
              />
            </div>
            <h3 className="text-lg font-bold text-slate-200 mb-2">{f.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {f.description}
            </p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default ProfessionGrid;
