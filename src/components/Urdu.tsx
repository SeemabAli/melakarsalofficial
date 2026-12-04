import type { ElementType, ReactNode } from "react";

interface UrduProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Use a tighter line-height for small labels. */
  tight?: boolean;
}

/** Renders Urdu text with the Nastaliq font, RTL direction and correct `lang`. */
export function Urdu({ children, as: Tag = "span", className = "", tight = false }: UrduProps) {
  return (
    <Tag lang="ur" dir="rtl" className={`urdu ${tight ? "urdu-tight" : ""} ${className}`}>
      {children}
    </Tag>
  );
}
