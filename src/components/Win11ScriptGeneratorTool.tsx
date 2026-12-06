import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  Copy,
  ShieldCheck,
  Terminal,
} from 'lucide-react';

interface ScriptOption {
  id: string;
  title: string;
  summary: string;
  explanation: string;
  psBlock: string[];
}

const SCRIPT_OPTIONS: ScriptOption[] = [
  {
    id: 'temp-dns',
    title: 'Clear Temp & DNS Cache',
    summary:
      'Flushes stale DNS resolver records and removes old user temp files without touching personal folders.',
    explanation:
      'Runs Clear-DnsClientCache and deletes unlocked files inside $env:TEMP safely using SilentlyContinue.',
    psBlock: [
      '# 1. Clear DNS Resolver Cache & Safe User Temp Files',
      'Write-Host "Flushing Windows DNS client cache..." -ForegroundColor Cyan',
      'Clear-DnsClientCache',
      'Write-Host "Cleaning unlocked temporary files in $env:TEMP..." -ForegroundColor Cyan',
      'Get-ChildItem -Path $env:TEMP -Force -ErrorAction SilentlyContinue | Remove-Item -Recurse -Force -ErrorAction SilentlyContinue',
    ],
  },
  {
    id: 'power-plan',
    title: 'Enable Ultimate Performance Power Plan',
    summary:
      'Unlocks and activates Microsoft’s high-responsiveness power scheme for plugged-in desktops and workstations.',
    explanation:
      'Duplicates the hidden Ultimate Performance GUID via powercfg and sets it active (switch back anytime in Control Panel -> Power Options).',
    psBlock: [
      '# 2. Unlock & Enable Ultimate Performance Power Plan',
      'Write-Host "Activating Ultimate Performance power scheme..." -ForegroundColor Cyan',
      '$planOutput = powercfg -duplicatescheme e9a42b02-d5df-448d-aa00-03f14749eb61',
      'if ($planOutput -match "([0-9a-fA-F-]{36})") { powercfg -setactive $matches[1] }',
    ],
  },
  {
    id: 'menu-delay',
    title: 'Reduce Menu & Startup Delay',
    summary:
      'Lowers the artificial UI menu hover lag and desktop startup wait delay for snappier responsiveness.',
    explanation:
      'Updates HKCU Desktop MenuShowDelay to 200ms and sets HKCU Explorer Serialize StartupDelayInMSec to 0 (user-level and fully reversible).',
    psBlock: [
      '# 3. Reduce UI Menu Hover & Explorer Startup Delay (Current User)',
      'Write-Host "Tuning MenuShowDelay and Explorer startup wait..." -ForegroundColor Cyan',
      'Set-ItemProperty -Path "HKCU:\\Control Panel\\Desktop" -Name "MenuShowDelay" -Value "200" -Type String',
      '$serializePath = "HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Serialize"',
      'if (-not (Test-Path $serializePath)) { New-Item -Path $serializePath -Force | Out-Null }',
      'Set-ItemProperty -Path $serializePath -Name "StartupDelayInMSec" -Value 0 -Type DWord',
    ],
  },
  {
    id: 'telemetry-trim',
    title: 'Disable Non-Essential Background Telemetry',
    summary:
      'Turns off Windows Advertising ID tracking, tailored feedback prompts, and limits optional diagnostic telemetry.',
    explanation:
      'Sets AdvertisingInfo Enabled=0, TailoredExperiences=0, and diagnostic AllowTelemetry=1 (Security/Required level) in Windows Registry.',
    psBlock: [
      '# 4. Limit Optional Telemetry & Disable Advertising ID',
      'Write-Host "Applying non-essential telemetry & privacy controls..." -ForegroundColor Cyan',
      '$adPath = "HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\AdvertisingInfo"',
      'if (-not (Test-Path $adPath)) { New-Item -Path $adPath -Force | Out-Null }',
      'Set-ItemProperty -Path $adPath -Name "Enabled" -Value 0 -Type DWord',
      '$privPath = "HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Privacy"',
      'if (-not (Test-Path $privPath)) { New-Item -Path $privPath -Force | Out-Null }',
      'Set-ItemProperty -Path $privPath -Name "TailoredExperiencesWithDiagnosticDataEnabled" -Value 0 -Type DWord',
      '$diagPath = "HKLM:\\SOFTWARE\\Policies\\Microsoft\\Windows\\DataCollection"',
      'if (-not (Test-Path $diagPath)) { New-Item -Path $diagPath -Force | Out-Null }',
      'Set-ItemProperty -Path $diagPath -Name "AllowTelemetry" -Value 1 -Type DWord',
    ],
  },
];

export default function Win11ScriptGeneratorTool() {
  const [selectedIds, setSelectedIds] = useState<string[]>([
    'temp-dns',
    'menu-delay',
    'telemetry-trim',
  ]);
  const [includeRestorePoint, setIncludeRestorePoint] = useState(true);
  const [copied, setCopied] = useState(false);

  const toggleOption = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setCopied(false);
  };

  const selectedOptions = useMemo(
    () => SCRIPT_OPTIONS.filter((opt) => selectedIds.includes(opt.id)),
    [selectedIds]
  );

  const generatedScript = useMemo(() => {
    if (selectedOptions.length === 0) return '';

    const lines: string[] = [
      '# =========================================================================',
      '# WinShield Tools — Safe & Reversible Windows 11 Optimization Script',
      '# Run in Windows Terminal (PowerShell as Administrator)',
      '# =========================================================================',
      '',
    ];

    if (includeRestorePoint) {
      lines.push(
        '# 0. Optional Safety Checkpoint (System Restore Point)',
        'Checkpoint-Computer -Description "WinShield-PreOptimization" -RestorePointType "MODIFY_SETTINGS" -ErrorAction SilentlyContinue',
        ''
      );
    }

    selectedOptions.forEach((opt) => {
      lines.push(...opt.psBlock, '');
    });

    lines.push(
      'Write-Host "WinShield optimizations completed. Sign out or restart to apply UI tweaks." -ForegroundColor Green'
    );

    return lines.join('\n');
  }, [selectedOptions, includeRestorePoint]);

  const handleCopy = async () => {
    if (!generatedScript) return;
    try {
      await navigator.clipboard.writeText(generatedScript);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 border-b border-slate-800/80 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-display text-xl font-semibold text-slate-50">
            Windows 11 Safe Speed &amp; Debloat Script Generator
          </h3>
          <p className="mt-1 text-sm text-slate-400">
            Toggle the reversible optimizations you want and copy a clean, commented PowerShell snippet with zero opaque third-party executables.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 text-xs font-medium text-emerald-400 shrink-0">
          <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>100% Transparent · Reversible Tweaks</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
        {/* Left: Optimization Toggles & Explanations */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold text-slate-100">
              Select Optimizations
            </h4>
            <span className="font-mono text-xs tabular-nums text-cyan-400">
              {selectedOptions.length}/{SCRIPT_OPTIONS.length} active
            </span>
          </div>

          <ul className="space-y-2.5">
            {SCRIPT_OPTIONS.map((opt) => {
              const checked = selectedIds.includes(opt.id);
              return (
                <li
                  key={opt.id}
                  className={`rounded-lg border p-3.5 transition-colors ${
                    checked
                      ? 'border-cyan-500/40 bg-slate-950/80'
                      : 'border-slate-800 bg-slate-950/40 hover:border-slate-700'
                  }`}
                >
                  <label className="flex cursor-pointer items-start gap-3">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleOption(opt.id)}
                      className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-slate-600 bg-slate-900 accent-cyan-400"
                    />
                    <div className="min-w-0">
                      <span className="block text-sm font-medium text-slate-100">
                        {opt.title}
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-slate-400">
                        {opt.summary}
                      </span>
                    </div>
                  </label>
                </li>
              );
            })}
          </ul>

          {/* Restore Point Toggle */}
          <label className="flex cursor-pointer items-center justify-between rounded-lg border border-slate-800 bg-slate-950/60 px-3.5 py-2.5 text-xs text-slate-300">
            <span>Include automatic System Restore checkpoint</span>
            <input
              type="checkbox"
              checked={includeRestorePoint}
              onChange={(e) => {
                setIncludeRestorePoint(e.target.checked);
                setCopied(false);
              }}
              className="h-4 w-4 shrink-0 cursor-pointer rounded border-slate-600 bg-slate-900 accent-emerald-400"
            />
          </label>
        </div>

        {/* Right: Dynamic PowerShell Command Output + Explanations */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-100">
              <Terminal className="h-4 w-4 text-cyan-400" aria-hidden="true" />
              <span>Generated PowerShell Script</span>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              disabled={!generatedScript}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-cyan-500 px-4 py-1.5 text-xs font-semibold text-slate-950 hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-45 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Command Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy Command</span>
                </>
              )}
            </button>
          </div>

          {!generatedScript ? (
            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-8 text-center">
              <p className="text-sm font-medium text-slate-200">
                No optimizations selected
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Toggle one or more Windows 11 options on the left to build your PowerShell command block.
              </p>
            </div>
          ) : (
            <>
              <pre className="max-h-72 overflow-x-auto overflow-y-auto rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-cyan-100">
                <code>{generatedScript}</code>
              </pre>

              {/* Command Breakdown Note */}
              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
                <p className="text-xs font-semibold text-slate-200">
                  What each selected command does
                </p>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-400">
                  {includeRestorePoint && (
                    <li>
                      <span className="font-medium text-emerald-400">Restore Point: </span>
                      Creates a snapshot before applying tweaks so you can roll back cleanly in Windows Recovery.
                    </li>
                  )}
                  {selectedOptions.map((opt) => (
                    <li key={opt.id}>
                      <span className="font-medium text-slate-200">{opt.title}: </span>
                      {opt.explanation}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}

          {/* Contextual Recommendation Callout */}
          <div className="flex flex-col gap-3 rounded-xl border border-cyan-500/30 bg-cyan-500/5 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <BookOpen
                className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-semibold text-slate-100">
                  Want the full 42-page Windows 11 optimization &amp; Defender playbook?
                </p>
                <p className="mt-0.5 text-xs text-slate-300">
                  Get step-by-step de-bloating scripts, ASR rules, and printable tune-up sheets in the{' '}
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
              <span>View Guide</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
