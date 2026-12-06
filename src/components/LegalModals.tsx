import { useEffect } from 'react';
import { X } from 'lucide-react';
import { SITE_CONFIG } from '../../linksConfig';

export type LegalDocType = 'disclosure' | 'privacy' | 'disclaimer' | null;

interface LegalModalProps {
  activeDoc: LegalDocType;
  onClose: () => void;
}

export function LegalModal({ activeDoc, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!activeDoc) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeDoc, onClose]);

  if (!activeDoc) return null;

  const content: Record<
    Exclude<LegalDocType, null>,
    { title: string; paragraphs: string[] }
  > = {
    disclosure: {
      title: 'Affiliate & Monetization Disclosure',
      paragraphs: [
        `${SITE_CONFIG.brandName} is an independent, free-to-use utility hub. Some links in our "Recommended Software & Gear" section are affiliate links, meaning we may earn a small referral commission if you purchase or subscribe through them—at zero additional cost to you.`,
        'We only list software, hardware keys, backup drives, and training resources that align with practical Windows 11 hardening and everyday online safety. Affiliate partnerships never influence the results of our client-side tools.',
        `Revenue from affiliate referrals, downloadable PDF guides, and clearly labeled sponsor/ad banners helps keep all interactive tools on ${SITE_CONFIG.brandName} free without accounts or paywalls.`,
      ],
    },
    privacy: {
      title: 'Privacy Policy (Zero-Tracking Architecture)',
      paragraphs: [
        'All three interactive utilities on WinShield Tools—the Password Strength & Crack-Time Analyzer, Windows 11 Checklist, and Phishing Link Checker—execute 100% locally inside your web browser.',
        'Passwords you test, links you inspect, and checklist items you toggle are never transmitted to any remote server, logged, or shared with third parties. Checklist progress is stored exclusively in your own browser localStorage so you can resume later.',
        `If you choose to purchase a digital PDF guide via an external checkout provider or click a third-party affiliate link, that external site's own privacy policy applies. For questions, contact ${SITE_CONFIG.contactEmail}.`,
      ],
    },
    disclaimer: {
      title: 'Educational & Security Tool Disclaimer',
      paragraphs: [
        'The tools, checklists, and downloadable guides provided on WinShield Tools are offered for educational and general security hygiene purposes.',
        'Password crack-time estimates are mathematical approximations based on character entropy and common attack hardware speeds. The Phishing Link Checker inspects URL structure locally without querying external blocklists or opening remote pages; a "Low Risk" rating does not guarantee a site is benign.',
        'Before applying system changes or registry/service adjustments in Windows 11, always create a System Restore point and maintain verified offline backups of critical files.',
      ],
    },
  };

  const doc = content[activeDoc];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-xl border border-slate-700 bg-slate-900 p-6 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <h3
            id="legal-modal-title"
            className="font-display text-lg font-bold text-slate-50"
          >
            {doc.title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300">
          {doc.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <div className="mt-6 flex justify-end border-t border-slate-800 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-10 items-center rounded-lg bg-cyan-500 px-5 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-400 transition-colors"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
