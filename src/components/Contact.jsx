export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-xl mx-auto glass p-10 rounded-3xl">
        <h2 className="text-3xl font-bold text-primary mb-6">
          Contact Me
        </h2>

        <form className="space-y-6">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 bg-transparent border border-primary rounded-xl"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 bg-transparent border border-primary rounded-xl"
          />
          <textarea
            rows="4"
            placeholder="Your Message"
            className="w-full p-3 bg-transparent border border-primary rounded-xl"
          />
          <button className="w-full py-3 bg-primary rounded-xl hover:bg-secondary transition">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}