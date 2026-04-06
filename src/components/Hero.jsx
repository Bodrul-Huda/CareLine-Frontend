export default function Hero() {
  return (
    <section
      className="relative min-h-screen bg-cover bg-center"
      style={{
        backgroundImage: "url('/Hero1.png')",
        clipPath: "polygon(0 0, 100% 0, 100% 80%, 50% 100%, 0 80%)",
      }}
    >
      {/* Content */}
      <div className="absolute top-1/2 right-10 transform -translate-y-1/2 max-w-lg p-8 bg-slate-300/20 backdrop-blur-md rounded-lg shadow-lg">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight text-white">
          Your Health, Our Priority
        </h1>
        <p className="text-lg md:text-xl mb-8 leading-relaxed text-white">
          Experience cutting-edge healthcare management with CareLine. Book
          appointments, manage records, and connect with top doctors seamlessly.
        </p>
        <div className="flex justify-between sm:flex-row gap-4">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg">
            Get Started Today
          </button>

          <button className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-600 px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
}
