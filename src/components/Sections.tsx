import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useInView, AnimatePresence } from "motion/react";
import {
  CalendarCheck, Phone, MessageCircle, MapPin, ListChecks, FileText,
  ShieldCheck, Clock, Award, GraduationCap, Car, Users, UserCheck, Settings2,
  ArrowRight, Star, Search, ChevronDown, Quote, BadgeCheck, Bus, Bike, CheckCircle2,
} from "lucide-react";
import { useI18n } from "../lib/i18n";
import { SITE } from "../lib/site";
import { Reveal } from "./ui-bits";
import officeImg from "../assets/office.jpg";
import instructorImg from "../assets/instructor.jpg";
import carImg from "../assets/car.jpg";

/* ─── design tokens ──────────────────────────────────────────────────────────
   Primary blue  : #1B4FD8
   Steel blue    : #3B6BF5
   Soft blue bg  : #EEF3FF
   Section tint  : #F5F8FF
   Yellow accent : #F5C518  (used sparingly)
   Foreground    : #0F172A
   Muted         : #64748B
   Border        : #DBEAFE
────────────────────────────────────────────────────────────────────────────── */

/* ─── shared micro-components ────────────────────────────────────────────── */
function Pill({ children, yellow }: { children: React.ReactNode; yellow?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-widest ${
        yellow
          ? "bg-[#F5C518]/15 text-[#9A7A00]"
          : "bg-[#EEF3FF] text-[#1B4FD8]"
      }`}
    >
      {children}
    </span>
  );
}

function BlueDot() {
  return <span className="h-1.5 w-1.5 rounded-full bg-[#F5C518] inline-block" />;
}

/* ─── HERO ───────────────────────────────────────────────────────────────── */
export function Hero() {
  const { t } = useI18n();
  return (
    <section id="home" className="relative overflow-hidden bg-white pt-24 pb-0 sm:pt-28">
      {/* diagonal blue slab — the signature element */}
      <div
        className="pointer-events-none absolute right-0 top-0 h-full w-[55%] origin-top-right"
        style={{
          background: "linear-gradient(135deg, #1B4FD8 0%, #3B6BF5 100%)",
          clipPath: "polygon(12% 0, 100% 0, 100% 100%, 0% 100%)",
        }}
      />
      {/* faint road-stripe lines on slab */}
      {[20, 40, 60, 80].map((p) => (
        <div
          key={p}
          className="pointer-events-none absolute top-0 h-full opacity-[0.06]"
          style={{
            right: `${p}%`,
            width: 2,
            background: "#fff",
            transform: "skewX(-12deg)",
          }}
        />
      ))}

      <div className="container-px relative grid min-h-[88vh] items-center gap-0 lg:grid-cols-2">
        {/* left — text */}
        <div className="py-16 pr-8 lg:py-20">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <Pill>
              <BlueDot />
              {t.hero.badge}
            </Pill>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-5 font-[Plus_Jakarta_Sans] text-4xl font-extrabold leading-[1.1] tracking-tight text-[#0F172A] sm:text-5xl xl:text-6xl"
          >
            {t.hero.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 }}
            className="mt-5 max-w-md text-[17px] leading-relaxed text-[#475569]"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.27 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#1B4FD8] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#1B4FD8]/30 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#1B4FD8]/40"
            >
              {t.hero.enroll} <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#1B4FD8]/20 bg-white px-7 py-3.5 text-sm font-bold text-[#1B4FD8] transition-all hover:border-[#1B4FD8]/50 hover:bg-[#EEF3FF]"
            >
              {t.hero.consult}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-8 flex flex-wrap gap-x-5 gap-y-2.5"
          >
            {t.hero.badges.map((b) => (
              <span key={b} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F172A]/75">
                <CheckCircle2 className="h-4 w-4 text-[#1B4FD8]" /> {b}
              </span>
            ))}
          </motion.div>
        </div>

        {/* right — car image on slab */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.25, type: "spring", stiffness: 80 }}
          className="relative hidden items-end justify-center lg:flex"
        >
          {/* pass rate badge */}
          <div className="absolute left-4 top-12 z-10 rounded-2xl bg-[#F5C518] px-5 py-3 shadow-xl">
            <p className="font-[Plus_Jakarta_Sans] text-3xl font-extrabold text-[#0F172A]">98%</p>
            <p className="text-xs font-bold text-[#0F172A]/70">Pass Rate</p>
          </div>

          <img
            src={carImg}
            alt="Driving school car"
            className="relative z-0 h-[78vh] w-full object-cover object-bottom"
            style={{ maskImage: "linear-gradient(to top, transparent 0%, black 18%)" }}
            width={960}
            height={720}
          />
        </motion.div>
      </div>
    </section>
  );
}

/* ─── QUICK ACTIONS ──────────────────────────────────────────────────────── */
export function QuickActions() {
  const { t } = useI18n();
  const icons = [CalendarCheck, Phone, MessageCircle, MapPin, ListChecks, FileText];
  const hrefs = ["#contact", `tel:${SITE.phoneRaw}`, SITE.whatsapp, SITE.directionsUrl, "/mcq", "#contact"];
  return (
    <section className="bg-[#F5F8FF] py-10">
      <div className="container-px">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {t.quick.items.map((item, i) => {
            const Icon = icons[i];
            const href = hrefs[i];
            const inner = (
              <>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF3FF] text-[#1B4FD8] transition-colors group-hover:bg-[#1B4FD8] group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="mt-3 block text-sm font-bold text-[#0F172A]">{item.t}</span>
                <span className="text-xs text-[#64748B]">{item.d}</span>
              </>
            );
            const cls =
              "group block rounded-2xl border border-[#DBEAFE] bg-white p-4 shadow-sm transition-all hover:-translate-y-1 hover:border-[#1B4FD8]/40 hover:shadow-md";
            return (
              <Reveal key={item.t} delay={i * 0.05}>
                {href === "/mcq" ? (
                  <Link to="/mcq" className={cls}>{inner}</Link>
                ) : (
                  <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className={cls}>{inner}</a>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── ABOUT ──────────────────────────────────────────────────────────────── */
export function About() {
  const { t } = useI18n();
  const icons = [Award, ShieldCheck, GraduationCap, BadgeCheck];
  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <div className="container-px">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* image with decorative frame */}
          <Reveal>
            <div className="relative">
              <div className="absolute -left-4 -top-4 h-full w-full rounded-3xl border-2 border-[#1B4FD8]/15" />
              <div className="absolute -bottom-4 -right-4 h-32 w-32 rounded-full bg-[#F5C518]/20" />
              <div className="relative overflow-hidden rounded-3xl shadow-2xl shadow-[#1B4FD8]/10">
                <img
                  src={officeImg}
                  alt="Sunshine office"
                  className="w-full object-cover"
                  loading="lazy"
                  width={1280}
                  height={960}
                />
              </div>
            </div>
          </Reveal>

          <div>
            <Pill><BlueDot />{t.about.tag}</Pill>
            <h2 className="mt-4 font-[Plus_Jakarta_Sans] text-3xl font-extrabold leading-tight text-[#0F172A] sm:text-4xl">
              {t.about.title}
            </h2>
            <Reveal delay={0.1}>
              <p className="mt-4 text-[15px] leading-relaxed text-[#64748B]">{t.about.body}</p>
            </Reveal>
            <div className="mt-7 grid grid-cols-2 gap-4">
              {t.about.points.map((p, i) => {
                const Icon = icons[i];
                return (
                  <Reveal key={p.t} delay={0.12 + i * 0.06}>
                    <div className="group rounded-2xl border border-[#DBEAFE] bg-[#F5F8FF] p-4 transition-all hover:border-[#1B4FD8]/40 hover:bg-white hover:shadow-md">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1B4FD8]/10 text-[#1B4FD8] group-hover:bg-[#1B4FD8] group-hover:text-white transition-colors">
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                      <p className="mt-3 text-sm font-bold text-[#0F172A]">{p.t}</p>
                      <p className="text-xs text-[#64748B]">{p.d}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── WHY CHOOSE ──────────────────────────────────────────────────────────── */
export function WhyChoose() {
  const { t } = useI18n();
  const icons = [GraduationCap, Car, UserCheck, Clock, Users, ShieldCheck];
  return (
    <section className="bg-[#1B4FD8] py-20 lg:py-28">
      <div className="container-px">
        <div className="text-center">
          <Pill yellow><BlueDot />{t.why.tag}</Pill>
          <h2 className="mt-4 font-[Plus_Jakarta_Sans] text-3xl font-extrabold text-white sm:text-4xl">
            {t.why.title}
          </h2>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.why.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={item.t} delay={i * 0.06}>
                <div className="group h-full rounded-2xl border border-white/10 bg-white/8 p-6 backdrop-blur-sm transition-all hover:-translate-y-1 hover:border-[#F5C518]/40 hover:bg-white/12">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#F5C518] transition-colors group-hover:bg-[#F5C518] group-hover:text-[#0F172A]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-white">{item.t}</h3>
                  <p className="mt-1.5 text-sm text-white/65">{item.d}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── JOURNEY ────────────────────────────────────────────────────────────── */
export function Journey() {
  const { t } = useI18n();
  return (
    <section id="process" className="bg-white py-20 lg:py-28">
      <div className="container-px">
        <div className="text-center">
          <Pill><BlueDot />{t.journey.tag}</Pill>
          <h2 className="mt-4 font-[Plus_Jakarta_Sans] text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
            {t.journey.title}
          </h2>
        </div>
        <div className="relative mt-14">
          {/* connector line */}
          <div className="absolute left-6 top-6 hidden h-0.5 w-[calc(100%-3rem)] bg-[#DBEAFE] lg:block" />
          <div
            className="absolute left-6 top-6 hidden h-0.5 lg:block"
            style={{
              width: "calc(100% - 3rem)",
              backgroundImage: "repeating-linear-gradient(to right, #1B4FD8 0, #1B4FD8 16px, transparent 16px, transparent 28px)",
              opacity: 0.35,
            }}
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-7">
            {t.journey.steps.map((s, i) => (
              <Reveal key={s} delay={i * 0.07}>
                <div className="relative flex flex-col items-center text-center">
                  <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-[#1B4FD8] text-sm font-extrabold text-white shadow-lg shadow-[#1B4FD8]/30">
                    {i + 1}
                  </span>
                  <p className="mt-3.5 text-xs font-semibold text-[#0F172A]/80">{s}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── COURSES ────────────────────────────────────────────────────────────── */
export function Courses() {
  const { t } = useI18n();
  const icons = [Car, Settings2, MapPin, RotateIcon, UserCheck, Users, GraduationCap];
  return (
    <section id="courses" className="bg-[#F5F8FF] py-20 lg:py-28">
      <div className="container-px">
        <div className="text-center">
          <Pill><BlueDot />{t.courses.tag}</Pill>
          <h2 className="mt-4 font-[Plus_Jakarta_Sans] text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
            {t.courses.title}
          </h2>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.courses.items.map((c, i) => {
            const Icon = icons[i] ?? Car;
            const featured = i === 0;
            return (
              <Reveal key={c.t} delay={i * 0.06}>
                <div
                  className={`group flex h-full flex-col rounded-3xl p-6 transition-all hover:-translate-y-1.5 hover:shadow-xl ${
                    featured
                      ? "border-2 border-[#1B4FD8] bg-[#1B4FD8] text-white shadow-lg shadow-[#1B4FD8]/20"
                      : "border border-[#DBEAFE] bg-white shadow-sm hover:border-[#1B4FD8]/40"
                  }`}
                >
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${
                      featured
                        ? "bg-white/15 text-[#F5C518] group-hover:bg-white/25"
                        : "bg-[#EEF3FF] text-[#1B4FD8] group-hover:bg-[#1B4FD8] group-hover:text-white"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className={`mt-4 text-base font-bold ${featured ? "text-white" : "text-[#0F172A]"}`}>{c.t}</h3>
                  <p className={`mt-1.5 flex-1 text-sm ${featured ? "text-white/70" : "text-[#64748B]"}`}>{c.d}</p>
                  <a
                    href="#contact"
                    className={`mt-5 inline-flex items-center gap-1.5 text-sm font-bold transition-all group-hover:gap-2.5 ${
                      featured ? "text-[#F5C518]" : "text-[#1B4FD8]"
                    }`}
                  >
                    {t.courses.enroll} <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
function RotateIcon(props: { className?: string }) {
  return <Clock {...props} />;
}

/* ─── VEHICLES ───────────────────────────────────────────────────────────── */
export function Vehicles() {
  const { t } = useI18n();
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container-px">
        <div className="text-center">
          <Pill><BlueDot />{t.vehicles.tag}</Pill>
          <h2 className="mt-4 font-[Plus_Jakarta_Sans] text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
            {t.vehicles.title}
          </h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {t.vehicles.items.map((v, i) => (
            <Reveal key={v.t} delay={i * 0.07}>
              <div className="group overflow-hidden rounded-3xl border border-[#DBEAFE] bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-[#1B4FD8]/10">
                <div className="relative overflow-hidden">
                  <img
                    src={carImg}
                    alt={v.t}
                    className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    width={960}
                    height={720}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/40 to-transparent" />
                  <span className="absolute bottom-3 right-3 rounded-full bg-[#F5C518] px-3 py-1 text-xs font-bold text-[#0F172A]">
                    {v.type}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-[#0F172A]">{v.t}</h3>
                  <p className="mt-1 text-sm text-[#64748B]">{v.f}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── INSTRUCTORS ─────────────────────────────────────────────────────────── */
export function Instructors() {
  const { t } = useI18n();
  return (
    <section className="bg-[#F5F8FF] py-20 lg:py-28">
      <div className="container-px">
        <div className="text-center">
          <Pill><BlueDot />{t.instructors.tag}</Pill>
          <h2 className="mt-4 font-[Plus_Jakarta_Sans] text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
            {t.instructors.title}
          </h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {t.instructors.items.map((ins, i) => (
            <Reveal key={ins.n} delay={i * 0.07}>
              <div className="group overflow-hidden rounded-3xl border border-[#DBEAFE] bg-white shadow-sm transition-all hover:shadow-xl hover:shadow-[#1B4FD8]/10">
                <div className="relative overflow-hidden">
                  <img
                    src={instructorImg}
                    alt={ins.n}
                    className="h-60 w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    width={800}
                    height={800}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1B4FD8]/70 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-[#0F172A]">{ins.n}</h3>
                  <p className="text-sm font-semibold text-[#1B4FD8]">{ins.e} {t.instructors.exp}</p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#64748B]">
                    <BadgeCheck className="h-3.5 w-3.5 text-[#F5C518]" />{ins.c}
                  </p>
                  <p className="mt-1 text-xs text-[#64748B]">{ins.l}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── MCQ TEASER ──────────────────────────────────────────────────────────── */
export function MCQTeaser() {
  const { t } = useI18n();
  return (
    <section id="mcq" className="bg-white py-20 lg:py-28">
      <div className="container-px">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-[#0F172A] p-8 shadow-2xl sm:p-12">
            {/* road-stripe accent top-right */}
            {[0, 1, 2, 3].map((k) => (
              <div
                key={k}
                className="pointer-events-none absolute right-0 top-0 h-full opacity-[0.04]"
                style={{
                  right: `${k * 6}%`,
                  width: 40,
                  background: "white",
                  transform: "skewX(-14deg)",
                }}
              />
            ))}
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#1B4FD8]/30 blur-3xl" />
            <div className="absolute -bottom-12 left-1/2 h-48 w-48 rounded-full bg-[#F5C518]/15 blur-3xl" />

            <div className="relative grid items-center gap-10 lg:grid-cols-2">
              <div>
                <Pill yellow><BlueDot />{t.mcq.tag}</Pill>
                <h2 className="mt-4 font-[Plus_Jakarta_Sans] text-3xl font-extrabold text-white sm:text-4xl">
                  {t.mcq.title}
                </h2>
                <p className="mt-3 max-w-md text-sm text-white/60">{t.mcq.subtitle}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {t.mcq.categories.map((c) => (
                    <span key={c} className="rounded-full border border-white/10 bg-white/8 px-3 py-1 text-xs font-semibold text-white/70">
                      {c}
                    </span>
                  ))}
                </div>
                <Link
                  to="/mcq"
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#F5C518] px-7 py-3.5 text-sm font-bold text-[#0F172A] transition-all hover:scale-105 hover:shadow-lg hover:shadow-[#F5C518]/30"
                >
                  {t.mcq.open} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { n: "200+", l: t.mcq.question },
                  { n: "2", l: "Languages" },
                  { n: "⏱", l: t.mcq.timer },
                  { n: "100%", l: "Free" },
                ].map((x) => (
                  <div key={x.l} className="rounded-2xl border border-white/8 bg-white/6 p-5 text-center backdrop-blur-sm">
                    <p className="font-[Plus_Jakarta_Sans] text-2xl font-extrabold text-[#F5C518]">{x.n}</p>
                    <p className="mt-1 text-xs text-white/50">{x.l}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── TRAFFIC SIGNS ──────────────────────────────────────────────────────── */
const SIGNS = [
  { emoji: "🛑", en: "Stop", mr: "थांबा", cat: 0 },
  { emoji: "⛔", en: "No Entry", mr: "प्रवेश बंद", cat: 0 },
  { emoji: "⬆️", en: "One Way", mr: "एकेरी मार्ग", cat: 0 },
  { emoji: "⚠️", en: "General Caution", mr: "सावधानता", cat: 1 },
  { emoji: "↩️", en: "Sharp Bend", mr: "तीव्र वळण", cat: 1 },
  { emoji: "🚸", en: "School Ahead", mr: "पुढे शाळा", cat: 1 },
  { emoji: "🅿️", en: "Parking", mr: "पार्किंग", cat: 2 },
  { emoji: "⛽", en: "Fuel Station", mr: "इंधन केंद्र", cat: 2 },
  { emoji: "🏥", en: "Hospital", mr: "रुग्णालय", cat: 2 },
];
export function TrafficSigns() {
  const { t, lang } = useI18n();
  const L = lang ?? "en";
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<number | null>(null);
  const cats = [t.signs.mandatory, t.signs.warning, t.signs.informational];
  const filtered = SIGNS.filter(
    (s) => (filter === null || s.cat === filter) && s[L].toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <section className="bg-[#F5F8FF] py-20 lg:py-28">
      <div className="container-px">
        <div className="text-center">
          <Pill><BlueDot />{t.signs.tag}</Pill>
          <h2 className="mt-4 font-[Plus_Jakarta_Sans] text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
            {t.signs.title}
          </h2>
        </div>
        <div className="mx-auto mt-8 flex max-w-md items-center gap-2 rounded-full border border-[#DBEAFE] bg-white px-4 py-2.5 shadow-sm">
          <Search className="h-4 w-4 text-[#64748B]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.signs.search}
            className="w-full bg-transparent text-sm text-[#0F172A] outline-none placeholder:text-[#94A3B8]"
          />
        </div>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <FilterBtn active={filter === null} onClick={() => setFilter(null)}>{t.signs.all}</FilterBtn>
          {cats.map((c, i) => (
            <FilterBtn key={c} active={filter === i} onClick={() => setFilter(i)}>{c}</FilterBtn>
          ))}
        </div>
        <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {filtered.map((s) => (
            <Reveal key={s.en}>
              <div className="rounded-2xl border border-[#DBEAFE] bg-white p-5 text-center shadow-sm transition-all hover:-translate-y-1 hover:border-[#1B4FD8]/30 hover:shadow-md">
                <span className="text-4xl">{s.emoji}</span>
                <p className="mt-3 text-sm font-bold text-[#0F172A]">{s[L]}</p>
                <p className="mt-0.5 text-xs text-[#64748B]">{cats[s.cat]}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
function FilterBtn({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-all ${
        active
          ? "bg-[#1B4FD8] text-white shadow-md shadow-[#1B4FD8]/20"
          : "border border-[#DBEAFE] bg-white text-[#64748B] hover:border-[#1B4FD8]/30 hover:text-[#1B4FD8]"
      }`}
    >
      {children}
    </button>
  );
}

/* ─── TIPS ────────────────────────────────────────────────────────────────── */
export function Tips() {
  const { t } = useI18n();
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container-px">
        <div className="text-center">
          <Pill><BlueDot />{t.tips.tag}</Pill>
          <h2 className="mt-4 font-[Plus_Jakarta_Sans] text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
            {t.tips.title}
          </h2>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.tips.items.map((tip, i) => (
            <Reveal key={tip.t} delay={i * 0.06}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#DBEAFE] bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-[#1B4FD8]/30 hover:shadow-xl hover:shadow-[#1B4FD8]/8">
                {/* number accent */}
                <span className="font-[Plus_Jakarta_Sans] text-[3.5rem] font-extrabold leading-none text-[#EEF3FF] transition-colors group-hover:text-[#DBEAFE]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="-mt-2 text-base font-bold text-[#0F172A]">{tip.t}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#64748B]">{tip.d}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#1B4FD8] transition-all group-hover:gap-3">
                  {t.tips.read} <ArrowRight className="h-4 w-4" />
                </span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── TESTIMONIALS ────────────────────────────────────────────────────────── */
export function Testimonials() {
  const { t } = useI18n();
  return (
    <section id="reviews" className="bg-[#F5F8FF] py-20 lg:py-28">
      <div className="container-px">
        <div className="text-center">
          <Pill><BlueDot />{t.testimonials.tag}</Pill>
          <h2 className="mt-4 font-[Plus_Jakarta_Sans] text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
            {t.testimonials.title}
          </h2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {t.testimonials.items.map((r, i) => (
            <Reveal key={r.n} delay={i * 0.08}>
              <div className="flex h-full flex-col rounded-3xl border border-[#DBEAFE] bg-white p-6 shadow-sm transition-all hover:shadow-lg hover:shadow-[#1B4FD8]/8">
                <Quote className="h-6 w-6 text-[#F5C518]" />
                <p className="mt-4 flex-1 text-sm leading-relaxed text-[#475569]">"{r.r}"</p>
                <div className="mt-5 flex items-center gap-3 border-t border-[#F0F6FF] pt-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1B4FD8] text-sm font-bold text-white">
                    {r.n.charAt(0)}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#0F172A]">{r.n}</p>
                    <p className="text-xs text-[#64748B]">{r.c}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── STUDENT WALL ───────────────────────────────────────────────────────── */
export function StudentWall() {
  const { t } = useI18n();
  const names = ["Vikram", "Pooja", "Sameer", "Neha", "Karan", "Asha"];
  return (
    <section id="gallery" className="bg-white py-20 lg:py-28">
      <div className="container-px">
        <div className="text-center">
          <Pill><BlueDot />{t.wall.tag}</Pill>
          <h2 className="mt-4 font-[Plus_Jakarta_Sans] text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
            {t.wall.title}
          </h2>
          <p className="mt-3 text-sm text-[#64748B]">{t.wall.subtitle}</p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {names.map((n, i) => (
            <Reveal key={n} delay={i * 0.05}>
              <div className="rounded-2xl border border-[#DBEAFE] bg-[#F5F8FF] p-4 text-center shadow-sm transition-all hover:-translate-y-1 hover:border-[#1B4FD8]/30 hover:shadow-md">
                <span
                  className="mx-auto flex h-16 w-16 items-center justify-center rounded-full text-xl font-extrabold text-white"
                  style={{ background: "linear-gradient(135deg, #1B4FD8, #3B6BF5)" }}
                >
                  {n.charAt(0)}
                </span>
                <p className="mt-3 text-sm font-bold text-[#0F172A]">{n}</p>
                <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-bold text-green-700">
                  <BadgeCheck className="h-3 w-3" />{t.wall.licensed}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── OFFICE ──────────────────────────────────────────────────────────────── */
export function Office() {
  const { t } = useI18n();
  return (
    <section className="bg-[#F5F8FF] py-20 lg:py-28">
      <div className="container-px">
        <div className="text-center">
          <Pill><BlueDot />{t.office.tag}</Pill>
          <h2 className="mt-4 font-[Plus_Jakarta_Sans] text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
            {t.office.title}
          </h2>
          <p className="mt-3 text-sm text-[#64748B]">{t.office.subtitle}</p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.office.items.map((label, i) => (
            <Reveal key={label} delay={i * 0.06}>
              <div className="group relative overflow-hidden rounded-3xl shadow-sm">
                <img
                  src={officeImg}
                  alt={label}
                  className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  width={1280}
                  height={960}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B4FD8]/80 via-[#1B4FD8]/20 to-transparent" />
                <p className="absolute bottom-4 left-4 text-sm font-bold text-white">{label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── LOCATION ───────────────────────────────────────────────────────────── */
export function Location() {
  const { t } = useI18n();
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container-px">
        <div className="text-center">
          <Pill><BlueDot />{t.location.tag}</Pill>
          <h2 className="mt-4 font-[Plus_Jakarta_Sans] text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
            {t.location.title}
          </h2>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-[#DBEAFE] shadow-lg">
              <iframe
                title="map"
                src={SITE.mapEmbed}
                className="h-[340px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex h-full flex-col rounded-3xl border border-[#DBEAFE] bg-[#F5F8FF] p-7">
              <h3 className="font-[Plus_Jakarta_Sans] text-xl font-extrabold text-[#0F172A]">{t.location.name}</h3>
              <p className="mt-3 flex gap-2 text-sm text-[#64748B]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1B4FD8]" />{t.location.address}
              </p>
              <a href={`tel:${SITE.phoneRaw}`} className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#1B4FD8]">
                <Phone className="h-4 w-4" />{t.location.phone}
              </a>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={SITE.directionsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#1B4FD8] px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-[#1B4FD8]/25 transition-all hover:scale-105">
                  <MapPin className="h-4 w-4" />{t.location.directions}
                </a>
                <a href={`tel:${SITE.phoneRaw}`} className="inline-flex items-center gap-2 rounded-full border border-[#DBEAFE] bg-white px-5 py-2.5 text-sm font-bold text-[#1B4FD8] transition-all hover:border-[#1B4FD8]/40">
                  <Phone className="h-4 w-4" />{t.location.call}
                </a>
                <a href={SITE.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#DBEAFE] bg-white px-5 py-2.5 text-sm font-bold text-[#1B4FD8] transition-all hover:border-[#1B4FD8]/40">
                  <MessageCircle className="h-4 w-4" />{t.location.whatsapp}
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-14">
          <h3 className="text-center text-lg font-bold text-[#0F172A]">{t.location.reach}</h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.location.reachItems.map((r, i) => {
              const Icon = [Bus, Car, Bike, Car][i];
              return (
                <Reveal key={r.t} delay={i * 0.06}>
                  <div className="rounded-2xl border border-[#DBEAFE] bg-[#F5F8FF] p-5 shadow-sm">
                    <Icon className="h-5 w-5 text-[#1B4FD8]" />
                    <p className="mt-2 text-sm font-bold text-[#0F172A]">{r.t}</p>
                    <p className="text-xs text-[#64748B]">{r.d}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── GOOGLE REVIEWS ──────────────────────────────────────────────────────── */
export function GoogleReviews() {
  const { t } = useI18n();
  const reviews = [
    { n: "Sanjay K.", r: 5, txt: "Excellent training and very supportive staff. Highly recommended in Pune!" },
    { n: "Meera P.", r: 5, txt: "Cleared my license test in first attempt thanks to their guidance." },
    { n: "Arjun D.", r: 5, txt: "Modern cars and patient instructors. Worth every rupee." },
    { n: "Kavita S.", r: 5, txt: "The women's batch made me very comfortable. Thank you Sunshine!" },
  ];
  return (
    <section className="overflow-hidden bg-[#F5F8FF] py-20">
      <div className="container-px">
        <div className="text-center">
          <Pill><BlueDot />{t.reviews.tag}</Pill>
          <h2 className="mt-4 font-[Plus_Jakarta_Sans] text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
            {t.reviews.title}
          </h2>
        </div>
      </div>
      <div className="mt-10 flex gap-4 overflow-hidden">
        <div className="flex shrink-0 animate-marquee gap-4">
          {[...reviews, ...reviews].map((r, i) => (
            <div key={i} className="w-80 shrink-0 rounded-2xl border border-[#DBEAFE] bg-white p-6 shadow-sm">
              <div className="flex gap-0.5">
                {Array.from({ length: r.r }).map((_, k) => (
                  <Star key={k} className="h-4 w-4 fill-[#F5C518] text-[#F5C518]" />
                ))}
              </div>
              <p className="mt-3 text-sm text-[#475569]">{r.txt}</p>
              <p className="mt-4 text-sm font-bold text-[#0F172A]">{r.n}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── STATS ───────────────────────────────────────────────────────────────── */
function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1500;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      setVal(Math.floor(p * to));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, to]);
  return <span ref={ref}>{val}{suffix}</span>;
}

export function Stats() {
  const { t } = useI18n();
  return (
    <section className="bg-white py-10 pb-20">
      <div className="container-px">
        <Reveal>
          <div
            className="relative overflow-hidden rounded-[2rem] p-10 sm:p-14"
            style={{ background: "linear-gradient(135deg, #1B4FD8 0%, #3B6BF5 100%)" }}
          >
            {/* road stripes decoration */}
            {[10, 25, 40, 55, 70, 85].map((p) => (
              <div
                key={p}
                className="pointer-events-none absolute top-0 h-full opacity-[0.05]"
                style={{ left: `${p}%`, width: 3, background: "#fff", transform: "skewX(-14deg)" }}
              />
            ))}
            <div className="relative grid grid-cols-2 gap-8 lg:grid-cols-5">
              {t.stats.items.map((s) => (
                <div key={s.t} className="text-center">
                  <p className="font-[Plus_Jakarta_Sans] text-3xl font-extrabold text-[#F5C518] sm:text-4xl">
                    <Counter to={s.n} suffix={s.suffix} />
                  </p>
                  <p className="mt-1.5 text-xs text-white/65">{s.t}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── FAQ ─────────────────────────────────────────────────────────────────── */
export function FAQ() {
  const { t } = useI18n();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="bg-[#F5F8FF] py-20 lg:py-28">
      <div className="container-px mx-auto max-w-3xl">
        <div className="text-center">
          <Pill><BlueDot />{t.faq.tag}</Pill>
          <h2 className="mt-4 font-[Plus_Jakarta_Sans] text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
            {t.faq.title}
          </h2>
        </div>
        <div className="mt-10 space-y-3">
          {t.faq.items.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.04}>
              <div
                className={`overflow-hidden rounded-2xl border transition-all ${
                  open === i
                    ? "border-[#1B4FD8]/30 bg-white shadow-md shadow-[#1B4FD8]/8"
                    : "border-[#DBEAFE] bg-white shadow-sm"
                }`}
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left text-sm font-bold text-[#0F172A]"
                >
                  {f.q}
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#1B4FD8] transition-transform ${open === i ? "rotate-180" : ""}`}
                  />
                </button>
                <AnimatePresence>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-sm text-[#64748B]">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CONTACT ─────────────────────────────────────────────────────────────── */
export function Contact() {
  const { t } = useI18n();
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="bg-white py-20 lg:py-28">
      <div className="container-px">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* left info */}
          <div>
            <Pill><BlueDot />{t.contact.tag}</Pill>
            <h2 className="mt-4 font-[Plus_Jakarta_Sans] text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
              {t.contact.title}
            </h2>
            <div className="mt-8 space-y-3">
              <a
                href={`tel:${SITE.phoneRaw}`}
                className="flex items-center gap-4 rounded-2xl border border-[#DBEAFE] bg-[#F5F8FF] p-4 transition-all hover:border-[#1B4FD8]/40 hover:shadow-md"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1B4FD8]/10 text-[#1B4FD8]">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs text-[#64748B]">{t.location.call}</p>
                  <p className="text-sm font-bold text-[#0F172A]">{t.location.phone}</p>
                </div>
              </a>
              <a
                href={SITE.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-[#DBEAFE] bg-[#F5F8FF] p-4 transition-all hover:border-[#1B4FD8]/40 hover:shadow-md"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1B4FD8]/10 text-[#1B4FD8]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs text-[#64748B]">{t.location.tag}</p>
                  <p className="text-sm font-semibold text-[#0F172A]">{t.location.address}</p>
                </div>
              </a>
            </div>
          </div>

          {/* right form */}
          <Reveal delay={0.1}>
            <form
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              className="rounded-3xl border border-[#DBEAFE] bg-[#F5F8FF] p-7 shadow-sm"
            >
              {sent ? (
                <div className="flex flex-col items-center justify-center py-14 text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green-50">
                    <CheckCircle2 className="h-8 w-8 text-green-500" />
                  </span>
                  <p className="mt-4 text-base font-bold text-[#0F172A]">{t.contact.success}</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <Field label={t.contact.name}>
                    <input required className={inputCls} />
                  </Field>
                  <Field label={t.contact.mobile}>
                    <input required type="tel" className={inputCls} />
                  </Field>
                  <Field label={t.contact.course}>
                    <select className={inputCls} defaultValue="">
                      <option value="" disabled>{t.contact.course}</option>
                      {t.courses.items.map((c) => <option key={c.t}>{c.t}</option>)}
                    </select>
                  </Field>
                  <Field label={t.contact.time}>
                    <select className={inputCls} defaultValue="">
                      <option value="" disabled>{t.contact.time}</option>
                      <option>{t.contact.morning}</option>
                      <option>{t.contact.afternoon}</option>
                      <option>{t.contact.evening}</option>
                    </select>
                  </Field>
                  <Field label={t.contact.message}>
                    <textarea rows={3} className={inputCls} />
                  </Field>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#1B4FD8] py-3.5 text-sm font-bold text-white shadow-lg shadow-[#1B4FD8]/25 transition-all hover:scale-[1.02] hover:shadow-xl hover:shadow-[#1B4FD8]/30"
                  >
                    {t.contact.submit}
                  </button>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const inputCls =
  "w-full rounded-xl border border-[#DBEAFE] bg-white px-4 py-2.5 text-sm text-[#0F172A] outline-none transition-colors focus:border-[#1B4FD8]/50 focus:ring-2 focus:ring-[#1B4FD8]/10 placeholder:text-[#94A3B8]";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-[#64748B]">{label}</span>
      {children}
    </label>
  );
}