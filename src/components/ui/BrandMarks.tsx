/**
 * Official institutional and event branding lockup for SSMIET and IDEORA 2027.
 */

interface BrandSlotProps {
  theme?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLockup({ theme = 'light', compact = false }: BrandSlotProps) {
  const isDark = theme === 'dark';

  return (
    <div className="inline-flex flex-wrap items-center gap-2.5 sm:gap-3">
      {/* Official SSMIET Logo */}
      <div className="inline-flex items-center gap-2">
        <img
          src="/assets/branding/ssmiet-logo.jpg"
          alt="SSM Institute of Engineering and Technology logo"
          width={421}
          height={406}
          className={`h-9 w-auto rounded-lg object-contain ${
            isDark ? 'ring-1 ring-white/20' : 'ring-1 ring-[#1B1325]/15'
          }`}
        />
        {!compact && (
          <span
            className={`hidden font-display text-xs font-bold tracking-[-0.015em] sm:inline ${
              isDark ? 'text-[#FFFBF5]' : 'text-[#1B1325]'
            }`}
          >
            SSMIET Dindigul
          </span>
        )}
      </div>

      <span
        className={`text-xs font-semibold ${isDark ? 'text-[#D4CADF]/45' : 'text-[#1B1325]/35'}`}
        aria-hidden="true"
      >
        ×
      </span>

      {/* Official IDEORA Event Logo */}
      <div className="inline-flex items-center gap-2">
        <img
          src="/assets/branding/ideora-logo.jpg"
          alt="IDEORA 2027 official event logo"
          width={229}
          height={336}
          className={`h-9 w-auto rounded-lg object-contain ${
            isDark ? 'ring-1 ring-white/25' : 'ring-1 ring-[#1B1325]/20'
          }`}
        />
        <span
          className={`font-display text-sm font-bold tracking-[-0.02em] ${
            isDark ? 'text-[#FFFBF5]' : 'text-[#1B1325]'
          }`}
        >
          IDEORA <span className={isDark ? 'text-[#B7EB34]' : 'text-[#6D28D9]'}>2027</span>
        </span>
      </div>
    </div>
  );
}
