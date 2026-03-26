"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bot, Brain, ExternalLink } from "lucide-react";
import { projects } from "@/lib/data";
import { useScrollReveal } from "@/lib/useScrollReveal";

const icons = [Bot, Brain];

export default function Projects() {
  const ref = useScrollReveal();

  return (
    <section id="projects" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <div className="w-12 h-1 rounded-full mb-4" style={{ background: "var(--brand)" }} />
          <h2 className="text-3xl md:text-4xl font-bold">Projects</h2>
        </div>

        <div ref={ref} className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => {
            const Icon = icons[i] ?? Terminal;
            return (
              <Card
                key={project.title}
                className="reveal group transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)]/50 hover:shadow-xl"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <CardContent className="p-6 flex flex-col gap-4 h-full">
                  <div className="flex items-start justify-between">
                    <div
                      className="p-2.5 rounded-lg"
                      style={{ background: "rgba(232,84,26,0.12)" }}
                    >
                      <Icon className="h-5 w-5" style={{ color: "var(--brand)" }} />
                    </div>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="View on GitHub"
                      className="inline-flex items-center justify-center h-9 w-9 rounded-md text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100 transition-all hover:bg-accent"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>

                  <div>
                    <h3 className="text-base font-semibold mb-2">{project.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
                    {project.stack.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="text-xs"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
