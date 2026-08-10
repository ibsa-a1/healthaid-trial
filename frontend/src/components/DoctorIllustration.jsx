export default function DoctorIllustration() {
  return (
    <svg viewBox="0 0 300 300" className="w-full h-full">
      <defs>
        <linearGradient id="coatGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#f1f5f9" />
        </linearGradient>
        <linearGradient id="scrubGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="100%" stopColor="#0b8a5e" />
        </linearGradient>
        <radialGradient id="blobGrad" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#d1fae5" />
          <stop offset="100%" stopColor="#ecfdf5" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="150" cy="150" r="135" fill="url(#blobGrad)" />

      <g opacity="0.35" stroke="#0b8a5e" strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M28 150h20l8-18 10 32 8-22 6 8h20" />
        <path d="M255 60v22M244 71h22" strokeWidth="4" />
        <path d="M60 55v16M52 63h16" strokeWidth="3" />
      </g>
      <g opacity="0.25" fill="#0b8a5e">
        <circle cx="245" cy="215" r="3" />
        <circle cx="258" cy="228" r="2.4" />
        <circle cx="235" cy="230" r="2" />
      </g>

      <path
        d="M78 268c2-38 20-56 40-63l8 5c14 8 32 8 46 0l8-5c20 7 38 25 40 63z"
        fill="url(#coatGrad)"
        stroke="#e2e8f0"
        strokeWidth="1.5"
      />
      <path d="M118 208l14 10 18-6 18 6 14-10-8 22h-48z" fill="url(#scrubGrad)" />

      <rect x="138" y="150" width="24" height="30" rx="10" fill="#f4b183" />

      <ellipse cx="150" cy="120" rx="40" ry="42" fill="#fbc999" />

      <path
        d="M110 118c-3-30 16-48 40-48s43 18 40 48c-6-6-10-16-12-24-8 10-22 16-38 16-6 0-11 4-13 10-6-1-13-2-17-2z"
        fill="#1f2937"
      />

      <g stroke="#1f2937" strokeWidth="3" fill="none">
        <circle cx="134" cy="122" r="13" fill="white" fillOpacity="0.5" />
        <circle cx="168" cy="122" r="13" fill="white" fillOpacity="0.5" />
        <path d="M147 122h8" />
        <path d="M121 120l-8-2" />
        <path d="M181 120l8-2" />
      </g>

      <circle cx="134" cy="123" r="2.4" fill="#1f2937" />
      <circle cx="168" cy="123" r="2.4" fill="#1f2937" />
      <path d="M142 142c4 5 12 5 16 0" stroke="#1f2937" strokeWidth="2.5" fill="none" strokeLinecap="round" />

      <path
        d="M124 214c-4 22 4 38 22 38 14 0 20-10 20-22"
        stroke="#0b8a5e"
        strokeWidth="4.5"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="166" cy="230" r="8" fill="#0b8a5e" />
      <circle cx="124" cy="214" r="4" fill="#0b8a5e" />

      <path d="M92 250c14-10 34-14 58-14s44 4 58 14l-6 16c-16-8-34-12-52-12s-36 4-52 12z" fill="url(#coatGrad)" stroke="#e2e8f0" strokeWidth="1.5" />
    </svg>
  )
}
