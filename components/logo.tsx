export function Logo({ size = 32 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="forge-grad" x1="0" y1="0" x2="40" y2="40">
          <stop offset="0%" stopColor="#FF4D2E" />
          <stop offset="55%" stopColor="#FF7733" />
          <stop offset="100%" stopColor="#FFB347" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="10" fill="url(#forge-grad)" />
      <path
        d="M12 28 L12 12 L24 12 L24 18 L17 18 L17 20 L22 20 L22 24 L17 24 L17 28 Z"
        fill="#08080A"
      />
      <circle cx="29" cy="13" r="2" fill="#08080A" />
    </svg>
  )
}

export function LogoMark() {
  return (
    <span className="flex items-center gap-2">
      <Logo size={28} />
      <span className="text-base font-bold tracking-tight">
        Forja<span className="text-ember-500">.</span>
      </span>
    </span>
  )
}
