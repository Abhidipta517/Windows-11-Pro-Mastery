import { ArrowUpRight, Check } from 'lucide-react';
import { RECOMMENDED_PRODUCTS } from '../data/catalog';
import { getSafeExternalUrl } from '../utils/securityAnalyzers';

export default function RecommendedStack() {
  return (
    <section
      id="recommended-stack"
      className="border-t border-slate-800/80 bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-cyan-400">
              Vetted Software &amp; Hardware
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              Recommended Software &amp; Gear
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            Practical, independently audited tools and physical hardware that complement the free browser checks above.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {RECOMMENDED_PRODUCTS.map((product) => (
            <article
              key={product.id}
              className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/60 p-6 transition-colors hover:border-slate-700"
            >
              <div>
                {/* Clean Unboxed Metadata Kicker (Zero-Pill Rule) */}
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-semibold text-emerald-400">
                    {product.badge}
                  </span>
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                  <span className="text-slate-400">{product.category}</span>
                </div>

                <h3 className="mt-2 font-display text-lg font-semibold text-slate-50">
                  {product.name}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {product.tagline}
                </p>

                <ul className="mt-4 space-y-2 border-t border-slate-800/80 pt-4">
                  {product.pros.map((pro, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-300"
                    >
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400"
                        aria-hidden="true"
                      />
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-slate-800/80 pt-4">
                <p className="font-mono text-xs text-slate-400">
                  {product.priceNote}
                </p>
                {(() => {
                  const safeUrl = getSafeExternalUrl(product.url);
                  const isSafe = safeUrl !== '#';
                  return (
                    <a
                      href={safeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-disabled={!isSafe || undefined}
                      onClick={!isSafe ? (e) => e.preventDefault() : undefined}
                      className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-300 hover:bg-cyan-500 hover:text-slate-950 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      <span>{product.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  );
                })()}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
