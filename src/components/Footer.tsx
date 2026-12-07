import { SITE_CONFIG } from '../../linksConfig';
import { getSafeMailtoUrl } from '../utils/securityAnalyzers';
import type { LegalDocType } from './LegalModals';

interface FooterProps {
  onOpenLegal: (doc: Exclude<LegalDocType, null>) => void;
}

export default function Footer({ onOpenLegal }: FooterProps) {
  return (
    <footer
      id="disclosure"
      className="border-t border-slate-800/80 bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {/* Transparent Affiliate & Independence Notice */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-5 sm:p-6">
          <h2 className="font-display text-sm font-semibold text-slate-100">
            Affiliate &amp; Independence Disclosure
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm">
            {SITE_CONFIG.brandName} keeps all browser utilities free with zero sign-ups. Some outbound links under Recommended Software &amp; Gear are affiliate links—meaning we may earn a referral commission if you choose to purchase through them, at no extra cost to you. Every interactive check runs locally in your browser without sending passwords or URLs to any server.
          </p>
        </div>

        {/* Quiet Editorial Footer Row */}
        <div className="mt-8 flex flex-col gap-4 border-t border-slate-800/80 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
            <span className="font-display font-semibold text-slate-200">
              {SITE_CONFIG.brandName}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName}
            </span>
            <span aria-hidden="true">·</span>
            <a
              href={getSafeMailtoUrl(SITE_CONFIG.contactEmail)}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-300 transition-colors"
            >
              {SITE_CONFIG.contactEmail}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-400">
            <button
              type="button"
              onClick={() => onOpenLegal('disclosure')}
              className="hover:text-cyan-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"
            >
              Affiliate Disclosure
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-cyan-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('disclaimer')}
              className="hover:text-cyan-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"
            >
              Disclaimer
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
