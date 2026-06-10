import { motion } from "motion/react";
import logoSvg from "../assets/logosun.svg";

/* ─── Logo ───────────────────────────────────────────────────────────────── */
export function Logo({
  className = "",
  withText = true,
  light = false,
}: {
  className?: string;
  withText?: boolean;
  light?: boolean;
}) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <img
        src={logoSvg}
        alt="Sunshine Motor Driving School"
        className="h-10 w-10 shrink-0"
        width={40}
        height={40}
      />
      {withText && (
        <span className="flex flex-col leading-none">
          <span
            className={`text-[15px] font-extrabold tracking-tight ${
              light ? "text-white" : "text-[#1B4FD8]"
            }`}
          >
            Sunshine
          </span>
          <span
            className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${
              light ? "text-white/70" : "text-[#64748B]"
            }`}
          >
            Motor Driving School
          </span>
        </span>
      )}
    </div>
  );
}

/* ─── AnimatedLogoMark ───────────────────────────────────────────────────── */
export function AnimatedLogoMark() {
  return (
    <motion.img
      src={logoSvg}
      alt="Sunshine Motor Driving School"
      className="h-28 w-28"
      width={112}
      height={112}
      initial={{ opacity: 0, scale: 0.7, rotate: -15 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
    />
  );
}