import { useState } from 'react';
import { ArrowUpRight, BookOpen, Check, Eye } from 'lucide-react';
import { PRO_GUIDES, type ProGuideProduct } from '../data/catalog';
import { getSafeExternalUrl } from '../utils/securityAnalyzers';
import GuidePreviewModal from './GuidePreviewModal';

export default function GuidesStore() {
  const [selectedGuide, setSelectedGuide] = useState<ProGuideProduct | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="guides-store"
      className="border-t border-slate-800/80 bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-cyan-400">
              Digital PDF Playbooks &amp; Checklists
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              Downloadable Pro Guides
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            One-time purchase with instant PDF download—no recurring subscriptions, built for offline reference and step-by-step execution.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PRO_GUIDES.map((guide) => {
            const imgFailed = Boolean(failedImages[guide.id]);
            return (
              <article
                key={guide.id}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-800 bg-slate-900/60 transition-colors hover:border-slate-700"
              >
                <div>
                  {/* 3:4 Cover Artwork */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-slate-800 bg-slate-950">
                    {!imgFailed ? (
                      <img
                        src={guide.coverImage}
                        alt={`${guide.title} digital guide cover`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [guide.id]: true }))
                        }
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-950 to-cyan-950/30 p-6 text-center">
                        <BookOpen
                          className="h-10 w-10 text-cyan-400"
                          aria-hidden="true"
                        />
                        <span className="mt-2 text-xs font-medium text-slate-300">
                          {guide.formatLabel}
                        </span>
                      </div>
                    )}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-baseline justify-between px-5 pb-4">
                      <span className="text-xs font-medium text-slate-200">
                        {guide.formatLabel}
                      </span>
                      <span className="font-mono text-xl font-bold tabular-nums text-emerald-400">
                        {guide.priceInr}
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6">
                    <h3 className="font-display text-lg font-semibold leading-snug text-slate-50">
                      {guide.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {guide.subtitle}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-slate-800/80 pt-4">
                      {guide.highlights.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-300"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-2.5 border-t border-slate-800/80 px-6 pb-6 pt-4 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => setSelectedGuide(guide)}
                    className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm font-medium text-slate-200 hover:border-slate-600 hover:bg-slate-800 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Preview</span>
                  </button>
                  {(() => {
                    const safePaymentUrl = getSafeExternalUrl(guide.paymentUrl);
                    const isSafe = safePaymentUrl !== '#';
                    return (
                      <a
                        href={safePaymentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-disabled={!isSafe || undefined}
                        onClick={!isSafe ? (e) => e.preventDefault() : undefined}
                        className="inline-flex min-h-11 flex-[1.4] items-center justify-center gap-1.5 rounded-lg bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-400 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                      >
                        <span>Buy Instant Download</span>
                        <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </a>
                    );
                  })()}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <GuidePreviewModal
        guide={selectedGuide}
        onClose={() => setSelectedGuide(null)}
      />
    </section>
  );
}
