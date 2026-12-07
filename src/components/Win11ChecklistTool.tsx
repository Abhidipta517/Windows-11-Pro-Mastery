import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import {
  CHECKLIST_CATEGORIES,
  WIN11_CHECKLIST,
  type ChecklistCategory,
} from '../data/win11Checklist';

const STORAGE_KEY = 'winshield_win11_checklist_v1';

export default function Win11ChecklistTool() {
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const validIds = new Set(WIN11_CHECKLIST.map((item) => item.id));
          return parsed.filter(
            (item): item is string => typeof item === 'string' && validIds.has(item)
          );
        }
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  const [activeCategory, setActiveCategory] = useState<'All' | ChecklistCategory>('All');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copiedReport, setCopiedReport] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage errors
    }
  }, [checkedIds]);

  const totalPoints = useMemo(
    () => WIN11_CHECKLIST.reduce((acc, item) => acc + item.points, 0),
    []
  );

  const earnedPoints = useMemo(
    () =>
      WIN11_CHECKLIST.filter((item) => checkedIds.includes(item.id)).reduce(
        (acc, item) => acc + item.points,
        0
      ),
    [checkedIds]
  );

  const healthScore = Math.round((earnedPoints / totalPoints) * 100);

  const visibleItems = useMemo(() => {
    if (activeCategory === 'All') return WIN11_CHECKLIST;
    return WIN11_CHECKLIST.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setCopiedReport(false);
  };

  const handleReset = () => {
    setCheckedIds([]);
    setCopiedReport(false);
  };

  const handleCopyReport = async () => {
    const completed = WIN11_CHECKLIST.filter((i) => checkedIds.includes(i.id));
    const remaining = WIN11_CHECKLIST.filter((i) => !checkedIds.includes(i.id));

    const lines = [
      'WINSHIELD TOOLS — WINDOWS 11 SPEED & PRIVACY AUDIT REPORT',
      `Date: ${new Date().toLocaleDateString()}`,
      `PC Health Score: ${healthScore}% (${completed.length}/${WIN11_CHECKLIST.length} checks completed)`,
      '',
      'COMPLETED HARDENING & OPTIMIZATIONS:',
      ...(completed.length > 0
        ? completed.map((i) => `[x] (${i.category}) ${i.title}`)
        : ['(None checked yet)']),
      '',
      'REMAINING RECOMMENDED ACTIONS:',
      ...(remaining.length > 0
        ? remaining.map((i) => `[ ] (${i.category} · ${i.impact}) ${i.title}`)
        : ['All checklist items completed!']),
    ];

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedReport(true);
      setTimeout(() => setCopiedReport(false), 2500);
    } catch {
      setCopiedReport(false);
    }
  };

  const scoreTone =
    healthScore >= 80
      ? { label: 'Hardened & Fast', bar: 'bg-emerald-400', text: 'text-emerald-400' }
      : healthScore >= 45
        ? { label: 'Partially Optimized', bar: 'bg-cyan-400', text: 'text-cyan-400' }
        : { label: 'Baseline Defaults', bar: 'bg-amber-400', text: 'text-amber-400' };

  return (
    <div className="space-y-6">
      {/* Tool Header */}
      <div className="flex flex-col gap-3 border-b border-slate-800/80 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-display text-xl font-semibold text-slate-50">
            Windows 11 Speed &amp; Privacy Interactive Checklist
          </h3>
          <p className="mt-1 text-sm text-slate-400">
            Work through safe, built-in Windows 11 settings to cut boot clutter, limit telemetry, and verify Defender protections.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 text-xs font-medium text-emerald-400 shrink-0">
          <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Saved locally in your browser</span>
        </div>
      </div>

      {/* Live PC Health Score Bar + Export Actions */}
      <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4 sm:p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-baseline gap-3">
              <span className="text-xs font-medium text-slate-400">
                PC Health Score
              </span>
              <span className={`text-xs font-semibold ${scoreTone.text}`}>
                {scoreTone.label}
              </span>
            </div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-mono text-3xl font-bold tabular-nums text-slate-50">
                {healthScore}%
              </span>
              <span className="font-mono text-xs tabular-nums text-slate-400">
                {checkedIds.length} of {WIN11_CHECKLIST.length} tasks done
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyReport}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              {copiedReport ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Report Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy Summary Report</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleReset}
              disabled={checkedIds.length === 0}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-sm font-medium text-slate-300 hover:border-slate-600 hover:text-slate-100 disabled:cursor-not-allowed disabled:opacity-45 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <div
          role="progressbar"
          aria-valuenow={healthScore}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="PC Health Score"
          className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-800"
        >
          <div
            className={`h-full transition-all duration-200 ${scoreTone.bar}`}
            style={{ width: `${healthScore}%` }}
          />
        </div>
      </div>

      {/* Category Filter Segmented Controls */}
      <div
        role="group"
        aria-label="Checklist categories"
        className="flex flex-wrap items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-950/60 p-1.5"
      >
        <button
          type="button"
          onClick={() => setActiveCategory('All')}
          className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
            activeCategory === 'All'
              ? 'bg-cyan-500 text-slate-950 font-semibold'
              : 'text-slate-300 hover:bg-slate-800 hover:text-slate-50'
          }`}
        >
          All ({WIN11_CHECKLIST.length})
        </button>
        {CHECKLIST_CATEGORIES.map((category) => {
          const catItems = WIN11_CHECKLIST.filter((i) => i.category === category);
          const doneCount = catItems.filter((i) => checkedIds.includes(i.id)).length;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                activeCategory === category
                  ? 'bg-cyan-500 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-slate-50'
              }`}
            >
              {category} ({doneCount}/{catItems.length})
            </button>
          );
        })}
      </div>

      {/* Checklist Items */}
      <ul className="divide-y divide-slate-800/80 rounded-xl border border-slate-800 bg-slate-950/50">
        {visibleItems.map((item) => {
          const isChecked = checkedIds.includes(item.id);
          const isExpanded = expandedId === item.id;

          return (
            <li key={item.id} className="p-4 transition-colors hover:bg-slate-900/40">
              <div className="flex items-start gap-3.5">
                <input
                  id={`chk-${item.id}`}
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleItem(item.id)}
                  className="mt-1 h-5 w-5 shrink-0 cursor-pointer rounded border-slate-600 bg-slate-900 accent-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <label
                      htmlFor={`chk-${item.id}`}
                      className={`cursor-pointer text-sm font-medium leading-snug ${
                        isChecked ? 'text-slate-400 line-through' : 'text-slate-100'
                      }`}
                    >
                      {item.title}
                    </label>
                    <div className="flex items-center gap-2 text-xs text-slate-400 shrink-0">
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={
                          item.impact === 'Essential'
                            ? 'text-cyan-400 font-medium'
                            : item.impact === 'High Impact'
                              ? 'text-emerald-400 font-medium'
                              : 'text-slate-400'
                        }
                      >
                        {item.impact}
                      </span>
                    </div>
                  </div>

                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {item.summary}
                  </p>

                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : item.id)}
                    aria-expanded={isExpanded}
                    className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-cyan-400 hover:text-cyan-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"
                  >
                    <span>{isExpanded ? 'Hide Windows 11 steps' : 'Show Windows 11 steps'}</span>
                    {isExpanded ? (
                      <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="mt-2.5 rounded-lg border border-slate-800 bg-slate-900/80 px-3.5 py-2.5 text-xs leading-relaxed text-slate-200">
                      <span className="font-semibold text-cyan-300">Path: </span>
                      {item.steps}
                    </div>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {/* Contextual Pro Guide Callout */}
      <div className="flex flex-col gap-3 rounded-xl border border-cyan-500/30 bg-cyan-500/5 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <BookOpen
            className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400"
            aria-hidden="true"
          />
          <div>
            <p className="text-xs font-semibold text-slate-100">
              Want our complete 42-page Windows 11 hardening walkthrough?
            </p>
            <p className="mt-0.5 text-xs text-slate-300">
              Includes winget de-bloating lists, Defender Attack Surface Reduction rules, and quarterly tune-up templates in the{' '}
              <span className="font-medium text-cyan-300">
                Windows 11 Ultimate Speed &amp; Hardening Guide (₹149)
              </span>
              .
            </p>
          </div>
        </div>
        <a
          href="#guides-store"
          className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-cyan-500/40 bg-slate-950 px-3.5 py-2 text-xs font-semibold text-cyan-300 hover:bg-cyan-500 hover:text-slate-950 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <span>View Guide in Store</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
