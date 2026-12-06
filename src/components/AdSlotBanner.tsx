import { AD_CONFIG } from '../../linksConfig';

interface AdSlotBannerProps {
  slotLabel?: string;
  slotId: string;
}

export default function AdSlotBanner({
  slotLabel = 'Sponsor / Ad Space',
  slotId,
}: AdSlotBannerProps) {
  return (
    <aside
      aria-label={slotLabel}
      data-ad-slot={slotId}
      className="mx-auto max-w-6xl px-4 py-4 sm:px-6"
    >
      {/* PASTE GOOGLE ADSENSE UNIT CODE HERE (replace the inner container below when AD_CONFIG.adsenseEnabled is true) */}
      <div className="flex min-h-[84px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-800 bg-slate-900/45 px-4 py-4 text-center sm:flex-row sm:justify-between sm:px-6 sm:text-left">
        <div>
          <p className="text-xs font-medium text-slate-400">{slotLabel}</p>
          <p className="mt-0.5 text-xs text-slate-500">
            {AD_CONFIG.adsenseEnabled
              ? `AdSense Publisher ${AD_CONFIG.adsensePublisherId}`
              : 'Responsive 728×90 / 320×100 ad container ready for Google AdSense'}
          </p>
        </div>
        <span className="mt-2 font-mono text-[11px] text-slate-500 sm:mt-0">
          {slotId}
        </span>
      </div>
    </aside>
  );
}
