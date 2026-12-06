import { BriefcaseBusiness } from "lucide-react";

export function ExperienceSection() {
  return (
    <section id="experience" className="border-t border-border px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex items-center gap-3">
          <span className="text-sm font-semibold text-primary">03.</span>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Experience</h2>
          <div className="h-px max-w-xs flex-1 bg-border" />
        </div>
        <article className="grid gap-5 md:grid-cols-[220px_1fr] md:gap-12">
          <div className="flex items-start gap-3 text-primary">
            <BriefcaseBusiness size={21} className="mt-1 shrink-0" />
            <div>
              <p className="font-semibold text-foreground">Ncell</p>
              <p className="mt-1 text-sm text-muted-foreground">NOC Engineer</p>
            </div>
          </div>
          <div>
            <p className="mb-4 leading-7 text-muted-foreground">
              Supporting network operations through continuous monitoring, alarm verification, incident coordination, and reporting.
            </p>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground marker:text-primary">
              <li>Monitor network elements through EMS and verify alarms including mains failure, rectifier failure, low battery, low fuel, temperature, and dry contact alarms.</li>
              <li>Coordinate with site engineers to verify site conditions, troubleshoot faults, and follow up on restoration.</li>
              <li>Prioritize incidents by severity and escalate service-impacting issues to the appropriate teams.</li>
              <li>Monitor ZTE and Huawei site and sector availability, and prepare DWDM status reports at regular intervals.</li>
              <li>Track FMS activities and battery discharge alarms at DWDM hub sites.</li>
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}
