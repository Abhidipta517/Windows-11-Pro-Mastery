import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Info,
  Search,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { analyzeUrl, getSafeExternalUrl } from '../utils/securityAnalyzers';
import { AFFILIATE_LINKS } from '../../linksConfig';

const SAMPLE_URLS = [
  {
    label: 'Safe official URL',
    value: 'https://account.microsoft.com/security',
  },
  {
    label: 'Lookalike bank SMS URL',
    value: 'http://hdfcbank-kyc-update.verify-now.top/login?otp=verify',
  },
  {
    label: 'IP & "@" masking URL',
    value: 'http://paypal.com@198.51.100.42/webscr/confirm-identity',
  },
];

export default function PhishingCheckerTool() {
  const [urlInput, setUrlInput] = useState('');

  const result = useMemo(() => analyzeUrl(urlInput), [urlInput]);

  const riskDisplay = useMemo(() => {
    if (!urlInput.trim() || !result.valid) {
      return null;
    }
    if (result.riskRating === 'High Phishing Risk') {
      return {
        border: 'border-rose-500/40 bg-rose-500/10',
        text: 'text-rose-300',
        icon: ShieldAlert,
      };
    }
    if (result.riskRating === 'Caution Recommended') {
      return {
        border: 'border-amber-500/40 bg-amber-500/10',
        text: 'text-amber-300',
        icon: AlertTriangle,
      };
    }
    return {
      border: 'border-emerald-500/40 bg-emerald-500/10',
      text: 'text-emerald-300',
      icon: CheckCircle2,
    };
  }, [urlInput, result]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 border-b border-slate-800/80 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-display text-xl font-semibold text-slate-50">
            Suspicious Link &amp; Phishing Red-Flag Checker
          </h3>
          <p className="mt-1 text-sm text-slate-400">
            Paste any link from an SMS, email, or WhatsApp message to inspect its real root domain and structural phishing tricks locally.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 text-xs font-medium text-emerald-400 shrink-0">
          <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Never fetches or opens the URL</span>
        </div>
      </div>

      {/* URL Input */}
      <div>
        <label
          htmlFor="phishing-url-input"
          className="block text-sm font-medium text-slate-200"
        >
          Paste URL to inspect
        </label>
        <div className="mt-2 flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
              aria-hidden="true"
            />
            <input
              id="phishing-url-input"
              type="text"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="Paste suspicious URL here (e.g. http://secure.bank-verify.xyz/login)"
              autoComplete="off"
              spellCheck={false}
              className="h-12 w-full rounded-lg border border-slate-700 bg-slate-950 pl-10 pr-12 font-mono text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
            />
            {urlInput && (
              <button
                type="button"
                onClick={() => setUrlInput('')}
                aria-label="Clear URL input"
                className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 hover:bg-slate-800 hover:text-slate-100 transition-colors"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Sample Test Presets */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-400">Try a sample:</span>
          {SAMPLE_URLS.map((sample) => (
            <button
              key={sample.label}
              type="button"
              onClick={() => setUrlInput(sample.value)}
              className="rounded-md border border-slate-800 bg-slate-950 px-2.5 py-1 text-xs font-medium text-slate-300 hover:border-slate-700 hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              {sample.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results / Empty / Error States */}
      {!urlInput.trim() ? (
        <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-6 text-center">
          <p className="text-sm font-medium text-slate-200">
            Ready to inspect a link without opening it
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Checks for lookalike domains, IP-address URLs, hidden &quot;@&quot; redirects, Punycode characters, unencrypted HTTP, URL shorteners, and urgency keywords.
          </p>
        </div>
      ) : !result.valid ? (
        <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-4 text-sm text-amber-200">
          {result.errorMessage}
        </div>
      ) : (
        <div className="space-y-6 border-t border-slate-800/80 pt-6">
          {/* Risk Rating Summary */}
          {riskDisplay && (
            <div className={`rounded-xl border p-4 sm:p-5 ${riskDisplay.border}`}>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <riskDisplay.icon
                    className={`mt-0.5 h-5 w-5 shrink-0 ${riskDisplay.text}`}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-slate-400">
                      Safety Risk Rating
                    </p>
                    <h4 className={`text-lg font-bold ${riskDisplay.text}`}>
                      {result.riskRating}
                    </h4>
                  </div>
                </div>
                <div className="font-mono text-xs tabular-nums text-slate-300">
                  Risk Index: {result.riskScore}/100 · {result.flags.length}{' '}
                  {result.flags.length === 1 ? 'finding' : 'findings'}
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-200">
                {result.recommendation}
              </p>
            </div>
          )}

          {/* Parsed URL Anatomy + Red Flags */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* URL Anatomy */}
            <div className="lg:col-span-5 space-y-3">
              <h4 className="text-sm font-semibold text-slate-100">
                Parsed Link Anatomy
              </h4>
              <dl className="divide-y divide-slate-800/80 rounded-lg border border-slate-800 bg-slate-950/60 text-xs">
                <div className="flex items-center justify-between gap-3 px-3.5 py-2.5">
                  <dt className="text-slate-400">Real Root Owner</dt>
                  <dd className="font-mono font-semibold text-cyan-300 break-all text-right">
                    {result.anatomy.rootDomain}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 px-3.5 py-2.5">
                  <dt className="text-slate-400">Full Hostname</dt>
                  <dd className="font-mono text-slate-200 break-all text-right">
                    {result.anatomy.hostname}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 px-3.5 py-2.5">
                  <dt className="text-slate-400">Protocol</dt>
                  <dd
                    className={`font-mono font-medium ${
                      result.anatomy.protocol === 'HTTPS'
                        ? 'text-emerald-400'
                        : 'text-rose-400'
                    }`}
                  >
                    {result.anatomy.protocol}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 px-3.5 py-2.5">
                  <dt className="text-slate-400">Subdomain Depth</dt>
                  <dd className="font-mono tabular-nums text-slate-200">
                    {result.anatomy.subdomainCount}
                  </dd>
                </div>
                <div className="flex flex-col gap-1 px-3.5 py-2.5">
                  <dt className="text-slate-400">Path &amp; Query</dt>
                  <dd className="font-mono text-slate-300 break-all">
                    {result.anatomy.pathAndQuery}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Findings List */}
            <div className="lg:col-span-7 space-y-3">
              <h4 className="text-sm font-semibold text-slate-100">
                Inspection Findings
              </h4>
              {result.flags.length === 0 ? (
                <div className="flex items-start gap-3 rounded-lg border border-slate-800 bg-slate-950/60 p-4 text-sm text-slate-300">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>
                    Zero structural red flags triggered. Confirm the root domain{' '}
                    <span className="font-mono text-cyan-300">
                      {result.anatomy.rootDomain}
                    </span>{' '}
                    matches the organization you expect.
                  </span>
                </div>
              ) : (
                <ul className="space-y-2.5">
                  {result.flags.map((flag) => {
                    const FlagIcon =
                      flag.severity === 'high'
                        ? ShieldAlert
                        : flag.severity === 'medium'
                          ? AlertTriangle
                          : Info;
                    const flagColor =
                      flag.severity === 'high'
                        ? 'text-rose-400'
                        : flag.severity === 'medium'
                          ? 'text-amber-400'
                          : 'text-cyan-400';
                    const severityLabel =
                      flag.severity === 'high'
                        ? 'High Risk'
                        : flag.severity === 'medium'
                          ? 'Warning'
                          : 'Note';

                    return (
                      <li
                        key={flag.id}
                        className="rounded-lg border border-slate-800 bg-slate-950/60 p-3.5"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <p className="flex items-center gap-2 text-sm font-medium text-slate-100">
                            <FlagIcon
                              className={`h-4 w-4 shrink-0 ${flagColor}`}
                              aria-hidden="true"
                            />
                            <span>{flag.title}</span>
                          </p>
                          <span className={`text-xs font-medium shrink-0 ${flagColor}`}>
                            {severityLabel}
                          </span>
                        </div>
                        <p className="mt-1.5 pl-6 text-xs leading-relaxed text-slate-400">
                          {flag.detail}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>

          {(result.riskRating === 'Caution Recommended' ||
            result.riskRating === 'High Phishing Risk') && (
            <div className="flex flex-col gap-3 rounded-xl border border-cyan-500/30 bg-cyan-500/5 p-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-3">
                <Shield
                  className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-slate-100">
                    Add an extra safety net against malicious links &amp; phishing traps
                  </p>
                  <p className="mt-0.5 text-xs text-slate-300">
                    Use a VPN with built-in DNS malware filtering on public Wi-Fi, or sharpen your threat-spotting skills with beginner hands-on labs.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {(() => {
                  const safeVpnUrl = getSafeExternalUrl(AFFILIATE_LINKS.vpnService);
                  const isSafeVpn = safeVpnUrl !== '#';
                  const safeCourseUrl = getSafeExternalUrl(AFFILIATE_LINKS.cyberCourse);
                  const isSafeCourse = safeCourseUrl !== '#';
                  return (
                    <>
                      <a
                        href={safeVpnUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-disabled={!isSafeVpn || undefined}
                        onClick={!isSafeVpn ? (e) => e.preventDefault() : undefined}
                        className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-cyan-500/40 bg-slate-950 px-3.5 py-2 text-xs font-semibold text-cyan-300 hover:bg-cyan-500 hover:text-slate-950 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                      >
                        <span>Protect with VPN</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      <a
                        href={safeCourseUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-disabled={!isSafeCourse || undefined}
                        onClick={!isSafeCourse ? (e) => e.preventDefault() : undefined}
                        className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-slate-600 hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                      >
                        <span>Learn Phishing Defense</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </>
                  );
                })()}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
