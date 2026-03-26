"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Shield, Brain, Lock, Cpu } from "lucide-react";
import { personal } from "@/lib/data";

const terminalLines = [
  { prompt: "$ whoami", output: "selvaguru-sethuraman" },
  { prompt: "$ cat role.txt", output: "Cybersecurity & AI Researcher" },
  { prompt: "$ ls ./skills/", output: "pentesting/  AI/  security-research/  AI-automations/  AI-development/" },
  { prompt: "$ uptime", output: "actively_researching... 🔒" },
];

function scrollTo(href: string) {
  const id = href.replace("#", "");
  const el = document.getElementById(id);
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top, behavior: "smooth" });
  }
}

const floatingIcons = [
  { Icon: Brain,  top: "-1.5rem",  left: "-2rem",   delay: "0s",    label: "AI" },
  { Icon: Shield, top: "-1rem",    right: "-2rem",   delay: "0.9s",  label: "Security" },
  { Icon: Lock,   bottom: "1rem",  right: "-2.5rem", delay: "1.8s",  label: "Encryption" },
  { Icon: Cpu,    bottom: "3rem",  left: "-2.5rem",  delay: "2.7s",  label: "Systems" },
];

export default function Hero() {
  const termRef = useRef<HTMLDivElement>(null);
  const [animDone, setAnimDone] = useState(false);

  useEffect(() => {
    const el = termRef.current;
    if (!el) return;
    el.innerHTML = "";
    let cancelled = false;
    const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

    const run = async () => {
      await wait(800);
      for (const line of terminalLines) {
        if (cancelled) break;
        const promptEl = document.createElement("div");
        promptEl.className = "text-foreground/90";
        el.appendChild(promptEl);
        const pSpan = document.createElement("span");
        promptEl.appendChild(pSpan);
        let i = 0;
        await new Promise<void>((resolve) => {
          const iv = setInterval(() => {
            if (cancelled) { clearInterval(iv); resolve(); return; }
            pSpan.textContent += line.prompt[i++];
            if (i >= line.prompt.length) { clearInterval(iv); resolve(); }
          }, 38);
        });
        await wait(220);
        const outEl = document.createElement("div");
        outEl.className = "mb-2";
        outEl.style.color = "var(--brand)";
        el.appendChild(outEl);
        const oSpan = document.createElement("span");
        outEl.appendChild(oSpan);
        let j = 0;
        await new Promise<void>((resolve) => {
          const iv = setInterval(() => {
            if (cancelled) { clearInterval(iv); resolve(); return; }
            oSpan.textContent += line.output[j++];
            if (j >= line.output.length) { clearInterval(iv); resolve(); }
          }, 22);
        });
        await wait(380);
      }
      if (!cancelled) setAnimDone(true);
    };

    run();
    return () => { cancelled = true; };
  }, []);

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center pt-[72px] relative overflow-hidden"
    >
      {/* Circuit board grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.035] dark:opacity-[0.06]"
        style={{
          backgroundImage: `
            linear-gradient(var(--foreground) 1px, transparent 1px),
            linear-gradient(90deg, var(--foreground) 1px, transparent 1px),
            linear-gradient(var(--foreground) 1px, transparent 1px),
            linear-gradient(90deg, var(--foreground) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px, 80px 80px, 16px 16px, 16px 16px",
        }}
      />
      {/* Scan line */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="scan-line-el absolute left-0 right-0 h-px"
          style={{
            background: "linear-gradient(90deg, transparent 0%, rgba(232,84,26,0.35) 50%, transparent 100%)",
          }}
        />
      </div>
      {/* Radial fade */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 70% at 40% 50%, transparent 40%, var(--background) 100%)",
        }}
      />

      <div className="max-w-6xl mx-auto px-6 w-full grid md:grid-cols-2 gap-10 lg:gap-16 items-center py-16">

        {/* Left — text + terminal */}
        <div className="flex flex-col gap-6 order-2 md:order-1">
          <Badge
            variant="outline"
            className="w-fit text-xs font-medium tracking-wider uppercase"
            style={{ borderColor: "var(--brand)", color: "var(--brand)" }}
          >
            {personal.title}
          </Badge>

          <h1 className="text-5xl md:text-6xl lg:text-[5.5rem] font-bold leading-[1.0] tracking-tight">
            {personal.name.split(" ")[0]}
            <br />
            <span className="text-muted-foreground/50">{personal.name.split(" ")[1]}</span>
          </h1>

          <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-md">
            {personal.tagline}
          </p>

          <div className="flex flex-wrap gap-3">
            <Button
              size="lg"
              onClick={() => scrollTo("#contact")}
              className="font-semibold"
              style={{ background: "var(--brand)", color: "var(--brand-foreground)" }}
            >
              Get In Touch
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollTo("#projects")}
              className="font-semibold"
              style={{ borderColor: "var(--brand)", color: "var(--brand)" }}
            >
              View Projects
            </Button>
          </div>

          {/* Terminal */}
          <Card className="rounded-xl overflow-hidden border border-border bg-card shadow-lg mt-2">
            <div className="flex items-center gap-2 px-4 py-2.5 bg-muted/50 border-b border-border">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
              <span className="ml-3 text-xs text-muted-foreground font-mono">terminal — bash</span>
            </div>
            <div
              ref={termRef}
              className="p-4 font-mono text-xs leading-relaxed min-h-[160px]"
              aria-label="Terminal typewriter animation"
            />
          </Card>

          {animDone && (
            <div className="flex items-center gap-3 pl-1">
              <Lock
                className="h-3.5 w-3.5 security-pulse shrink-0"
                style={{ color: "var(--brand)" }}
              />
              <span
                className="text-xs font-semibold tracking-[0.2em] uppercase"
                style={{ color: "var(--brand)" }}
              >
                actively researching
              </span>
            </div>
          )}
        </div>

        {/* Right — profile image with floating security icons */}
        <div className="order-1 md:order-2 flex justify-center md:justify-end items-end">
          <div className="relative">

            {/* Floating icons */}
            {floatingIcons.map(({ Icon, label, delay, ...pos }) => (
              <div
                key={label}
                className="float-icon absolute pointer-events-none z-10"
                style={{ animationDelay: delay, ...pos } as React.CSSProperties}
              >
                <div
                  className="p-2 rounded-lg"
                  style={{
                    background: "rgba(232,84,26,0.12)",
                    border: "1px solid rgba(232,84,26,0.25)",
                    backdropFilter: "blur(4px)",
                  }}
                >
                  <Icon className="h-4 w-4" style={{ color: "var(--brand)" }} />
                </div>
              </div>
            ))}

            {/* Glow ring */}
            <div
              className="absolute -inset-3 rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(232,84,26,0.12) 0%, rgba(232,84,26,0.04) 60%, transparent 100%)",
              }}
            />

            {/* Profile image */}
            <div
              className="relative w-64 h-64 md:w-80 md:h-80 lg:w-[360px] lg:h-[360px] rounded-full overflow-hidden"
              style={{
                filter:
                  "drop-shadow(0 20px 40px rgba(0,0,0,0.25)) drop-shadow(0 4px 12px rgba(0,0,0,0.15))",
              }}
            >
              <Image
                src="/profile.png"
                alt="Selvaguru Sethuraman"
                fill
                sizes="(max-width: 768px) 256px, (max-width: 1024px) 320px, 360px"
                className="object-cover object-top"
                priority
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
