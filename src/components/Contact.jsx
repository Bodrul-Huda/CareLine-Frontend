export default function Contact() {
  return (
    <section className="py-20 bg-indigo-950 text-white px-4 text-center">
      <h2 className="text-4xl font-bold mb-6">Get in Touch</h2>
      <p className="mb-6">
        Email: support@careline.com | Phone: +1 234 567 890
      </p>
      <form className="max-w-xl mx-auto flex flex-col gap-4">
        <input
          type="text"
          placeholder="Your Name"
          className="p-3 rounded bg-white text-gray-800 focus:bg-white/20 focus:backdrop-blur-sm focus:text-white transition-all duration-300"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="p-3 rounded bg-white text-gray-800 focus:bg-white/20 focus:backdrop-blur-sm focus:text-white transition-all duration-300"
        />
        <textarea
          placeholder="Message"
          className="p-3 rounded bg-white text-gray-800 focus:bg-white/20 focus:backdrop-blur-sm focus:text-white transition-all duration-300"
        ></textarea>
        <button
          type="submit"
          className="bg-white text-blue-600 py-3 cursor-pointer rounded font-semibold hover:bg-gray-100 transition"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
