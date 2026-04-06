import { ArrowRight, Heart, Smile, TrendingUp } from "lucide-react";
import doctorPatientImg from "/doctor2.jpeg";
import doctorWorkingImg from "/doctor3.jpeg";
import doctorRevenueImg from "/Hero2.jpeg";

const benefits = [
  {
    icon: Heart,
    title: "Provide the best care possible to their patients",
    points: [
      "Healthy communities start with more qualitative clinical time, allowing practitioners to focus on patient care.",
      "Access more complete patient data, summaries, and AI-generated insights for more informed decision-making.",
      "Empower patients who actively engage in their own health journey.",
    ],
    image: doctorPatientImg,
    imageAlt: "Doctor consulting with patient",
  },
  {
    icon: Smile,
    title: "Have a better working life",
    points: [
      "Reduce administrative overhead and paperwork with smart automation tools.",
      "Enjoy a more balanced work environment, allowing you to focus on what matters most.",
      "Access enhanced professional cooperation, improving team collaboration and efficiency.",
    ],
    image: doctorWorkingImg,
    imageAlt: "Doctor working at desk",
    reverse: true,
  },
  {
    icon: TrendingUp,
    title: "Grow their revenues",
    points: [
      "Attract more patients and increase online visibility across all channels.",
      "Gain access to new revenue streams and diversify your financial portfolio.",
      "Control your financial health with real-time analytics and reporting.",
    ],
    image: doctorRevenueImg,
    imageAlt: "Healthcare professionals collaborating",
  },
];

const BenefitsSection = () => (
  <section className="py-20 md:py-28">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center max-w-2xl mx-auto mb-20">
        <h2 className="text-3xl md:text-4xl font-extrabold text-foreground leading-tight">
          This OS aims to free and augment health professionals
        </h2>
      </div>

      <div className="space-y-24">
        {benefits.map((b, i) => (
          <div
            key={i}
            className={`flex flex-col ${
              b.reverse ? "md:flex-row-reverse" : "md:flex-row"
            } gap-12 md:gap-16 items-center`}
          >
            <div className="flex-1 space-y-5">
              <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center">
                <b.icon size={24} className="text-accent-foreground" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                {b.title}
              </h3>
              <ul className="space-y-3">
                {b.points.map((p, j) => (
                  <li
                    key={j}
                    className="flex gap-3 items-start text-muted-foreground"
                  >
                    <ArrowRight
                      size={18}
                      className="text-primary mt-1 shrink-0"
                    />
                    <span className="text-sm leading-relaxed">{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex-1">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <img
                  src={b.image}
                  alt={b.imageAlt}
                  loading="lazy"
                  width={640}
                  height={512}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default BenefitsSection;
