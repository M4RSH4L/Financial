"use client";

import Link from "next/link";
import type { ReactNode } from "react";

interface RollingButtonProps {
  label: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: "dark" | "light" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  icon?: ReactNode;
  ariaLabel?: string;
}

const VARIANT_CLASSES: Record<NonNullable<RollingButtonProps["variant"]>, string> = {
  dark: "bg-[#131313] text-white hover:bg-[#232323] border border-[#131313] dark:bg-white dark:text-[#0B0D12] dark:border-white dark:hover:bg-[#E4E7EE]",
  light:
    "bg-white text-[#131313] hover:bg-[#f4f4f5] border border-white/80 shadow-sm dark:bg-[#141720]/90 dark:text-white dark:border-white/20 dark:hover:bg-[#1E2433]",
  outline:
    "bg-transparent text-[#131313] hover:bg-[#131313]/5 border border-[#131313]/20 dark:text-[#F4F5F8] dark:border-white/20 dark:hover:bg-white/10",
};

const SIZE_CLASSES: Record<NonNullable<RollingButtonProps["size"]>, string> = {
  sm: "px-5 py-2.5 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-7 py-3.5 text-sm",
};

export function RollingButton({
  label,
  href,
  onClick,
  type = "button",
  variant = "dark",
  size = "md",
  className = "",
  icon,
  ariaLabel,
}: RollingButtonProps) {
  const baseClass = `rolling-btn inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#165DFF] cursor-pointer ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  const content = (
    <>
      <span className="rolling-btn-label">
        <span>{label}</span>
        <span aria-hidden="true">{label}</span>
      </span>
      {icon}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={baseClass} aria-label={ariaLabel || label}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={baseClass}
      aria-label={ariaLabel || label}
    >
      {content}
    </button>
  );
}
