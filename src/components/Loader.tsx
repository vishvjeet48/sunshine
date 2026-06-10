import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Car } from "lucide-react";
import { AnimatedLogoMark } from "./Logo";
import { useI18n } from "../lib/i18n";

export function Loader({ onDone }: { onDone: () => void }) {
  const { t, lang } = useI18n();
  const tr = (t.loader ?? { name: "Sunshine Motor Driving School", tagline: "" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setCount((c) => {
        if (c >= 100) {
          clearInterval(id);
          setTimeout(onDone, 450);
          return 100;
        }
        return Math.min(100, c + 2);
      });
    }, 40);
    return () => clearInterval(id);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex flex-col items-center px-6 text-center">
        <AnimatedLogoMark />

        <motion.h1
          className="mt-5 text-2xl font-extrabold text-primary sm:text-3xl"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          {tr.name}
        </motion.h1>
        <motion.p
          className="mt-2 max-w-md text-sm text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          {tr.tagline ||
            (lang === "mr"
              ? "तुमच्या सुरक्षित ड्रायव्हिंग प्रवासाची सुरुवात"
              : "Your Journey Towards Safe Driving Begins")}
        </motion.p>

        {/* Road + driving car */}
        <div className="relative mt-10 h-12 w-[min(80vw,420px)]">
          <div className="absolute bottom-0 h-1.5 w-full rounded-full bg-primary/15" />
          <motion.div
            className="absolute bottom-[3px] h-0.5 rounded-full road-dashes opacity-70"
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-1.5 text-primary"
            initial={{ left: "-8%" }}
            animate={{ left: `${Math.min(92, count * 0.92)}%` }}
            transition={{ ease: "linear", duration: 0.1 }}
          >
            <Car className="h-7 w-7" strokeWidth={2.2} />
          </motion.div>
        </div>

        <div className="mt-6 flex items-baseline gap-1 text-primary">
          <span className="text-4xl font-extrabold tabular-nums">{count}</span>
          <span className="text-lg font-bold">%</span>
        </div>
      </div>
    </motion.div>
  );
}
