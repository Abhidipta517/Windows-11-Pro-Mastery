import { useState } from 'react';
import {
  Check,
  KeyRound,
  Link2,
  Share2,
  SlidersHorizontal,
  Terminal,
} from 'lucide-react';
import PasswordAnalyzerTool from './PasswordAnalyzerTool';
import Win11ChecklistTool from './Win11ChecklistTool';
import PhishingCheckerTool from './PhishingCheckerTool';
import Win11ScriptGeneratorTool from './Win11ScriptGeneratorTool';

type ToolTabId = 'password' | 'checklist' | 'phishing' | 'script';

const TOOL_TABS: {
  id: ToolTabId;
  label: string;
  shortDesc: string;
  icon: typeof KeyRound;
}[] = [
  {
    id: 'password',
    label: 'Password Analyzer',
    shortDesc: 'Entropy, crack time & generator',
    icon: KeyRound,
  },
  {
    id: 'checklist',
    label: 'Win 11 Checklist',
    shortDesc: 'Speed, privacy & Defender audit',
    icon: SlidersHorizontal,
  },
  {
    id: 'phishing',
    label: 'Phishing Link Checker',
    shortDesc: 'Local URL red-flag inspector',
    icon: Link2,
  },
  {
    id: 'script',
    label: 'Win 11 Script Generator',
    shortDesc: 'Safe PowerShell speed & debloat',
    icon: Terminal,
  },
];

export default function ToolsWorkbench() {
  const [activeTab, setActiveTab] = useState<ToolTabId>('password');
  const [linkCopied, setLinkCopied] = useState(false);

  const handleShareLink = async () => {
    const shareUrl = window.location.href;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2400);
    } catch {
      setLinkCopied(false);
    }
  };

  return (
    <section id="tools" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium text-cyan-400">
            Interactive Free Utilities
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            Cybersecurity &amp; Windows 11 Workbench
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Every calculation runs strictly inside your browser memory—no inputs are logged, stored remotely, or sent over the network.
          </p>
        </div>

        <button
          type="button"
          onClick={handleShareLink}
          className="inline-flex min-h-10 items-center justify-center gap-2 self-start rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-100 hover:border-cyan-500/50 hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 md:self-end"
        >
          {linkCopied ? (
            <>
              <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <span className="text-emerald-400">Link Copied!</span>
            </>
          ) : (
            <>
              <Share2 className="h-4 w-4 text-cyan-400" aria-hidden="true" />
              <span>Share Tool / Copy Link</span>
            </>
          )}
        </button>
      </div>

      {/* Tab Switcher */}
      <div
        role="tablist"
        aria-label="WinShield Free Security Tools"
        className="mt-7 grid grid-cols-1 gap-2 rounded-xl border border-slate-800 bg-slate-900/70 p-2 sm:grid-cols-2 lg:grid-cols-4"
      >
        {TOOL_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`flex min-h-12 items-center gap-3 rounded-lg px-4 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                isActive
                  ? 'bg-slate-950 text-slate-50 ring-1 ring-cyan-500/50'
                  : 'text-slate-300 hover:bg-slate-800/70 hover:text-slate-50'
              }`}
            >
              <Icon
                className={`h-5 w-5 shrink-0 ${
                  isActive ? 'text-cyan-400' : 'text-slate-400'
                }`}
                aria-hidden="true"
              />
              <div className="min-w-0">
                <span className="block text-sm font-semibold whitespace-nowrap truncate">
                  {tab.label}
                </span>
                <span className="block text-xs text-slate-400 whitespace-nowrap truncate">
                  {tab.shortDesc}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Tool Panel */}
      <div
        role="tabpanel"
        className="mt-4 rounded-xl border border-slate-800 bg-slate-900/60 p-5 sm:p-7"
      >
        {activeTab === 'password' && <PasswordAnalyzerTool />}
        {activeTab === 'checklist' && <Win11ChecklistTool />}
        {activeTab === 'phishing' && <PhishingCheckerTool />}
        {activeTab === 'script' && <Win11ScriptGeneratorTool />}
      </div>
    </section>
  );
}
