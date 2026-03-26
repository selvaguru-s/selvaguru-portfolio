"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { GraduationCap, MapPin, Briefcase, Award } from "lucide-react";
import { personal, education } from "@/lib/data";
import { useScrollReveal } from "@/lib/useScrollReveal";

const stats = [
  { value: "2+", label: "Years Experience" },
  { value: "3", label: "Certifications" },
  { value: "2", label: "AI Projects" },
];

export default function About() {
  const ref = useScrollReveal();

  return (
    <section id="about" className="py-24 bg-muted/30">
      <div ref={ref} className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-start">
        {/* Left */}
        <div className="flex flex-col gap-8 reveal">
          <div>
            <div className="w-12 h-1 rounded-full mb-4" style={{ background: "var(--brand)" }} />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
            <p className="text-muted-foreground leading-relaxed text-base">
              I&apos;m a cybersecurity and AI researcher with an MSc in Computer Forensics &amp;
              Cybersecurity from the University of Greenwich, London. I specialize in penetration
              testing, AI-powered security systems, and building secure data pipelines at the
              intersection of offensive security and applied AI. My work includes automating SOC
              workflows with RAG and building LLM-driven security intelligence platforms.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {stats.map((s) => (
              <Card key={s.label} className="text-center py-5">
                <p
                  className="text-3xl font-bold mb-1"
                  style={{ color: "var(--brand)" }}
                >
                  {s.value}
                </p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Right */}
        <Card className="reveal" style={{ transitionDelay: "120ms" }}>
          <CardContent className="p-6 flex flex-col gap-5">
            <h3 className="font-semibold text-base mb-1">Details</h3>
            <Separator />

            {education.map((edu) => (
              <div key={edu.institution} className="flex gap-3 items-start">
                <GraduationCap
                  className="mt-0.5 shrink-0 h-5 w-5"
                  style={{ color: "var(--brand)" }}
                />
                <div>
                  <p className="text-sm font-medium">{edu.degree}</p>
                  <p className="text-xs text-muted-foreground">
                    {edu.institution} · {edu.location} · {edu.period}
                  </p>
                </div>
              </div>
            ))}

            <Separator />

            <div className="flex gap-3 items-center">
              <MapPin className="shrink-0 h-5 w-5" style={{ color: "var(--brand)" }} />
              <p className="text-sm">{personal.location}</p>
            </div>

            <div className="flex gap-3 items-center">
              <Briefcase className="shrink-0 h-5 w-5" style={{ color: "var(--brand)" }} />
              <p className="text-sm">Cybersecurity &amp; AI Researcher @ QantusLab</p>
            </div>

            <div className="flex gap-3 items-center">
              <Award className="shrink-0 h-5 w-5" style={{ color: "var(--brand)" }} />
              <p className="text-sm">Open to research &amp; consulting roles</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
