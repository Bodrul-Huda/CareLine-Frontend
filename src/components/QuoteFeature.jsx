import React from "react";
import { Quote } from "lucide-react";

const QuoteFeature = () => {
  return (
    <section className="py-40 px-4  ">
      <div className="max-w-4xl mx-auto text-center text-blue-600">
        <Quote className="w-16 h-16 mx-auto mb-8 text-blue-600 opacity-80" />
        <blockquote className="text-2xl md:text-3xl font-light leading-relaxed mb-8">
          "Healthcare systems are stretched thin. Patients face delays and
          barriers. Providers are burning out. Technology and AI can rebalance
          the system by strengthening caregivers and improving access for all."
        </blockquote>
      </div>
    </section>
  );
};

export default QuoteFeature;
