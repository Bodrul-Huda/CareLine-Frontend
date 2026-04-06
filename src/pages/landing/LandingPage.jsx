import Features from "../../components/Features";
import Testimonials from "../../components/Testimonials";
import AboutUs from "../../components/AboutUs";
import Contact from "../../components/Contact";
import Hero from "../../components/Hero";
import QuoteFeature from "../../components/QuoteFeature";

export default function LandingPage() {
  return (
    <div className="font-sans ">
      <Hero />
      <div className="space-y-11.25">
        <QuoteFeature />
      </div>

      <div className="py-32">
        <Features />
      </div>
      <div className="py-16">
        <Testimonials />
      </div>
      <div className="">
        <AboutUs />
      </div>
      <div className="">
        <Contact />
      </div>
    </div>
  );
}
