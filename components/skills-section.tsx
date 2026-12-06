const skillGroups = [
  { title: "Telecommunications", skills: ["Wireless Communication", "GSM Architecture", "RF Fundamentals", "BTS Site Fundamentals", "Antenna & Feeder Basics", "Microwave Communication", "Fiber Communication", "DWDM Fundamentals"] },
  { title: "Networking & Operations", skills: ["TCP/IP", "Computer Networks", "Network Troubleshooting", "Network Monitoring", "IT Security Operations", "System Administration"] },
  { title: "Programming & Tools", skills: ["Python", "C/C++", "MySQL", "Linux", "Windows", "Embedded Systems", "Machine Learning"] },
];

export function SkillsSection() {
  return (
    <section id="skills" className="border-t border-border bg-card px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex items-center gap-3">
          <span className="text-sm font-semibold text-primary">02.</span>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Skills</h2>
          <div className="h-px max-w-xs flex-1 bg-border" />
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title} className="rounded-lg border border-border bg-background p-6">
              <h3 className="mb-5 text-lg font-semibold">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="rounded-md bg-secondary px-3 py-2 text-sm text-secondary-foreground">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
