export default function Logo({ size = 80 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <defs>
        <linearGradient id="logoGrad" x1="10" y1="5" x2="90" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="100%" stopColor="#0b8a5e" />
        </linearGradient>
      </defs>
      <path
        d="M50 88C50 88 12 63.6 12 36.8C12 22.9 23.2 12 36.6 12C43.6 12 49.9 15.4 53.9 21C57 15.4 63.3 12 70.3 12C83.7 12 94.9 22.9 94.9 36.8C94.9 63.6 50 88 50 88Z"
        transform="translate(2 2) scale(0.94)"
        fill="url(#logoGrad)"
      />
      <path d="M50 30V56M37 43H63" stroke="white" strokeWidth="7" strokeLinecap="round" />
    </svg>
  )
}
