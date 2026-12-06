import { AFFILIATE_LINKS, DIGITAL_GUIDE_LINKS } from '../../linksConfig';

export interface RecommendedProduct {
  id: string;
  category: string;
  badge: string;
  name: string;
  tagline: string;
  priceNote: string;
  pros: string[];
  url: string;
  ctaLabel: string;
}

export interface ProGuideProduct {
  id: string;
  title: string;
  priceInr: string;
  formatLabel: string;
  subtitle: string;
  coverImage: string;
  paymentUrl: string;
  highlights: string[];
  toc: string[];
  sampleExcerptTitle: string;
  sampleExcerpt: string[];
}

export const RECOMMENDED_PRODUCTS: RecommendedProduct[] = [
  {
    id: 'password-manager',
    category: 'Password Vault',
    badge: 'Free Tier',
    name: 'Bitwarden Password Manager',
    tagline: 'Open-source, independently audited password & passkey vault across Windows, mobile, and browsers.',
    priceNote: 'Free core plan · ₹850/yr Premium',
    pros: [
      'Zero-knowledge AES-256 encryption with open-source code',
      'Unlimited devices and passkey sync even on the free tier',
      'Built-in username alias and breach-check integrations',
    ],
    url: AFFILIATE_LINKS.passwordManager,
    ctaLabel: 'Check Price / Try Free',
  },
  {
    id: 'vpn-service',
    category: 'Network Privacy',
    badge: "Editor's Pick",
    name: 'Proton VPN',
    tagline: 'Swiss-based audited VPN with strict no-logs policy for café Wi-Fi, travel, and ISP privacy.',
    priceNote: 'Free tier available · Paid plans from ~$4.99/mo',
    pros: [
      'Independently audited no-logs architecture with open-source apps',
      'Free tier includes unlimited data without speed throttling caps',
      'NetShield DNS ad, tracker, and malware blocker included on Plus',
    ],
    url: AFFILIATE_LINKS.vpnService,
    ctaLabel: 'Check Price / Try Free',
  },
  {
    id: 'cyber-course',
    category: 'Skill Building',
    badge: 'Beginner Friendly',
    name: 'TryHackMe Practical Cyber Path',
    tagline: 'Hands-on browser-based security labs covering Windows defense, phishing analysis, and networking.',
    priceNote: 'Free starter rooms · Monthly subscription',
    pros: [
      'Interactive virtual labs right inside your browser with zero setup',
      'Structured Pre-Security & Defensive Security tracks for beginners',
      'Covers real-world Windows Event Logs, phishing triage, and hardening',
    ],
    url: AFFILIATE_LINKS.cyberCourse,
    ctaLabel: 'Check Price / Try Free',
  },
  {
    id: 'usb-security-key',
    category: 'Hardware 2FA',
    badge: "Editor's Pick",
    name: 'YubiKey 5C NFC Security Key',
    tagline: 'Phishing-proof FIDO2 hardware authentication for Google, Microsoft, banking, and password vaults.',
    priceNote: 'One-time purchase · USB-C + NFC',
    pros: [
      'Eliminates SIM-swap and SMS OTP phishing attacks completely',
      'Works on Windows 11 USB-C ports and Android/iPhone via NFC tap',
      'Waterproof, crush-resistant hardware with no batteries required',
    ],
    url: AFFILIATE_LINKS.usbSecurityKey,
    ctaLabel: 'Check Price / Try Free',
  },
  {
    id: 'external-ssd',
    category: 'Offline Backups',
    badge: 'Ransomware Defense',
    name: 'Samsung T7 Shield 1TB SSD',
    tagline: 'Rugged USB 3.2 encrypted backup drive for implementing a fast 3-2-1 Windows File History strategy.',
    priceNote: '1TB / 2TB / 4TB capacities',
    pros: [
      'Up to 1,050 MB/s transfers make full system image backups effortless',
      'Hardware AES 256-bit encryption protects offline backups if lost',
      'IP65 dust and water resistance with 3-meter drop durability',
    ],
    url: AFFILIATE_LINKS.externalSsd,
    ctaLabel: 'Check Price / Try Free',
  },
  {
    id: 'windows-book',
    category: 'Reference Book',
    badge: 'Deep Dive',
    name: 'Windows Security & Hardening Field Guide',
    tagline: 'Practical manual covering Windows architecture, Defender rules, BitLocker, and everyday threat defense.',
    priceNote: 'Kindle & Paperback editions',
    pros: [
      'Clear walkthroughs of Windows Defender, Firewall, and UAC internals',
      'No bloated filler—focused on actionable home and workstation configs',
      'Ideal companion for IT students and power users securing Windows 11',
    ],
    url: AFFILIATE_LINKS.windowsBook,
    ctaLabel: 'Check Price / Try Free',
  },
];

export const PRO_GUIDES: ProGuideProduct[] = [
  {
    id: 'win11-hardening-guide',
    title: 'Windows 11 Ultimate Speed & Hardening Guide',
    priceInr: '₹149',
    formatLabel: '42-Page PDF + PowerShell Audit Cheat Sheet',
    subtitle: 'Safe, reversible tweaks to cut background bloat, tighten telemetry, and lock down Defender without breaking Windows Update.',
    coverImage: '/src/assets/images/guide_win11_hardening_1795771296989.jpg',
    paymentUrl: DIGITAL_GUIDE_LINKS.win11HardeningGuide,
    highlights: [
      'Step-by-step clean install & de-bloating workflow without risky third-party scripts',
      'Defender Attack Surface Reduction (ASR) & Controlled Folder Access presets',
      'Printable 1-page maintenance routine for quarterly tune-ups',
    ],
    toc: [
      '01. Baseline Restore Point & BitLocker Key Backup',
      '02. Safely Removing Pre-Installed Bloatware via Built-in Winget',
      '03. Telemetry, Recall & Start Search Privacy Settings',
      '04. Startup Impact, Power Plans & Background Service Hygiene',
      '05. Hardening Windows Defender & SmartScreen Beyond Defaults',
      '06. Automated Monthly Storage & Update Maintenance Script',
    ],
    sampleExcerptTitle: 'Sample Excerpt — Chapter 2: Safe Bloat Removal',
    sampleExcerpt: [
      'Before changing any system defaults, create a System Restore point ("Create a restore point" -> Configure -> Create).',
      'Never run obfuscated "one-click optimizer" EXEs from random forums. Instead, use Windows built-in Package Manager (winget) in Terminal to cleanly uninstall unused apps like Cortana, Clipchamp, or pre-installed trials.',
      'Example safe audit command: winget list --source msstore — inspect what is installed first, then remove only apps you explicitly recognize.',
    ],
  },
  {
    id: 'cyber-homelab-roadmap',
    title: 'Beginner Cybersecurity & Home Lab Roadmap',
    priceInr: '₹199',
    formatLabel: '58-Page PDF + Notion Study Tracker Template',
    subtitle: 'A structured 12-week zero-fluff path from networking basics to building a free Windows/Linux home lab on an ordinary laptop.',
    coverImage: '/src/assets/images/guide_cyber_roadmap_1795771298219.jpg',
    paymentUrl: DIGITAL_GUIDE_LINKS.cyberHomeLabRoadmap,
    highlights: [
      '12-week milestone roadmap with free labs, books, and hands-on checkpoints',
      'VirtualBox / VMware isolated lab topology guide for safe malware & phishing practice',
      'Portfolio project ideas that actually stand out for entry-level SOC/IT roles',
    ],
    toc: [
      '01. Weeks 1–3: TCP/IP, DNS, HTTP & Core OS Fundamentals',
      '02. Weeks 4–6: Setting Up an Isolated 2-VM Home Lab (16GB RAM Guide)',
      '03. Weeks 7–9: Windows Event Viewer, Sysmon & Phishing Email Headers',
      '04. Weeks 10–12: Blue-Team Mini Projects & Documentation Templates',
      '05. Free Certifications, Labs & Common Beginner Traps to Skip',
    ],
    sampleExcerptTitle: 'Sample Excerpt — Week 5: Safe Home Lab Isolation',
    sampleExcerpt: [
      'Rule #1 of a home lab: Never bridge an untrusted analysis VM directly onto your home Wi-Fi subnet. Configure a dedicated Host-Only or Internal Network adapter so lab traffic stays contained.',
      'Take a clean VM snapshot right after installing Sysmon and Wireshark. That way, resetting your lab after inspecting suspicious samples takes 8 seconds.',
    ],
  },
  {
    id: 'family-safety-checklist',
    title: 'Everyday Online Safety Family Checklist',
    priceInr: '₹99',
    formatLabel: '24-Page Printable PDF + Fridge Emergency Card',
    subtitle: 'Plain-language guide to protect parents, students, and non-technical family members from UPI/OTP scams, fake links, and account takeovers.',
    coverImage: '/src/assets/images/guide_family_safety_1795771299271.jpg',
    paymentUrl: DIGITAL_GUIDE_LINKS.familySafetyChecklist,
    highlights: [
      'Visual red-flag examples of fake courier SMS, KYC alerts, and WhatsApp scams',
      '15-minute phone & browser lockdown checklist for Android, iOS, and Windows',
      'Printable "What to do in the first 10 minutes if clicked" emergency card',
    ],
    toc: [
      '01. The 5 Most Common Bank, UPI & Parcel Scam Scripts',
      '02. Securing WhatsApp, Gmail & Banking Apps in 15 Minutes',
      '03. Setting Up Family Password Sharing & Recovery Contacts',
      '04. Safe Browser DNS & Ad-Blockers That Stop Fake Download Buttons',
      '05. Printable Fridge Card: 10-Minute Scam Response Steps',
    ],
    sampleExcerptTitle: 'Sample Excerpt — The 10-Second Link Rule',
    sampleExcerpt: [
      'Legitimate banks and courier companies never ask you to enter an OTP, PIN, or card CVV to "receive" a refund or stop an account suspension.',
      'Always read the domain right before the first single slash ("/"). In "sbi-kyc.verify-now.top/login", the real owner is "verify-now.top", not SBI.',
    ],
  },
];
