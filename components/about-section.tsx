import { GraduationCap, MapPin, BriefcaseBusiness } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="border-t border-border px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading number="01" title="About me" />
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:gap-16">
          <div className="space-y-5 text-base leading-8 text-muted-foreground">
            <p>
              I am an Electronics, Communication and Information Engineering graduate from Tribhuvan University, IOE Purwanchal Campus, Dharan.
            </p>
            <p>
              My interests and technical background include telecommunications, computer networking, wireless communication, embedded systems, and programming. I enjoy understanding how systems work and solving practical technical problems.
            </p>
            <p>
              I currently work in network operations, monitoring network elements, investigating alarms, coordinating with field teams, and supporting service availability.
            </p>
          </div>
          <div className="space-y-5 rounded-lg border border-border bg-card p-6">
            <InfoItem icon={<GraduationCap size={20} />} label="Education" value="B.E. Electronics, Communication & Information Engineering" detail="IOE Purwanchal Campus, Tribhuvan University" />
            <InfoItem icon={<BriefcaseBusiness size={20} />} label="Current role" value="NOC Engineer" detail="Ncell" />
            <InfoItem icon={<MapPin size={20} />} label="Based in" value="Nepal" />
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ number, title }: { number: string; title: string }) {
  return (
    <div className="mb-10 flex items-center gap-3">
      <span className="text-sm font-semibold text-primary">{number}.</span>
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
      <div className="h-px max-w-xs flex-1 bg-border" />
    </div>
  );
}

function InfoItem({ icon, label, value, detail }: { icon: React.ReactNode; label: string; value: string; detail?: string }) {
  return (
    <div className="flex gap-4">
      <div className="mt-1 text-primary">{icon}</div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
        <p className="mt-1 text-sm font-semibold">{value}</p>
        {detail && <p className="mt-1 text-sm text-muted-foreground">{detail}</p>}
      </div>
    </div>
  );
}
