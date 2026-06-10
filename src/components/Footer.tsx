import { Phone, MapPin, Clock, Globe, Mail, Share2, ArrowRight } from "lucide-react";
import { Logo } from "./Logo";
import { useI18n } from "../lib/i18n";
import { SITE } from "../lib/site";

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="relative overflow-hidden bg-[#0F172A]">
      {/* road-stripe top accent */}
      {[8, 18, 28, 38, 48, 58, 68, 78, 88].map((p) => (
        <div
          key={p}
          className="pointer-events-none absolute top-0 h-1 opacity-[0.18]"
          style={{
            left: `${p}%`,
            width: 48,
            background: "#F5C518",
            transform: "skewX(-20deg)",
          }}
        />
      ))}

      <div className="container-px grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">

        {/* brand */}
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
            {t.footer.tagline}
          </p>
          <div className="mt-6 flex gap-2">
            {[Globe, Mail, Share2].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/6 text-white/60 transition-all hover:border-[#F5C518]/40 hover:bg-[#F5C518]/10 hover:text-[#F5C518]"
                aria-label="Social"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* quick links */}
        <div>
          <h4 className="text-[11px] font-bold uppercase tracking-widest text-[#F5C518]">
            {t.footer.quickLinks}
          </h4>
          <ul className="mt-5 space-y-2.5">
            {[
              { h: "#about", l: t.nav.about },
              { h: "#courses", l: t.nav.courses },
              { h: "#mcq", l: t.nav.mcq },
              { h: "#gallery", l: t.nav.gallery },
              { h: "#reviews", l: t.nav.reviews },
            ].map((x) => (
              <li key={x.h}>
                <a
                  href={x.h}
                  className="group inline-flex items-center gap-1.5 text-sm text-white/55 transition-colors hover:text-white"
                >
                  <ArrowRight className="h-3 w-3 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0 text-[#F5C518]" />
                  {x.l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* courses */}
        <div>
          <h4 className="text-[11px] font-bold uppercase tracking-widest text-[#F5C518]">
            {t.footer.courses}
          </h4>
          <ul className="mt-5 space-y-2.5">
            {t.courses.items.slice(0, 5).map((c) => (
              <li key={c.t}>
                <a
                  href="#courses"
                  className="group inline-flex items-center gap-1.5 text-sm text-white/55 transition-colors hover:text-white"
                >
                  <ArrowRight className="h-3 w-3 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0 text-[#F5C518]" />
                  {c.t}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* contact */}
        <div>
          <h4 className="text-[11px] font-bold uppercase tracking-widest text-[#F5C518]">
            {t.footer.contact}
          </h4>
          <ul className="mt-5 space-y-4">
            <li className="flex gap-3 text-sm text-white/55">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C518]" />
              <span className="leading-relaxed">{t.location.address}</span>
            </li>
            <li className="flex gap-3 text-sm">
              <Phone className="h-4 w-4 shrink-0 text-[#F5C518]" />
              <a
                href={`tel:${SITE.phoneRaw}`}
                className="text-white/55 transition-colors hover:text-white"
              >
                {t.location.phone}
              </a>
            </li>
            <li className="flex gap-3 text-sm text-white/55">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C518]" />
              <span className="leading-relaxed">
                {t.footer.hours}
                <br />
                <span className="text-white/80 font-semibold">{t.footer.hoursValue}</span>
              </span>
            </li>
          </ul>

          {/* CTA */}
          <a
            href="#contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#1B4FD8] px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-[#1B4FD8]/20 transition-all hover:scale-105 hover:shadow-xl"
          >
            Enroll Now <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* bottom bar */}
      <div className="border-t border-white/8">
        <div className="container-px flex flex-col items-center justify-between gap-3 py-5 sm:flex-row">
          <p className="text-xs text-white/35">
            © {new Date().getFullYear()} {t.location.name}. {t.footer.rights}
          </p>
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F5C518]" />
            <span className="text-xs text-white/35">Pune, Maharashtra</span>
          </div>
        </div>
      </div>
    </footer>
  );
}