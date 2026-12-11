export default function Hero() {
  return (
    <section id="home" className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
      <div className="text-center md:text-left">
        <h1 className="text-4xl font-extrabold leading-tight text-slate-900 lg:text-6xl">
          Build Your Ultimate <span className="text-brand">Development Stack</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-slate-600 md:mx-0">
          Compare frontend, backend, database and DevOps tools, then collect the ones you want for your next project.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
          <a href="#technologies" className="bg-brand rounded-full px-6 py-3 font-semibold text-white">Explore Technologies</a>
          <a href="#about" className="rounded-full border border-slate-300 px-6 py-3 font-semibold text-slate-700 hover:border-pink-500">Learn More</a>
        </div>
      </div>
      <img src="/banner.svg" alt="Layers of a development stack" className="mx-auto w-full max-w-md" />
    </section>
  );
}