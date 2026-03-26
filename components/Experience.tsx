"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck } from "lucide-react";
import { experience } from "@/lib/data";
import { useScrollReveal } from "@/lib/useScrollReveal";

export default function Experience() {
  const ref = useScrollReveal();

  return (
    <section id="experience" className="py-24 bg-muted/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <div className="w-12 h-1 rounded-full mb-4" style={{ background: "var(--brand)" }} />
          <h2 className="text-3xl md:text-4xl font-bold">Experience</h2>
        </div>

        <div ref={ref} className="relative flex flex-col gap-8 pl-8 md:pl-12">
          {/* Vertical line */}
          <div
            className="absolute left-3 md:left-4 top-2 bottom-2 w-[2px] rounded-full"
            style={{
              background: "linear-gradient(to bottom, var(--brand), transparent)",
            }}
          />

          {experience.map((job, i) => (
            <div key={job.company} className="reveal relative">
              {/* Shield icon on timeline */}
              <div
                className="absolute -left-[22px] md:-left-[30px] top-3.5"
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <ShieldCheck
                  className="h-4 w-4 security-pulse"
                  style={{ color: "var(--brand)", filter: "drop-shadow(0 0 4px rgba(232,84,26,0.4))" }}
                />
              </div>

              <Card className="transition-all duration-300 hover:border-[var(--brand)]/50 hover:shadow-lg">
                <CardContent className="p-6">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-base font-semibold">{job.role}</h3>
                      <p className="text-sm font-medium" style={{ color: "var(--brand)" }}>
                        {job.company}
                      </p>
                      <p className="text-xs text-muted-foreground">{job.location}</p>
                    </div>
                    <Badge variant="secondary" className="text-xs shrink-0">
                      {job.period}
                    </Badge>
                  </div>

                  <ul className="flex flex-col gap-2.5">
                    {job.bullets.map((bullet, j) => (
                      <li key={j} className="flex gap-2.5 text-sm text-muted-foreground leading-relaxed">
                        <span
                          className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ background: "var(--brand)" }}
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
