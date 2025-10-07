"use client";
import Image from "next/image";
import Link from "next/link";

export default function ScienceProject() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-sky-900 via-indigo-900 to-emerald-900 text-white">
      {/* Navbar */}
      <header className="bg-black/50 backdrop-blur-md sticky top-0 z-50">
        <nav className="container mx-auto flex justify-between items-center p-5">
          <h1 className="text-2xl font-extrabold text-cyan-300">🔬 Science Hub</h1>
          <ul className="flex gap-6 text-lg">
            <li><Link href="#home" className="hover:text-cyan-200">Home</Link></li>
            <li><Link href="#about" className="hover:text-cyan-200">About</Link></li>
            <li><Link href="#experiments" className="hover:text-cyan-200">Experiments</Link></li>
            <li><Link href="#contact" className="hover:text-cyan-200">Contact</Link></li>
          </ul>
        </nav>
      </header>

      {/* Hero / Home */}
      <section id="home" className="relative h-[75vh] flex items-center justify-center text-center">
        <Image
          src="/science-hero.jpg"
          alt="Science hero"
          layout="fill"
          objectFit="cover"
          className="z-[-1] brightness-50"
        />
        <div className="bg-black/40 p-8 rounded-2xl max-w-3xl">
          <h2 className="text-5xl md:text-6xl font-extrabold mb-4 text-cyan-200">Explore Science</h2>
          <p className="text-lg italic text-cyan-100">
            Discover experiments, projects, and fun facts — learn by doing.
          </p>
        </div>
      </section>

      {/* About */}
      <section id="about" className="container mx-auto py-16 text-center">
        <h3 className="text-3xl font-bold text-cyan-200 mb-4">About the Hub</h3>
        <p className="text-lg text-cyan-100 max-w-3xl mx-auto mb-8">
          Science Hub is a student-friendly collection of simple experiments, explanations,
          and project ideas. Each activity is designed to build understanding through hands-on
          practice — perfect for school projects or personal exploration.
        </p>

        <div className="flex flex-col md:flex-row items-center gap-8 justify-center">
          <div className="max-w-md bg-white/10 p-6 rounded-2xl">
            <h4 className="text-xl font-semibold text-cyan-200 mb-2">Why hands-on?</h4>
            <p className="text-cyan-100">Doing experiments helps you remember core concepts and develop scientific thinking.</p>
          </div>

          <div className="max-w-md bg-white/10 p-6 rounded-2xl">
            <h4 className="text-xl font-semibold text-cyan-200 mb-2">Who is this for?</h4>
            <p className="text-cyan-100">Students, hobbyists, and anyone curious about how the world works.</p>
          </div>
        </div>
      </section>

      {/* Experiments / Gallery */}
      <section id="experiments" className="container mx-auto py-16">
        <h3 className="text-3xl font-bold text-center text-cyan-200 mb-8">Simple Experiments</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <article className="bg-white/5 rounded-xl overflow-hidden shadow-lg">
            <Image src="/sci1.jpg" alt="Experiment 1" width={800} height={500} className="object-cover w-full h-48" />
            <div className="p-4">
              <h4 className="text-xl font-semibold text-cyan-100">Volcano Model</h4>
              <p className="text-sm text-cyan-200">Make a safe eruption using baking soda & vinegar — learn chemical reactions.</p>
            </div>
          </article>

          <article className="bg-white/5 rounded-xl overflow-hidden shadow-lg">
            <Image src="/sci2.jpg" alt="Experiment 2" width={800} height={500} className="object-cover w-full h-48" />
            <div className="p-4">
              <h4 className="text-xl font-semibold text-cyan-100">Density Layers</h4>
              <p className="text-sm text-cyan-200">Stack liquids of different densities to see layers form — fun and visual.</p>
            </div>
          </article>

          <article className="bg-white/5 rounded-xl overflow-hidden shadow-lg">
            <Image src="/sci3.jpg" alt="Experiment 3" width={800} height={500} className="object-cover w-full h-48" />
            <div className="p-4">
              <h4 className="text-xl font-semibold text-cyan-100">Static Electricity</h4>
              <p className="text-sm text-cyan-200">Use a balloon to bend water or move small objects — explore charges.</p>
            </div>
          </article>

          <article className="bg-white/5 rounded-xl overflow-hidden shadow-lg">
            <Image src="/sci4.jpg" alt="Experiment 4" width={800} height={500} className="object-cover w-full h-48" />
            <div className="p-4">
              <h4 className="text-xl font-semibold text-cyan-100">Plant Growth</h4>
              <p className="text-sm text-cyan-200">Record how light, water, and soil affect seedlings over days.</p>
            </div>
          </article>

          <article className="bg-white/5 rounded-xl overflow-hidden shadow-lg">
            <Image src="/sci5.jpg" alt="Experiment 5" width={800} height={500} className="object-cover w-full h-48" />
            <div className="p-4">
              <h4 className="text-xl font-semibold text-cyan-100">Solar Oven</h4>
              <p className="text-sm text-cyan-200">Use sunlight to heat small snacks — learn about energy transfer.</p>
            </div>
          </article>
        </div>
      </section>

      {/* Gallery (larger showcase) */}
      <section className="container mx-auto py-12 text-center">
        <h4 className="text-2xl font-semibold text-cyan-200 mb-6">Gallery</h4>
        <div className="mx-auto max-w-4xl rounded-2xl overflow-hidden shadow-xl border-2 border-cyan-700">
          <Image src="/sci5.jpg" alt="Gallery highlight" width={1200} height={600} className="object-cover w-full h-72" />
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="container mx-auto py-16 text-center">
        <h3 className="text-3xl font-bold text-cyan-200 mb-4">Contact & Resources</h3>
        <p className="text-cyan-100 max-w-2xl mx-auto mb-6">Want experiment instructions or project help? Send a message below.</p>

        <div className="max-w-lg mx-auto bg-white/5 p-6 rounded-2xl shadow-lg space-y-4">
          <input type="text" placeholder="Your name" className="w-full p-3 rounded-md bg-black/30 text-white" />
          <input type="email" placeholder="Your email" className="w-full p-3 rounded-md bg-black/30 text-white" />
          <textarea placeholder="Your message" className="w-full p-3 rounded-md bg-black/30 text-white"></textarea>
          <button className="w-full py-3 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-600 font-semibold hover:opacity-90 transition">
            Send Message
          </button>
        </div>

        <div className="mt-8 text-cyan-200">
          <p>Resources: PDF guides, experiment templates, and video walkthroughs available on request.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/60 py-6 text-center text-cyan-200">
        <p className="italic">© 2025 Science Hub — Learn. Experiment. Discover.</p>
      </footer>
    </main>
  );
}
