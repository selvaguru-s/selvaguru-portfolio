"use client";

import { Card, CardContent } from "@/components/ui/card";
import { ShieldCheck } from "lucide-react";
import { certifications } from "@/lib/data";
import { useScrollReveal } from "@/lib/useScrollReveal";

export default function Certifications() {
  const ref = useScrollReveal();

  return (
    <section id="certifications" className="py-24 bg-muted/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <div className="w-12 h-1 rounded-full mb-4" style={{ background: "var(--brand)" }} />
          <h2 className="text-3xl md:text-4xl font-bold">Certifications</h2>
        </div>

        <div ref={ref} className="grid sm:grid-cols-3 gap-6">
          {certifications.map((cert, i) => (
            <Card
              key={cert.name}
              className="reveal transition-all duration-300 hover:border-[var(--brand)]/50 hover:-translate-y-1"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <CardContent className="p-6 flex flex-col gap-3">
                <ShieldCheck
                  className="h-8 w-8 security-pulse"
                  style={{ color: "var(--brand)" }}
                />
                <div>
                  <p className="font-semibold text-sm">{cert.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{cert.issuer}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
