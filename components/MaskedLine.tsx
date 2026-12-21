import type { CSSProperties, ReactNode } from "react";

interface MaskedLineProps {
  as?: "div" | "p" | "li" | "span";
  delayMs?: number;
  auto?: boolean;
  className?: string;
  innerClassName?: string;
  children: ReactNode;
}

export default function MaskedLine({
  as = "div",
  delayMs = 0,
  auto = false,
  className = "",
  innerClassName = "",
  children,
}: MaskedLineProps) {
  const Tag = as;
  const style = { "--mask-delay": `${delayMs}ms` } as CSSProperties;

  return (
    <Tag className={`overflow-hidden ${auto ? "mask-line-auto" : ""} ${className}`.trim()}>
      <span className={`mask-line-inner block ${innerClassName}`.trim()} style={style}>
        {children}
      </span>
    </Tag>
  );
}
