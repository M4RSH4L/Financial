import { Sparkles } from "lucide-react";

interface SectionKickerProps {
  label: string;
  onImage?: boolean;
}

export function SectionKicker({ label, onImage = false }: SectionKickerProps) {
  return (
    <div
      className={`inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.08em] uppercase ${
        onImage
          ? "rounded-full bg-white/92 dark:bg-[#141720]/90 backdrop-blur-sm px-3.5 py-1.5 text-[#131313] dark:text-[#F4F5F8] border border-transparent dark:border-white/15 shadow-sm"
          : "text-[#52525B] dark:text-[#A1A7B8]"
      }`}
    >
      <Sparkles
        size={12}
        aria-hidden="true"
        className="text-[#165DFF] dark:text-[#5B92FF] shrink-0"
      />
      <span>{label}</span>
    </div>
  );
}
