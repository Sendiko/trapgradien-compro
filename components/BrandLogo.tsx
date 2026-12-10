interface BrandLogoProps {
  size?: number;
  inverted?: boolean;
  compact?: boolean;
}

export function BrandLogo({
  size = 30,
  inverted = false,
  compact = false,
}: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={size}
        height={size}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M4.5 6.5L18 30.5L31.5 6.5H4.5Z"
          fill={inverted ? "#5ED3A0" : "#125E46"}
        />
        <path
          d="M12.6 11.6H23.4V14.2H19.3V23.2H16.7V14.2H12.6V11.6Z"
          fill={inverted ? "#081712" : "#FFFFFF"}
        />
      </svg>
      <span
        className={`font-display ${
          compact ? "text-body font-semibold tracking-[-0.02em]" : "text-brand"
        } ${inverted ? "text-ink-light" : "text-ink"}`}
      >
        TrapGradien
      </span>
    </span>
  );
}
