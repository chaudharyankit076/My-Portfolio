import Image from "next/image";
import { Github, Linkedin, Mail, ArrowDown } from "lucide-react";

export function HeroSection() {
  return (
    <section id="home" className="flex min-h-[calc(100svh-4rem)] items-center px-5 pb-16 pt-28 sm:px-8">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
        <div className="order-2 lg:order-1">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-primary">
            Electronics, Communication & Information Engineer
          </p>
          <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl xl:whitespace-nowrap xl:text-[3.65rem]">
            Er. Ankit Chaudhary
          </h1>
          <p className="mb-8 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
            I work in telecommunications and network operations, with an interest in reliable network infrastructure, wireless communication, and practical technology solutions.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a href="mailto:chaudharyankit076@gmail.com" className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90">
              <Mail size={17} /> Contact me
            </a>
            <a href="#projects" className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 text-sm font-semibold hover:border-primary hover:text-primary">
              View projects <ArrowDown size={16} />
            </a>
          </div>
          <div className="mt-8 flex items-center gap-5">
            <a href="https://github.com/chaudharyankit076" target="_blank" rel="noreferrer" aria-label="GitHub" className="text-muted-foreground hover:text-primary"><Github size={21} /></a>
            <a href="https://linkedin.com/in/chaudharyankit076/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary"><Linkedin size={21} /></a>
          </div>
        </div>

        <div className="order-1 mx-auto w-full max-w-[300px] lg:order-2 lg:max-w-[340px]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-border bg-muted">
            <Image src="/pic4.jpg" alt="Ankit Chaudhary" fill priority sizes="(max-width: 768px) 80vw, 340px" className="object-cover object-center" />
          </div>
        </div>
      </div>
    </section>
  );
}
