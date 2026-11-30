interface BrandLogoProps {
  size?: number;
  textClassName?: string;
  textToken?: string;
}

export function BrandLogo({
  size = 36,
  textClassName = "font-headline text-headline-md text-on-surface tracking-tight",
  textToken = "headline-md",
}: BrandLogoProps) {
  return (
    <>
      <svg
        width={size}
        height={size}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M4 6L18 31L32 6H4Z" fill="#2F5D2E" />
        <path
          d="M12.5 11.5H23.5V14.2H19.4V23.5H16.6V14.2H12.5V11.5Z"
          fill="#FFFFFF"
        />
      </svg>
      <span className={textClassName} data-design-text-token={textToken}>
        TrapGradien
      </span>
    </>
  );
}
