import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Logo } from "./Logo";
import { useI18n, type Lang } from "../lib/i18n";
import heroHighway from "../assets/hero-highway.jpg";

export function LanguageSelect({ onSelect }: { onSelect: (l: Lang) => void }) {
  const { setLang } = useI18n();

  const choose = (l: Lang) => {
    setLang(l);
    onSelect(l);
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center overflow-hidden">
      <img
        src={heroHighway}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-white/90 via-white/80 to-primary/20 backdrop-blur-[2px]" />

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative mx-4 w-full max-w-2xl rounded-3xl border border-white/60 bg-white/85 p-7 shadow-elegant backdrop-blur-xl sm:p-10"
      >
        <div className="flex justify-center">
          <Logo />
        </div>

        <div className="mt-6 text-center">
          <h2 className="text-2xl font-extrabold text-primary sm:text-3xl">
            आपली भाषा निवडा
          </h2>
          <p className="mt-1 text-base font-semibold text-muted-foreground">
            Choose Your Language
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {[
            {
              lang: "mr" as Lang,
              flag: "🇮🇳",
              title: "मराठी",
              desc: "वेबसाइट पूर्णपणे मराठीत पाहा",
              btn: "मराठीत सुरू करा",
            },
            {
              lang: "en" as Lang,
              flag: "🇬🇧",
              title: "English",
              desc: "View the entire website in English",
              btn: "Continue in English",
            },
          ].map((c) => (
            <motion.button
              key={c.lang}
              onClick={() => choose(c.lang)}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="group flex flex-col items-start rounded-2xl border border-border bg-card p-5 text-left shadow-soft transition-colors hover:border-primary/40"
            >
              <span className="text-3xl">{c.flag}</span>
              <span className="mt-3 text-xl font-bold text-foreground">{c.title}</span>
              <span className="mt-1 text-sm text-muted-foreground">{c.desc}</span>
              <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform group-hover:gap-3">
                {c.btn}
                <ArrowRight className="h-4 w-4" />
              </span>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
