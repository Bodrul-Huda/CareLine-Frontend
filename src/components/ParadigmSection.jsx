import { useState } from "react";
import {
  Bot,
  CalendarCheck,
  BarChart3,
  Users2,
  ShieldCheck,
} from "lucide-react";
import aiSupportImg from "/ai-support.jpg";

const tabs = [
  { id: "ai", label: "AI & Automation", icon: Bot },
  { id: "scheduling", label: "Patient scheduling", icon: CalendarCheck },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "collaboration", label: "Team experience", icon: Users2 },
  { id: "compliance", label: "Data Governance", icon: ShieldCheck },
];

const tabContent = {
  ai: {
    title: "Built-in AI support across all domains",
    description:
      "The OS leverages advanced artificial intelligence and machine learning to support health professionals in making faster, data-driven decisions — from diagnosis to scheduling.",
  },
  scheduling: {
    title: "Smart patient scheduling",
    description:
      "Intelligent appointment management that reduces no-shows, optimizes your calendar, and gives patients a seamless booking experience.",
  },
  analytics: {
    title: "Actionable practice analytics",
    description:
      "Real-time dashboards and reports that help you understand patient flow, revenue trends, and operational efficiency at a glance.",
  },
  collaboration: {
    title: "Seamless team collaboration",
    description:
      "Shared workspaces, secure messaging, and coordinated care plans that keep your entire team aligned and productive.",
  },
  compliance: {
    title: "Enterprise-grade data governance",
    description:
      "Full compliance with healthcare regulations, encrypted data storage, and granular access controls to protect sensitive patient information.",
  },
};

export default function ParadigmSection() {
  const [active, setActive] = useState("ai");
  const content = tabContent[active];

  return (
    <section className="py-20 md:py-28 bg-section-light">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-extrabold text-foreground text-center mb-12">
          CareLine is a new paradigm to health professionals
        </h2>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-14">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                active === t.id
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-card text-muted-foreground border border-border hover:border-primary/40 hover:text-foreground"
              }`}
            >
              <t.icon size={16} />
              {t.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <img
              src={aiSupportImg}
              alt="MedOS platform interface"
              loading="lazy"
              width={640}
              height={512}
              className="w-full h-auto object-cover"
            />
          </div>

          <div className="space-y-5">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground">
              {content.title}
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              {content.description}
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              Learn more →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
