export type ChecklistCategory =
  | 'Startup Apps'
  | 'Telemetry & Privacy'
  | 'Storage Cleanup'
  | 'Defender Security';

export interface ChecklistItem {
  id: string;
  category: ChecklistCategory;
  title: string;
  impact: 'High Impact' | 'Recommended' | 'Essential';
  points: number;
  summary: string;
  steps: string;
}

export const CHECKLIST_CATEGORIES: ChecklistCategory[] = [
  'Startup Apps',
  'Telemetry & Privacy',
  'Storage Cleanup',
  'Defender Security',
];

export const WIN11_CHECKLIST: ChecklistItem[] = [
  {
    id: 'startup-high-impact',
    category: 'Startup Apps',
    title: 'Disable unnecessary High-Impact startup programs',
    impact: 'High Impact',
    points: 10,
    summary: 'Prevents chat apps, game launchers, and updaters from slowing boot time and consuming background RAM.',
    steps: 'Open Task Manager (Ctrl+Shift+Esc) -> Startup apps tab -> Sort by "Startup impact" -> Right-click non-essential apps and choose Disable.',
  },
  {
    id: 'startup-edge-boost',
    category: 'Startup Apps',
    title: 'Turn off Microsoft Edge Startup Boost & background extensions',
    impact: 'Recommended',
    points: 6,
    summary: 'Stops Edge from pre-loading hidden browser processes at login when you use another browser.',
    steps: 'Open Edge -> Settings -> System and performance -> Toggle off "Startup boost" and "Continue running background extensions and apps when Microsoft Edge is closed".',
  },
  {
    id: 'startup-background-apps',
    category: 'Startup Apps',
    title: 'Restrict background power for rarely used Store apps',
    impact: 'Recommended',
    points: 6,
    summary: 'Saves battery on laptops and cuts idle CPU wakeups from unused Microsoft Store apps.',
    steps: 'Settings -> Apps -> Installed apps -> Click three dots on rarely used apps -> Advanced options -> Set "Background apps permissions" to Never.',
  },
  {
    id: 'startup-restart-apps',
    category: 'Startup Apps',
    title: 'Disable automatic app relaunch on Windows sign-in',
    impact: 'Recommended',
    points: 5,
    summary: 'Stops Windows from silently reopening previous session apps after every reboot.',
    steps: 'Settings -> Accounts -> Sign-in options -> Turn off "Automatically save my restartable apps and restart them when I sign back in".',
  },
  {
    id: 'privacy-diagnostic-data',
    category: 'Telemetry & Privacy',
    title: 'Switch Windows Diagnostic Data to Required only',
    impact: 'High Impact',
    points: 8,
    summary: 'Limits telemetry sent to Microsoft to basic security and update reliability signals.',
    steps: 'Settings -> Privacy & security -> Diagnostics & feedback -> Turn off "Send optional diagnostic data", "Tailored experiences", and "View diagnostic data".',
  },
  {
    id: 'privacy-advertising-id',
    category: 'Telemetry & Privacy',
    title: 'Disable Windows Advertising ID & personalized suggestions',
    impact: 'Recommended',
    points: 6,
    summary: 'Stops apps from using a system-wide tracking identifier to profile your usage.',
    steps: 'Settings -> Privacy & security -> General -> Turn off "Let apps show me personalized ads by using my advertising ID" and "Show me suggested content in Settings".',
  },
  {
    id: 'privacy-start-recommendations',
    category: 'Telemetry & Privacy',
    title: 'Remove Start Menu tips, promotions & Bing web bloat',
    impact: 'Recommended',
    points: 6,
    summary: 'Keeps Start Search focused on local files and installed programs rather than web ads.',
    steps: 'Settings -> Personalization -> Start -> Turn off "Show recommendations for tips, shortcuts, new apps, and more".',
  },
  {
    id: 'privacy-app-permissions',
    category: 'Telemetry & Privacy',
    title: 'Audit Location, Camera & Microphone app permissions',
    impact: 'Essential',
    points: 8,
    summary: 'Ensures only trusted conferencing or navigation apps can access hardware sensors.',
    steps: 'Settings -> Privacy & security -> Review Location, Camera, and Microphone -> Revoke access for apps that do not need them.',
  },
  {
    id: 'storage-sense',
    category: 'Storage Cleanup',
    title: 'Enable Storage Sense automatic monthly cleanup',
    impact: 'Recommended',
    points: 6,
    summary: 'Automatically clears old Recycle Bin files and temporary caches before SSDs fill up.',
    steps: 'Settings -> System -> Storage -> Turn on "Storage Sense" -> Configure it to run weekly or when disk space is low.',
  },
  {
    id: 'storage-delivery-opt',
    category: 'Storage Cleanup',
    title: 'Clear Delivery Optimization cache & limit peer uploads',
    impact: 'Recommended',
    points: 6,
    summary: 'Reclaims gigabytes of cached Windows Update installers and stops uploading updates to strangers.',
    steps: 'Settings -> Windows Update -> Advanced options -> Delivery Optimization -> Turn off "Allow downloads from other PCs", then clear cache via Storage -> Temporary files.',
  },
  {
    id: 'storage-temp-cleanup',
    category: 'Storage Cleanup',
    title: 'Purge old Windows Update & shader caches safely',
    impact: 'High Impact',
    points: 7,
    summary: 'Safely removes leftover update packages after major feature updates without touching personal files.',
    steps: 'Settings -> System -> Storage -> Temporary files -> Select "Previous Windows installation(s)" and "Windows Update Cleanup" -> Remove files.',
  },
  {
    id: 'storage-bloat-removal',
    category: 'Storage Cleanup',
    title: 'Uninstall unused pre-installed trials & bundled apps',
    impact: 'Recommended',
    points: 5,
    summary: 'Frees disk space and removes unnecessary scheduled background services.',
    steps: 'Settings -> Apps -> Installed apps -> Sort by Size -> Uninstall pre-installed games or trial utilities you never open.',
  },
  {
    id: 'defender-core-isolation',
    category: 'Defender Security',
    title: 'Enable Core Isolation (Memory Integrity)',
    impact: 'Essential',
    points: 10,
    summary: 'Uses hardware virtualization to prevent malicious code from injecting into high-security Windows processes.',
    steps: 'Open Windows Security -> Device security -> Core isolation details -> Turn on "Memory integrity" (restart if prompted).',
  },
  {
    id: 'defender-ransomware',
    category: 'Defender Security',
    title: 'Turn on Ransomware Protection (Controlled Folder Access)',
    impact: 'Essential',
    points: 8,
    summary: 'Blocks untrusted scripts and ransomware from encrypting your Documents, Desktop, and Pictures folders.',
    steps: 'Windows Security -> Virus & threat protection -> Manage ransomware protection -> Turn on "Controlled folder access".',
  },
  {
    id: 'defender-smartscreen',
    category: 'Defender Security',
    title: 'Verify SmartScreen & Reputation-based protection',
    impact: 'High Impact',
    points: 7,
    summary: 'Warns you before running unrecognized downloaded executables or visiting malicious sites.',
    steps: 'Windows Security -> App & browser control -> Reputation-based protection settings -> Ensure all four toggles are turned On.',
  },
  {
    id: 'defender-bitlocker',
    category: 'Defender Security',
    title: 'Confirm Device Encryption / BitLocker & backup recovery key',
    impact: 'Essential',
    points: 10,
    summary: 'Protects all files on your laptop SSD if the device is ever lost or stolen.',
    steps: 'Settings -> Privacy & security -> Device encryption (or BitLocker in Control Panel) -> Confirm encryption is On and save your recovery key offline.',
  },
];
