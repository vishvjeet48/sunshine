import { Phone, MapPin, Clock, Globe, Mail, Share2 } from "lucide-react";
import { Logo } from "./Logo";
import { useI18n } from "../lib/i18n";
import { SITE } from "../lib/site";

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="relative overflow-hidden bg-primary text-primary-foreground">
      <div className="absolute inset-x-0 top-0 h-1 road-dashes opacity-40" />
      <div className="container-px grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm text-primary-foreground/70">
            {t.footer.tagline}
          </p>
          <div className="mt-5 flex gap-2">
            {[Globe, Mail, Share2].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-accent hover:text-accent-foreground"
                aria-label="Social"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-accent">
            {t.footer.quickLinks}
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-primary-foreground/75">
            {[
              { h: "#about", l: t.nav.about },
              { h: "#courses", l: t.nav.courses },
              { h: "#mcq", l: t.nav.mcq },
              { h: "#gallery", l: t.nav.gallery },
              { h: "#reviews", l: t.nav.reviews },
            ].map((x) => (
              <li key={x.h}>
                <a href={x.h} className="hover:text-accent">
                  {x.l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-accent">
            {t.footer.courses}
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-primary-foreground/75">
            {t.courses.items.slice(0, 5).map((c) => (
              <li key={c.t}>
                <a href="#courses" className="hover:text-accent">
                  {c.t}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-accent">
            {t.footer.contact}
          </h4>
          <ul className="mt-4 space-y-3 text-sm text-primary-foreground/75">
            <li className="flex gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>{t.location.address}</span>
            </li>
            <li className="flex gap-2">
              <Phone className="h-4 w-4 shrink-0 text-accent" />
              <a href={`tel:${SITE.phoneRaw}`} className="hover:text-accent">
                {t.location.phone}
              </a>
            </li>
            <li className="flex gap-2">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>
                {t.footer.hours}
                <br />
                {t.footer.hoursValue}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs text-primary-foreground/60">
        © {new Date().getFullYear()} {t.location.name}. {t.footer.rights}
      </div>
    </footer>
  );
}
