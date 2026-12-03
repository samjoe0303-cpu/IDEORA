import { ArrowUpRight } from 'lucide-react';
import { REGISTRATION_URL } from '../../data/eventData';

interface RegisterButtonProps {
  label?: 'Register Now' | 'Register Here';
  variant?: 'coral' | 'lime' | 'violet' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const VARIANT_CLASSES: Record<NonNullable<RegisterButtonProps['variant']>, string> = {
  coral:
    'bg-[#FF5A4E] text-white hover:bg-[#f0473a] border-[1.5px] border-[#1B1325] shadow-[3px_3px_0px_#1B1325] hover:shadow-[5px_5px_0px_#1B1325]',
  lime:
    'bg-[#B7EB34] text-[#1B1325] hover:bg-[#a9df24] border-[1.5px] border-[#1B1325] shadow-[3px_3px_0px_#1B1325] hover:shadow-[5px_5px_0px_#1B1325]',
  violet:
    'bg-[#6D28D9] text-white hover:bg-[#5b21b6] border-[1.5px] border-[#1B1325] shadow-[3px_3px_0px_#1B1325] hover:shadow-[5px_5px_0px_#1B1325]',
  dark:
    'bg-[#1B1325] text-[#FFFBF5] hover:bg-[#2c203b] border-[1.5px] border-[#1B1325] shadow-[3px_3px_0px_#FF5A4E] hover:shadow-[5px_5px_0px_#FF5A4E]',
};

const SIZE_CLASSES: Record<NonNullable<RegisterButtonProps['size']>, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm sm:text-base',
  lg: 'px-7 py-3.5 text-base sm:text-lg',
};

export function RegisterButton({
  label = 'Register Now',
  variant = 'coral',
  size = 'md',
  className = '',
}: RegisterButtonProps) {
  return (
    <a
      href={REGISTRATION_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center justify-center gap-2 rounded-xl font-display font-bold tracking-tight transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
    >
      <span>{label}</span>
      <ArrowUpRight
        className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-5 sm:w-5"
        aria-hidden="true"
      />
    </a>
  );
}
