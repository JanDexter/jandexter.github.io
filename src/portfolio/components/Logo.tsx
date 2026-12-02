/** Small brand logo on a white tile so dark marks stay visible in dark mode. */
export function Logo({ src, size = 16, className = "" }: { src: string; size?: number; className?: string }) {
  return (
    <span
      className={`inline-flex flex-shrink-0 items-center justify-center bg-white rounded-sm p-[2px] ${className}`}
      style={{ width: size + 4, height: size + 4 }}
      aria-hidden="true"
    >
      <img src={src} alt="" width={size} height={size} loading="lazy" decoding="async" className="object-contain" style={{ width: size, height: size }} />
    </span>
  );
}