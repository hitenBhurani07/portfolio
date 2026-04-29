import Link from "next/link";

const projects = [
  {
    title: "Kinetic Commerce",
    type: "Retail Experience",
    year: "2026",
    description:
      "A tactile storefront with animated product rituals, sharp merchandising flows, and a checkout that stays out of the way.",
    accent: "from-[#84ffd4]/18 to-transparent"
  },
  {
    title: "Signal Atlas",
    type: "Data Product",
    year: "2025",
    description:
      "A dense operational dashboard shaped around speed: live filters, readable motion, and decisions visible at a glance.",
    accent: "from-[#ffd166]/18 to-transparent"
  },
  {
    title: "Studio Index",
    type: "Editorial System",
    year: "2025",
    description:
      "A modular publishing surface for a design studio, blending crisp art direction with a resilient content model.",
    accent: "from-[#f76f8e]/16 to-transparent"
  },
  {
    title: "Noon Archive",
    type: "Immersive Web",
    year: "2024",
    description:
      "A scroll-native story engine where canvas, typography, and subtle audio cues carry long-form narrative work.",
    accent: "from-[#9dd9ff]/16 to-transparent"
  }
];

export function Projects() {
  return (
    <section className="relative bg-ink px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-6 border-t border-line pt-8 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.28em] text-white/44">
              Work
            </p>
            <h2 className="max-w-3xl text-balance text-4xl font-semibold leading-[0.96] tracking-normal text-porcelain sm:text-5xl md:text-6xl">
              Selected systems, interfaces, and cinematic web pieces.
            </h2>
          </div>
          <Link
            href="mailto:hello@example.com"
            className="inline-flex h-11 items-center justify-center self-start rounded-full border border-white/16 px-5 text-sm font-medium text-white/82 transition hover:border-[#84ffd4]/42 hover:bg-[#84ffd4]/10 hover:text-white"
          >
            Start a Project
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group relative min-h-[340px] overflow-hidden rounded-lg border border-white/12 bg-white/[0.045] p-6 shadow-glow backdrop-blur-xl transition duration-500 hover:-translate-y-1 hover:border-white/24 hover:bg-white/[0.065] sm:p-7"
            >
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.accent} opacity-0 transition duration-500 group-hover:opacity-100`}
              />
              <div className="relative z-10 flex h-full flex-col justify-between gap-12">
                <div className="flex items-start justify-between gap-6 text-xs uppercase tracking-[0.2em] text-white/42">
                  <span>{project.type}</span>
                  <span>{project.year}</span>
                </div>

                <div>
                  <h3 className="mb-5 text-3xl font-semibold leading-none tracking-normal text-white sm:text-4xl">
                    {project.title}
                  </h3>
                  <p className="max-w-xl text-base leading-7 text-white/58">
                    {project.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
