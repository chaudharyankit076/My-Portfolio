import { Mail, Github, Linkedin, Phone, MapPin } from "lucide-react";

const contactItems = [
  { icon: Mail, label: "Email", value: "chaudharyankit076@gmail.com", href: "mailto:chaudharyankit076@gmail.com" },
  { icon: Phone, label: "Phone", value: "+977-9824849899", href: "tel:+9779824849899" },
  { icon: MapPin, label: "Location", value: "Nepal", href: null },
];

export function ContactSection() {
  return (
    <section id="contact" className="border-t border-border px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex items-center gap-3">
          <span className="text-sm font-semibold text-primary">05.</span>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Contact</h2>
          <div className="h-px max-w-xs flex-1 bg-border" />
        </div>
        <p className="mb-8 max-w-2xl leading-7 text-muted-foreground">
          If you would like to discuss telecommunications, network engineering, or a professional opportunity, feel free to get in touch.
        </p>
        <div className="grid gap-4 sm:grid-cols-3">
          {contactItems.map(({ icon: Icon, label, value, href }) => (
            <div key={label} className="rounded-lg border border-border bg-card p-5">
              <Icon size={21} className="mb-4 text-primary" />
              <p className="mb-1 text-sm text-muted-foreground">{label}</p>
              {href ? <a href={href} className="break-all text-sm font-semibold hover:text-primary">{value}</a> : <p className="text-sm font-semibold">{value}</p>}
            </div>
          ))}
        </div>
        <div className="mt-7 flex items-center gap-5">
          <a href="https://github.com/chaudharyankit076" target="_blank" rel="noreferrer" aria-label="GitHub" className="text-muted-foreground hover:text-primary"><Github size={21} /></a>
          <a href="https://linkedin.com/in/chaudharyankit076/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary"><Linkedin size={21} /></a>
          <a href="mailto:chaudharyankit076@gmail.com" aria-label="Email" className="text-muted-foreground hover:text-primary"><Mail size={21} /></a>
        </div>
      </div>
    </section>
  );
}
