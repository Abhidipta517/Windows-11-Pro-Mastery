import { useState } from 'react';
import { ArrowDown, LockKeyhole, ShieldCheck } from 'lucide-react';

export default function Hero() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="top" className="border-b border-slate-800/80 bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Core Proposition */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-medium tracking-wide text-cyan-400">
              Windows 11 &amp; Everyday Cybersecurity Utility Hub
            </p>

            <h1
              className="mt-3 max-w-2xl font-display font-bold tracking-tight text-slate-50"
              style={{
                fontSize: 'clamp(2rem, 3.6vw, 3.25rem)',
                lineHeight: 1.12,
                textWrap: 'balance',
              }}
            >
              Harden Windows 11 and verify online threats right in your browser.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Free, zero-install utilities to audit password strength, trim Windows 11 startup bloat and telemetry, and inspect suspicious links before you click.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#tools"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-cyan-500 px-6 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <span>Open Utility Workbench</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#guides-store"
                className="inline-flex min-h-11 items-center rounded-lg border border-slate-700 bg-slate-900 px-5 py-2.5 text-sm font-medium text-slate-100 hover:border-slate-600 hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                Browse Pro Guides
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-800/80 pt-5 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5 text-emerald-400">
                <LockKeyhole className="h-3.5 w-3.5" aria-hidden="true" />
                <span>100% Client-Side Execution</span>
              </span>
              <span aria-hidden="true">·</span>
              <span>No Accounts or Sign-Up</span>
              <span aria-hidden="true">·</span>
              <span>Zero Data Sent to Servers</span>
            </div>
          </div>

          {/* Right Column: Visual Hardware Anchor */}
          <div className="lg:col-span-5 flex items-stretch">
            <div className="relative w-full overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
              {!imgFailed ? (
                <img
                  src="/src/assets/images/hero_security_console_1795771296791.jpg"
                  alt="Hardware security key, encrypted backup SSD, and workstation shield emblem"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-64 w-full object-cover sm:h-80 lg:h-full"
                />
              ) : (
                <div className="flex h-64 w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-950 to-cyan-950/30 p-8 text-center sm:h-80 lg:h-full">
                  <ShieldCheck className="h-12 w-12 text-cyan-400" aria-hidden="true" />
                  <p className="mt-3 text-sm font-medium text-slate-200">
                    WinShield Client-Side Security Suite
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <p className="text-xs font-medium text-slate-200">
                  Built for Windows 11, hardware 2FA, and offline-first hygiene
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
