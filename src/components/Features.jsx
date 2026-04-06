const features = [
  { title: "Easy Booking", desc: "Book appointments in seconds." },
  { title: "Doctor Dashboard", desc: "Manage schedules and patients." },
  { title: "Patient Records", desc: "Securely store health records." },
  { title: "Notifications", desc: "Never miss an appointment." },
];

export default function Features() {
  return (
    <section className="py-40 bg-indigo-950 px-4">
      <h2 className="text-4xl font-bold text-center mb-12 text-white">
        Features
      </h2>
      <div className="flex flex-col lg:flex-row items-center max-w-6xl mx-auto gap-12">
        {/* Left Side: Features */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className="p-6 rounded-lg hover:shadow-xl hover:scale-105 transition-all duration-300 bg-white/2.5 border border-white/50 backdrop-blur-sm shadow-[inset_0_1px_0px_rgba(255,255,255,0.75),0_0_9px_rgba(0,0,0,0.2),0_3px_8px_rgba(0,0,0,0.15)] hover:bg-white/30 before:absolute before:inset-0 before:rounded-lg before:bg-linear-to-br before:from-white/60 before:via-transparent before:to-transparent before:opacity-70 before:pointer-events-none after:absolute after:inset-0 after:rounded-lg after:bg-linear-to-tl after:from-white/30 after:via-transparent after:to-transparent after:opacity-50 after:pointer-events-none antialiased relative"
            >
              <h3 className="text-xl font-semibold mb-2 text-white">
                {f.title}
              </h3>
              <p className="text-gray-200">{f.desc}</p>
            </div>
          ))}
        </div>
        {/* Right Side: Doctor Image */}
        <div className="flex-1 flex justify-center">
          <div className="w-80 h-96 overflow-hidden rounded-full shadow-lg border-4 border-white">
            <img
              src="/Hero2.jpeg"
              alt="Doctor"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
