export default function About() {
  return (
    <section>
      <div className="header-gradient rounded-xl p-8 text-white mb-6">
        <h1 className="text-3xl font-bold">About SimplerTech</h1>
        <p className="text-white/90 mt-1">
          We build colorful, modern web experiences.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="card p-6 bg-white">
          <h2 className="font-semibold text-primary mb-2">Our Mission</h2>
          <p className="text-gray-700">
            Deliver intuitive products with strong UX and reliable performance.
          </p>
        </div>
        <div className="card p-6 bg-white">
          <h2 className="font-semibold text-primary mb-2">Our Values</h2>
          <ul className="text-gray-700 list-disc pl-5 space-y-1">
            <li>Craftsmanship</li>
            <li>Speed</li>
            <li>Customer-first</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
