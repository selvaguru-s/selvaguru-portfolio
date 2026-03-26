"use client";

import React from "react";
import { Mail, Phone } from "lucide-react";
import { personal } from "@/lib/data";
import { useScrollReveal } from "@/lib/useScrollReveal";

function LinkedinIcon({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function Contact() {
  const ref = useScrollReveal();

  return (
    <section id="contact" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <div className="w-12 h-1 rounded-full mb-4" style={{ background: "var(--brand)" }} />
          <h2 className="text-3xl md:text-4xl font-bold">Get In Touch</h2>
        </div>

        <div ref={ref} className="max-w-lg reveal flex flex-col gap-6">
          <p className="text-muted-foreground leading-relaxed">
            Open to research collaborations, security consulting, penetration testing engagements,
            and full-time roles. Feel free to reach out through any of the channels below.
          </p>

          <div className="flex flex-col gap-4">
            <a
              href={`mailto:${personal.email}`}
              className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <div className="p-2 rounded-lg" style={{ background: "rgba(232,84,26,0.1)" }}>
                <Mail className="h-4 w-4" style={{ color: "var(--brand)" }} />
              </div>
              {personal.email}
            </a>

            <a
              href={`tel:${personal.phone}`}
              className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <div className="p-2 rounded-lg" style={{ background: "rgba(232,84,26,0.1)" }}>
                <Phone className="h-4 w-4" style={{ color: "var(--brand)" }} />
              </div>
              {personal.phone}
            </a>

            <a
              href={personal.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <div className="p-2 rounded-lg" style={{ background: "rgba(232,84,26,0.1)" }}>
                <LinkedinIcon className="h-4 w-4" style={{ color: "var(--brand)" }} />
              </div>
              {personal.linkedin}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
