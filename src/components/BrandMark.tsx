export function BrandMark({
  variant = "dark",
  showSubtitle = true,
}: {
  variant?: "dark" | "light";
  showSubtitle?: boolean;
}) {
  const isDark = variant === "dark";

  return (
    <span className="inline-flex items-center gap-3">
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-10 w-10 shrink-0"
        aria-hidden="true"
      >
        <rect
          x="20"
          y="2.5"
          width="24.75"
          height="24.75"
          rx="3.5"
          transform="rotate(45 20 2.5)"
          fill="#141210"
          stroke="#E5A92A"
          strokeWidth="2"
        />
        <path
          d="M20 9.5C20 9.5 24.4 13.8 24.4 17.5C24.4 20.1 22.4 21.8 20 21.8C17.6 21.8 15.6 20.1 15.6 17.5C15.6 15.8 16.5 14.4 17.5 13.2C17.5 14.6 18.2 15.4 18.8 15.6C18.6 13.5 19.3 11.4 20 9.5Z"
          fill="#E5A92A"
        />
        <text
          x="20"
          y="30.2"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="7.2"
          fontWeight="700"
          letterSpacing="0.08em"
          fontFamily="var(--font-dm-sans), system-ui, sans-serif"
        >
          OTC
        </text>
      </svg>
      <span className="leading-tight">
        <span
          className={`block font-display text-lg font-semibold tracking-tight ${
            isDark ? "text-white" : "text-ink"
          }`}
        >
          O&apos;Truck Comtois
        </span>
        {showSubtitle && (
          <span
            className={`block text-[11px] font-medium uppercase tracking-[0.14em] ${
              isDark ? "text-[#b8afa0]" : "text-ink-muted"
            }`}
          >
            Doubs · Depuis 2018
          </span>
        )}
      </span>
    </span>
  );
}
