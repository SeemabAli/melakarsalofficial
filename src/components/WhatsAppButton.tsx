"use client";

import { WhatsAppIcon } from "@/components/BrandIcons";

interface WhatsAppButtonProps {
  href: string;
  label: string;
  variant?: "solid" | "outline" | "ghost-light";
  size?: "sm" | "md";
  className?: string;
}

export function WhatsAppButton({
  href,
  label,
  variant = "solid",
  size = "md",
  className = "",
}: WhatsAppButtonProps) {
  const variantClass =
    variant === "solid"
      ? "btn-whatsapp"
      : variant === "ghost-light"
        ? "btn-ghost-light"
        : "border border-[#128C7E]/50 text-[#0e7266] hover:bg-[#128C7E]/10";

  const sizeClass = size === "sm" ? "!px-3.5 !py-2 text-xs" : "";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn ${variantClass} ${sizeClass} ${className}`}
    >
      <WhatsAppIcon className={size === "sm" ? "size-3.5 shrink-0" : "size-4 shrink-0"} />
      <span>{label}</span>
    </a>
  );
}
