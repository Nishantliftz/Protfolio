import { useState } from 'react';
import Particles from './Particles';

export default function Hero() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  return (
    <div
      className="relative isolate overflow-hidden pt-28 sm:pt-32 lg:pt-40"
      onMouseMove={e => {
        const x = (e.clientX / window.innerWidth - 0.5) * 8;
        const y = (e.clientY / window.innerHeight - 0.5) * 8;
        setTilt({ x, y });
      }}
    >
      <div className="hero-aurora" />
      <div className="absolute inset-0 opacity-40 bg-grid bg-[size:160px_160px]" aria-hidden="true" />
      <Particles density={42} />

      <div className="section relative z-10 flex flex-col gap-12 lg:flex-row lg:items-center">
        <div className="flex-1 space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-neon-cyan">
            Building the future
          </span>
          <h1 className="font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
            Hi, I’m <span className="gradient-text">Nova</span>. I craft delightful, performant experiences for the web.
          </h1>
          <p className="max-w-2xl text-lg text-muted">
            Frontend engineer focused on immersive interfaces, accessibility, and motion that feels effortless. I love pairing design systems with sharp engineering practices.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a className="btn" href="#projects">
              View projects
            </a>
            <a className="btn" href="#contact">
              Get in touch
            </a>
          </div>
          <div className="grid grid-cols-3 gap-4 pt-6 sm:w-[480px]">
            {[
              { label: 'Projects', value: '24+' },
              { label: 'Experience', value: '6y' },
              { label: 'Uptime', value: '99.9%' },
            ].map(item => (
              <div key={item.label} className="glass p-4 text-center">
                <div className="text-2xl font-semibold">{item.value}</div>
                <p className="text-sm text-muted">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="glass relative flex-1 overflow-hidden border border-white/10 p-6 sm:p-8">
          <div
            className="relative h-full rounded-3xl bg-gradient-to-br from-white/10 via-white/5 to-transparent p-6 shadow-2xl"
            style={{ transform: `rotateX(${tilt.y}deg) rotateY(${tilt.x}deg) translateZ(0)` }}
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(57,224,255,0.18),transparent_32%),radial-gradient(circle_at_80%_0%,rgba(255,103,231,0.16),transparent_28%)]" />
            <div className="relative space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted">Currently crafting</p>
                  <p className="text-lg font-semibold">Neon design system</p>
                </div>
                <span className="animate-pulse-glow h-3 w-3 rounded-full bg-neon-cyan shadow-glow" aria-hidden="true" />
              </div>
              <div className="grid gap-3">
                {['Motion', 'Accessibility', 'Performance'].map(label => (
                  <div key={label} className="card-hover glass relative overflow-hidden p-4">
                    <div className="absolute inset-0 opacity-40 bg-[linear-gradient(120deg,rgba(57,224,255,0.18),rgba(255,103,231,0.16))]" aria-hidden="true" />
                    <div className="relative flex items-center justify-between">
                      <p className="font-medium">{label}</p>
                      <span className="text-sm text-muted">Live</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

