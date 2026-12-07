import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Eye,
  EyeOff,
  KeyRound,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Wand2,
} from 'lucide-react';
import {
  analyzePassword,
  generateStrongPassword,
  getSafeExternalUrl,
} from '../utils/securityAnalyzers';
import { AFFILIATE_LINKS } from '../../linksConfig';

export default function PasswordAnalyzerTool() {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const inputEl = inputRef.current;
    return () => {
      if (inputEl) {
        inputEl.value = '';
      }
      setPassword('');
      setShowPassword(false);
    };
  }, []);

  // Generator controls
  const [genLength, setGenLength] = useState(18);
  const [useUppercase, setUseUppercase] = useState(true);
  const [useNumbers, setUseNumbers] = useState(true);
  const [useSymbols, setUseSymbols] = useState(true);
  const [copied, setCopied] = useState(false);

  const analysis = useMemo(() => analyzePassword(password), [password]);

  const handleGenerate = () => {
    const generated = generateStrongPassword({
      length: genLength,
      uppercase: useUppercase,
      numbers: useNumbers,
      symbols: useSymbols,
    });
    setPassword(generated);
    setShowPassword(true);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!password) return;
    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const strengthStyles = useMemo(() => {
    if (!password) {
      return {
        barColor: 'bg-slate-700',
        textColor: 'text-slate-400',
        label: 'Waiting for input',
      };
    }
    switch (analysis.strengthLabel) {
      case 'Very Strong':
        return {
          barColor: 'bg-emerald-400',
          textColor: 'text-emerald-400',
          label: 'Very Strong',
        };
      case 'Strong':
        return {
          barColor: 'bg-cyan-400',
          textColor: 'text-cyan-400',
          label: 'Strong',
        };
      case 'Fair':
        return {
          barColor: 'bg-amber-400',
          textColor: 'text-amber-400',
          label: 'Fair — Needs Hardening',
        };
      case 'Weak':
        return {
          barColor: 'bg-orange-500',
          textColor: 'text-orange-400',
          label: 'Weak',
        };
      default:
        return {
          barColor: 'bg-rose-500',
          textColor: 'text-rose-400',
          label: 'Very Weak',
        };
    }
  }, [password, analysis.strengthLabel]);

  return (
    <div className="space-y-8">
      {/* Header & Local Trust Statement */}
      <div className="flex flex-col gap-3 border-b border-slate-800/80 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-display text-xl font-semibold text-slate-50">
            Password Strength &amp; Crack-Time Analyzer
          </h3>
          <p className="mt-1 text-sm text-slate-400">
            Test any password or passphrase for real entropy, common leak patterns, and GPU crack resistance.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 text-xs font-medium text-emerald-400 shrink-0">
          <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Never stored or sent online · 100% Local</span>
        </div>
      </div>

      {/* Password Input + Quick Actions */}
      <div>
        <label
          htmlFor="password-analyzer-input"
          className="block text-sm font-medium text-slate-200"
        >
          Enter a test password or generate one
        </label>

        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <input
              ref={inputRef}
              id="password-analyzer-input"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setCopied(false);
              }}
              placeholder="Type a test password (e.g. Autumn-River-74!)"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
              className="h-12 w-full rounded-lg border border-slate-700 bg-slate-950 pl-4 pr-24 font-mono text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
            />
            <div className="absolute inset-y-0 right-2 flex items-center gap-1">
              {password && (
                <button
                  type="button"
                  onClick={() => {
                    setPassword('');
                    setCopied(false);
                  }}
                  aria-label="Clear password"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md text-slate-400 hover:bg-slate-800 hover:text-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-slate-400 hover:bg-slate-800 hover:text-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleGenerate}
              className="inline-flex h-12 items-center gap-2 rounded-lg bg-cyan-500 px-4 text-sm font-semibold text-slate-950 hover:bg-cyan-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              <Wand2 className="h-4 w-4" aria-hidden="true" />
              <span>Generate Strong</span>
            </button>
            <button
              type="button"
              onClick={handleCopy}
              disabled={!password}
              className="inline-flex h-12 items-center gap-2 rounded-lg border border-slate-700 bg-slate-950 px-4 text-sm font-medium text-slate-200 hover:border-slate-600 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-45 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  <span className="text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Strength Progress Meter */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs">
            <span className={`font-semibold ${strengthStyles.textColor}`}>
              {strengthStyles.label}
            </span>
            <span className="font-mono tabular-nums text-slate-400">
              {analysis.entropyBits} bits entropy · {password.length} chars
            </span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={analysis.score}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Password strength score"
            className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-800"
          >
            <div
              className={`h-full transition-all duration-200 ${strengthStyles.barColor}`}
              style={{ width: `${password ? Math.max(6, analysis.score) : 0}%` }}
            />
          </div>
        </div>
      </div>

      {/* Crack Time & Structural Analysis Grid */}
      <div className="grid grid-cols-1 gap-8 border-t border-slate-800/80 pt-7 lg:grid-cols-12">
        {/* Left: Estimated Crack Times */}
        <div className="lg:col-span-6 space-y-4">
          <h4 className="text-sm font-semibold text-slate-100">
            Estimated Crack Time by Attack Scenario
          </h4>

          <dl className="divide-y divide-slate-800/80 rounded-lg border border-slate-800 bg-slate-950/60">
            <div className="flex items-center justify-between gap-4 px-4 py-3">
              <dt className="text-xs text-slate-400">
                Online throttled attack
                <span className="block text-[11px] text-slate-500">
                  100 guesses / sec (rate-limited login)
                </span>
              </dt>
              <dd className="font-mono text-sm font-medium tabular-nums text-slate-100 text-right">
                {password ? analysis.crackTimes.onlineThrottled : '—'}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 px-4 py-3">
              <dt className="text-xs text-slate-400">
                Offline slow hash (bcrypt / Argon2)
                <span className="block text-[11px] text-slate-500">
                  10,000 guesses / sec
                </span>
              </dt>
              <dd className="font-mono text-sm font-medium tabular-nums text-slate-100 text-right">
                {password ? analysis.crackTimes.offlineSlowHash : '—'}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 px-4 py-3">
              <dt className="text-xs text-slate-400">
                Offline fast GPU rig (leaked MD5/SHA1)
                <span className="block text-[11px] text-slate-500">
                  100 billion guesses / sec
                </span>
              </dt>
              <dd
                className={`font-mono text-sm font-semibold tabular-nums text-right ${
                  !password
                    ? 'text-slate-100'
                    : analysis.entropyBits >= 65
                      ? 'text-emerald-400'
                      : analysis.entropyBits >= 45
                        ? 'text-amber-400'
                        : 'text-rose-400'
                }`}
              >
                {password ? analysis.crackTimes.offlineFastGpu : '—'}
              </dd>
            </div>
          </dl>

          {/* Generator Customizer */}
          <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-200">
                Generator Settings
              </span>
              <span className="font-mono text-xs tabular-nums text-cyan-400">
                Length: {genLength}
              </span>
            </div>
            <input
              type="range"
              min={12}
              max={32}
              value={genLength}
              onChange={(e) => setGenLength(Number(e.target.value))}
              aria-label="Generated password length"
              className="mt-3 w-full accent-cyan-400 cursor-pointer"
            />
            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-300">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={useUppercase}
                  onChange={(e) => setUseUppercase(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-600 bg-slate-900 accent-cyan-400"
                />
                <span>Uppercase (A–Z)</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={useNumbers}
                  onChange={(e) => setUseNumbers(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-600 bg-slate-900 accent-cyan-400"
                />
                <span>Numbers (0–9)</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={useSymbols}
                  onChange={(e) => setUseSymbols(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-600 bg-slate-900 accent-cyan-400"
                />
                <span>Symbols (!@#)</span>
              </label>
              <button
                type="button"
                onClick={handleGenerate}
                className="ml-auto inline-flex items-center gap-1.5 text-xs font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Regenerate</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right: Weakness Breakdown & Checklist */}
        <div className="lg:col-span-6 space-y-4">
          <h4 className="text-sm font-semibold text-slate-100">
            Structural Breakdown &amp; Guidance
          </h4>

          <ul className="space-y-2.5">
            {analysis.checks.map((chk) => (
              <li
                key={chk.id}
                className="flex items-center justify-between rounded-lg border border-slate-800/80 bg-slate-950/50 px-3.5 py-2.5 text-sm"
              >
                <span className="text-slate-200">{chk.label}</span>
                {chk.passed ? (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400">
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Passed</span>
                  </span>
                ) : (
                  <span className="text-xs font-medium text-slate-500">
                    {password ? 'Missing' : 'Pending'}
                  </span>
                )}
              </li>
            ))}
          </ul>

          {analysis.warnings.length > 0 && (
            <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3.5">
              <p className="flex items-center gap-2 text-xs font-semibold text-amber-300">
                <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Detected Weaknesses</span>
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-amber-100/90">
                {analysis.warnings.map((w, idx) => (
                  <li key={idx}>{w}</li>
                ))}
              </ul>
            </div>
          )}

          {analysis.suggestions.length > 0 && (
            <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3.5">
              <p className="text-xs font-semibold text-slate-200">
                Recommended Next Steps
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-slate-300">
                {analysis.suggestions.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ul>
            </div>
          )}

          {password.length > 0 &&
            (analysis.strengthLabel === 'Very Weak' ||
              analysis.strengthLabel === 'Weak' ||
              analysis.strengthLabel === 'Fair') && (
              <div className="flex flex-col gap-3 rounded-xl border border-cyan-500/30 bg-cyan-500/5 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <KeyRound
                    className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-slate-100">
                      Stop memorizing reused passwords
                    </p>
                    <p className="mt-0.5 text-xs text-slate-300">
                      Store unique 20-character passwords for every account automatically using an audited password manager.
                    </p>
                  </div>
                </div>
                {(() => {
                  const safeUrl = getSafeExternalUrl(AFFILIATE_LINKS.passwordManager);
                  const isSafe = safeUrl !== '#';
                  return (
                    <a
                      href={safeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-disabled={!isSafe || undefined}
                      onClick={!isSafe ? (e) => e.preventDefault() : undefined}
                      className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-cyan-500/40 bg-slate-950 px-3.5 py-2 text-xs font-semibold text-cyan-300 hover:bg-cyan-500 hover:text-slate-950 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      <span>Try Free Password Manager</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  );
                })()}
              </div>
            )}
        </div>
      </div>
    </div>
  );
}
