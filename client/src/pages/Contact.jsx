export default function Contact() {
  return (
    <section>
      <div className="header-gradient rounded-xl p-8 text-white mb-6">
        <h1 className="text-3xl font-bold">Contact Us</h1>
        <p className="text-white/90 mt-1">We’d love to hear from you.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="card p-6 bg-white">
          <h2 className="font-semibold text-primary mb-2">Say Hello</h2>
          <form className="space-y-3">
            <input
              className="w-full border rounded-md px-3 py-2"
              placeholder="Your name"
            />
            <input
              className="w-full border rounded-md px-3 py-2"
              placeholder="Email"
              type="email"
            />
            <textarea
              className="w-full border rounded-md px-3 py-2"
              rows="4"
              placeholder="Message"
            />
            <button className="btn">Send</button>
          </form>
        </div>
        <div className="card p-6 bg-white">
          <h2 className="font-semibold text-primary mb-2">Info</h2>
          <p className="text-gray-700">Email: hello@simplertech.demo</p>
          <p className="text-gray-700">Phone: +91 00000 00000</p>
        </div>
      </div>
    </section>
  );
}
