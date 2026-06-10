import { motion } from "motion/react";
import { Phone, MapPin, MessageCircle, Car } from "lucide-react";
import { useI18n } from "../lib/i18n";
import { SITE } from "../lib/site";

export function FloatingActions() {
  const { t } = useI18n();
  const actions = [
    { icon: Phone, label: t.fab.call, href: `tel:${SITE.phoneRaw}`, cls: "bg-primary text-primary-foreground" },
    { icon: MessageCircle, label: t.fab.whatsapp, href: SITE.whatsapp, cls: "bg-[#25D366] text-white" },
    { icon: MapPin, label: t.fab.directions, href: SITE.directionsUrl, cls: "bg-card text-primary border border-border" },
    { icon: Car, label: t.fab.trial, href: "#contact", cls: "bg-accent text-accent-foreground" },
  ];

  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-2.5">
      {actions.map((a, i) => (
        <motion.a
          key={a.label}
          href={a.href}
          target={a.href.startsWith("http") ? "_blank" : undefined}
          rel="noreferrer"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 + i * 0.08 }}
          whileHover={{ scale: 1.05 }}
          className={`group flex items-center gap-2 rounded-full px-3.5 py-3 shadow-elegant ${a.cls}`}
          aria-label={a.label}
        >
          <a.icon className="h-5 w-5" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-300 group-hover:max-w-[120px] group-hover:opacity-100">
            {a.label}
          </span>
        </motion.a>
      ))}
    </div>
  );
}
