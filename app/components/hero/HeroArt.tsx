import { metrics } from "@/data/content";

const chip = "absolute rounded-md border border-white/70 bg-white/75 px-3 py-1.5 text-xs shadow-md backdrop-blur";

export default function HeroArt() {
  return (
    <div className="relative min-h-[460px] overflow-hidden bg-linear-to-br from-[#cfc3ad] via-[#efe6d4] to-[#c9bba3]">
      <svg viewBox="0 0 200 260" aria-hidden className="absolute bottom-24 left-1/2 h-72 -translate-x-1/2 drop-shadow-2xl">
        <path d="M95 5C110 70 190 100 180 175C172 235 120 255 90 250C20 240 5 170 45 120C70 90 100 70 95 5Z" fill="#e9c98f" opacity=".85" />
        <path d="M90 60C95 110 155 135 150 190C145 235 110 252 90 250C40 240 30 195 50 160C70 130 95 110 90 60Z" fill="#f6ead0" />
        <path d="M70 130C80 170 135 180 125 220C115 255 60 255 45 225C30 190 65 175 70 130Z" fill="#8fb598" opacity=".85" />
      </svg>
      <div className="absolute bottom-0 left-1/2 h-24 w-3/5 -translate-x-1/2 bg-linear-to-b from-[#f4ecdc] to-[#d8ccb4] shadow-2xl" />
      <span className={`${chip} right-8 top-28`}>{metrics.roas} ROAS</span>
      <span className={`${chip} left-8 top-1/2`}>Production by King15</span>
      <span className={`${chip} bottom-28 right-6`}>7-stage growth engine</span>
    </div>
  );
}
