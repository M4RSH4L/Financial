interface CatalisLogoProps {
  size?: number;
  className?: string;
}

export function CatalisLogo({ size = 34, className = "" }: CatalisLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <circle cx="20" cy="20" r="20" className="fill-[#131313] dark:fill-white transition-colors duration-200" />
      <circle cx="22.5" cy="17.5" r="7.5" className="fill-white dark:fill-[#0B0D12] transition-colors duration-200" />
      <circle cx="15" cy="25" r="4" className="fill-white dark:fill-[#0B0D12] transition-colors duration-200" />
    </svg>
  );
}
