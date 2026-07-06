/**
 * Shared LUTphone brand mark.
 * A compact color-grid lens mark that works at nav and footer sizes.
 */
export function BrandMark({ className = "size-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden
      focusable="false"
    >
      <rect width="64" height="64" rx="14" fill="#181d26" />
      <path d="M14 16h36v8H14z" fill="#F5E9D4" />
      <path d="M14 28h36v8H14z" fill="#FCAB79" />
      <path d="M14 40h36v8H14z" fill="#A8D8C4" />
      <circle cx="46" cy="32" r="12" fill="#181d26" stroke="#FFFFFF" strokeWidth="3" />
      <circle cx="46" cy="32" r="4.5" fill="#AA2D00" />
    </svg>
  );
}
