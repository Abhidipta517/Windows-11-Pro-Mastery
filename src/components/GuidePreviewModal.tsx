import { useEffect } from 'react';
import { ArrowUpRight, BookOpen, Check, X } from 'lucide-react';
import type { ProGuideProduct } from '../data/catalog';
import { getSafeExternalUrl } from '../utils/securityAnalyzers';

interface GuidePreviewModalProps {
  guide: ProGuideProduct | null;
  onClose: () => void;
}

export default function GuidePreviewModal({
  guide,
  onClose,
}: GuidePreviewModalProps) {
  useEffect(() => {
    if (!guide) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [guide, onClose]);

  if (!guide) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-preview-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-700 bg-slate-900 p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <p className="text-xs font-medium text-cyan-400">
              {guide.formatLabel} · {guide.priceInr}
            </p>
            <h3
              id="guide-preview-title"
              className="mt-1 font-display text-xl font-bold text-slate-50"
            >
              {guide.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close guide preview"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-6">
          <div>
            <h4 className="text-xs font-semibold tracking-wide text-slate-400">
              Table of Contents
            </h4>
            <ul className="mt-2.5 space-y-2 rounded-lg border border-slate-800 bg-slate-950/60 p-4">
              {guide.toc.map((chapter) => (
                <li
                  key={chapter}
                  className="flex items-start gap-2.5 text-sm text-slate-200"
                >
                  <BookOpen
                    className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400"
                    aria-hidden="true"
                  />
                  <span>{chapter}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-wide text-slate-400">
              {guide.sampleExcerptTitle}
            </h4>
            <div className="mt-2.5 space-y-2.5 rounded-lg border border-slate-800 bg-slate-950/60 p-4 text-sm leading-relaxed text-slate-300">
              {guide.sampleExcerpt.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-wide text-slate-400">
              Included in Instant Download
            </h4>
            <ul className="mt-2 space-y-1.5">
              {guide.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs text-slate-300"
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

        <div className="mt-6 flex flex-col-reverse gap-3 border-t border-slate-800 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800 transition-colors"
          >
            Close Preview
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
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-cyan-500 px-6 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-400 transition-colors whitespace-nowrap"
              >
                <span>Buy Instant Download ({guide.priceInr})</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            );
          })()}
        </div>
      </div>
    </div>
  );
}
