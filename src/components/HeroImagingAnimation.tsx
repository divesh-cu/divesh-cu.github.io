import { Icon } from '@/components/Icon';

const scanCards = [
  { className: 'hero-scan-card--one', x: 38, y: 118 },
  { className: 'hero-scan-card--two', x: 502, y: 98 },
  { className: 'hero-scan-card--three', x: 26, y: 342 },
  { className: 'hero-scan-card--four', x: 512, y: 326 },
  { className: 'hero-scan-card--five', x: 100, y: 440 },
  { className: 'hero-scan-card--six', x: 456, y: 438 },
];

export function HeroImagingAnimation() {
  return (
    <div
      role="img"
      aria-label="Illustrative radiology animation showing imaging studies connected to AI-assisted analysis and expert review"
      className="hero-imaging-scene relative isolate aspect-[4/3] w-full overflow-hidden rounded-[2rem] border border-blue-200/20 shadow-lift"
    >
      <div aria-hidden="true" className="absolute inset-0">
        <svg
          viewBox="0 0 640 560"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          <defs>
            <radialGradient id="imaging-core" cx="50%" cy="47%" r="52%">
              <stop offset="0%" stopColor="#2781d4" stopOpacity=".4" />
              <stop offset="100%" stopColor="#071326" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="imaging-layer" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#73c9ff" stopOpacity=".5" />
              <stop offset="100%" stopColor="#1773c6" stopOpacity=".12" />
            </linearGradient>
            <linearGradient id="imaging-line" x1="0" x2="1">
              <stop offset="0%" stopColor="#1286ed" stopOpacity=".1" />
              <stop offset="50%" stopColor="#6fd7ff" stopOpacity=".9" />
              <stop offset="100%" stopColor="#1286ed" stopOpacity=".1" />
            </linearGradient>
          </defs>

          <ellipse cx="320" cy="270" rx="270" ry="240" fill="url(#imaging-core)" />

          <g fill="none" stroke="url(#imaging-line)" strokeWidth="1.5">
            <path className="hero-network-line" d="M320 278C260 248 208 192 82 164" />
            <path className="hero-network-line" d="M320 278C380 238 430 170 548 144" />
            <path className="hero-network-line" d="M320 286C236 300 154 340 70 385" />
            <path className="hero-network-line" d="M320 286C390 300 474 340 568 369" />
            <path className="hero-network-line" d="M320 298C260 365 208 418 146 478" />
            <path className="hero-network-line" d="M320 298C385 366 430 422 506 476" />
          </g>

          <g className="hero-scan-stack">
            <polygon points="320,154 444,211 320,270 196,211" fill="url(#imaging-layer)" stroke="#9bdcff" strokeOpacity=".8" />
            <polygon points="196,211 320,270 320,284 196,225" fill="#1466aa" fillOpacity=".42" stroke="#62bfff" strokeOpacity=".42" />
            <polygon points="444,211 320,270 320,284 444,225" fill="#0b477e" fillOpacity=".62" stroke="#62bfff" strokeOpacity=".42" />

            <polygon points="320,194 432,246 320,300 208,246" fill="url(#imaging-layer)" fillOpacity=".66" stroke="#85d2ff" strokeOpacity=".7" />
            <polygon points="208,246 320,300 320,313 208,260" fill="#12558e" fillOpacity=".5" stroke="#62bfff" strokeOpacity=".32" />
            <polygon points="432,246 320,300 320,313 432,260" fill="#0b3f70" fillOpacity=".66" stroke="#62bfff" strokeOpacity=".32" />

            <polygon points="320,234 421,283 320,332 219,283" fill="url(#imaging-layer)" fillOpacity=".52" stroke="#76caff" strokeOpacity=".62" />
            <polygon points="219,283 320,332 320,345 219,296" fill="#104b7e" fillOpacity=".52" stroke="#62bfff" strokeOpacity=".28" />
            <polygon points="421,283 320,332 320,345 421,296" fill="#092f58" fillOpacity=".68" stroke="#62bfff" strokeOpacity=".28" />

            <path d="M246 211h148M270 222h100M235 246h170M258 260h124M246 283h148M268 297h104" stroke="#c0ebff" strokeOpacity=".22" />
            <circle className="hero-scan-glow" cx="320" cy="235" r="7" fill="#b9edff" />
          </g>

          {scanCards.map((card) => (
            <g key={card.className} className={`hero-scan-card ${card.className}`} transform={`translate(${card.x} ${card.y})`}>
              <rect width="92" height="106" rx="9" fill="#0a1a2d" fillOpacity=".92" stroke="#68bfff" strokeOpacity=".42" />
              <rect x="7" y="7" width="78" height="92" rx="5" fill="#17283c" />
              <path d="M46 20v17m-12-10c-9 5-13 18-11 34l7 15c2 4 7 3 8-1l6-20m2-28c9 5 13 18 11 34l-7 15c-2 4-7 3-8-1l-6-20" fill="#9fc9e7" fillOpacity=".16" stroke="#b9ddf5" strokeOpacity=".62" strokeWidth="1.4" />
              <path d="M24 50c7 5 13 5 22 0m0 0c8 5 15 5 22 0" fill="none" stroke="#77c8fb" strokeOpacity=".44" strokeWidth="1" />
              <circle cx="46" cy="48" r="27" fill="none" stroke="#61b8ef" strokeOpacity=".18" />
            </g>
          ))}
        </svg>
      </div>

      <div className="absolute left-5 right-5 top-5 flex items-center justify-between gap-3 sm:left-7 sm:right-7 sm:top-7">
        <span className="inline-flex items-center gap-2 rounded-full border border-blue-100/20 bg-[#08172b]/70 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-blue-100 backdrop-blur-md sm:text-xs">
          <Icon name="bi-stars" className="text-blue-300" />
          Radiology intelligence
        </span>
        <span className="rounded-full border border-white/15 bg-[#08172b]/55 px-3 py-2 text-[10px] font-medium text-white/75 backdrop-blur-md sm:text-[11px]">
          Illustrative visualization
        </span>
      </div>

      <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/15 bg-[#08172b]/80 p-4 text-white shadow-card backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-7 sm:p-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-blue-200 sm:text-xs">
          Imaging workflow
        </p>
        <ol className="mt-3 grid grid-cols-3 gap-2 sm:mt-4 sm:gap-3">
          {['Study received', 'AI-assisted analysis', 'Radiologist review'].map(
            (step, index) => (
              <li key={step} className="min-w-0 border-l border-blue-200/50 pl-2 sm:pl-3">
                <span className="block text-[9px] font-semibold tracking-wider text-blue-200 sm:text-[10px]">
                  0{index + 1}
                </span>
                <span className="mt-1 block text-[10px] font-medium leading-tight text-white sm:text-xs">
                  {step}
                </span>
              </li>
            ),
          )}
        </ol>
      </div>
    </div>
  );
}
