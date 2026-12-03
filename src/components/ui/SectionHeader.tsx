interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  accentHex?: string;
  textOnAccent?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  accentHex = '#6D28D9',
  textOnAccent = '#FFFFFF',
  align = 'left',
  theme = 'light',
}: SectionHeaderProps) {
  const isCenter = align === 'center';
  const isDark = theme === 'dark';

  return (
    <div className={isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <span
        className="studio-pill font-mono-label inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.09em]"
        style={{ backgroundColor: accentHex, color: textOnAccent }}
      >
        {eyebrow}
      </span>
      <h2
        className={`mt-4 font-display text-[1.875rem] font-bold leading-[1.12] tracking-[-0.03em] sm:text-[2.35rem] lg:text-[2.75rem] ${
          isDark ? 'text-[#FFFBF5]' : 'text-[#1B1325]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-3.5 text-[15px] font-normal leading-[1.7] sm:text-[1.0625rem] ${
            isDark ? 'text-[#D4CADF]' : 'text-[#524663]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
