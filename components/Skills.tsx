"use client";

import { Badge } from "@/components/ui/badge";
import { Shield, Eye, Terminal, Layers, Brain, Lock } from "lucide-react";
import { skills } from "@/lib/data";
import { useScrollReveal } from "@/lib/useScrollReveal";
import type { ElementType } from "react";

const categoryIcons: Record<string, ElementType> = {
  "Pentesting Tools":      Shield,
  "SIEM & Monitoring":     Eye,
  "Languages & Scripts":   Terminal,
  "Frameworks":            Layers,
  "AI Tools":              Brain,
  "Standards":             Lock,
};

export default function Skills() {
  const ref = useScrollReveal();

  return (
    <section id="skills" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <div className="w-12 h-1 rounded-full mb-4" style={{ background: "var(--brand)" }} />
          <h2 className="text-3xl md:text-4xl font-bold">Technical Skills</h2>
        </div>

        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((group) => {
            const Icon = categoryIcons[group.category] ?? Shield;
            return (
              <div key={group.category} className="reveal flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <Icon className="h-4 w-4 shrink-0" style={{ color: "var(--brand)" }} />
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                    {group.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="text-xs font-medium cursor-default hover:border-[var(--brand)] hover:text-foreground transition-colors"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
