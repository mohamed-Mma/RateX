export default function Logo({ size = 36 }) {
  return (
    <svg className="logo" width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="RateX logo">
      <rect width="64" height="64" rx="16" fill="var(--accent)" />
      <g fill="none" stroke="var(--accent-ink)" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round">
        <path className="logo-a" d="M16 24h31M40 16l8 8-8 8" />
        <path className="logo-b" d="M48 42H17M24 34l-8 8 8 8" />
      </g>
    </svg>
  );
}
