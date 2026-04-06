const testimonials = [
  {
    name: "Dr. Smith",
    role: "Cardiologist",
    text: "CareLine helps me manage patients efficiently.",
  },
  {
    name: "Jane Doe",
    role: "Patient",
    text: "Booking appointments has never been easier!",
  },
  {
    name: "John Lee",
    role: "Receptionist",
    text: "Scheduling is now seamless.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-white px-4">
      <h2 className="text-4xl font-bold text-center mb-12">What People Say</h2>
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((t, i) => {
          const gradients = [
            "bg-linear-to-b from-white to-blue-100",
            "bg-linear-to-b from-white to-orange-100",
            "bg-linear-to-b from-white to-green-100",
          ];
          return (
            <div key={i} className={`p-6 rounded-lg shadow-lg ${gradients[i]}`}>
              <p className="mb-4">"{t.text}"</p>
              <h4 className="font-semibold">{t.name}</h4>
              <span className="text-sm text-gray-500">{t.role}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
