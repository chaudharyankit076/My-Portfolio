import { Award, Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Malicious URL Detection Using Machine Learning",
    description: "A machine-learning project that analyzes URL features to identify potentially malicious websites. The system uses a Random Forest model and a Flask-based interface.",
    technologies: ["Python", "Machine Learning", "Random Forest", "Flask"],
    github: "https://github.com/chaudharyankit076/automatic_phishing",
  },
  {
    title: "Indoor Air Quality Monitoring System",
    description: "An IoT-based project focused on monitoring indoor environmental conditions using sensors and an embedded system.",
    technologies: ["IoT", "Embedded Systems", "Sensors", "Monitoring"],
    github: null,
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="border-t border-border bg-card px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex items-center gap-3">
          <span className="text-sm font-semibold text-primary">04.</span>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Projects</h2>
          <div className="h-px max-w-xs flex-1 bg-border" />
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <article key={project.title} className="flex h-full flex-col rounded-lg border border-border bg-background p-6">
              <div className="mb-5 flex items-center justify-between">
                <Award size={25} className="text-primary" />
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`} className="text-muted-foreground hover:text-primary">
                    <Github size={20} />
                  </a>
                )}
              </div>
              <h3 className="mb-3 text-lg font-semibold">{project.title}</h3>
              <p className="mb-6 flex-1 text-sm leading-7 text-muted-foreground">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span key={technology} className="rounded-md bg-secondary px-2.5 py-1.5 text-xs text-secondary-foreground">{technology}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
