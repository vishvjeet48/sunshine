import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, Check, X, Clock, RotateCcw, Trophy } from "lucide-react";
import { Logo } from "../components/Logo";
import { useI18n } from "../lib/i18n";
import { MCQS } from "../lib/mcqData";

export const Route = createFileRoute("/mcq")({
  head: () => ({
    meta: [
      { title: "MCQ Practice — Learner License Test | Sunshine Motor Driving School" },
      {
        name: "description",
        content:
          "Free bilingual (Marathi & English) learner license MCQ practice with timer, scoring and category filters.",
      },
    ],
  }),
  component: MCQPage,
});

function MCQPage() {
  const { t, lang } = useI18n();
  const L = lang ?? "en";
  const [cat, setCat] = useState<number | null>(null);
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [seconds, setSeconds] = useState(0);

  const questions = useMemo(
    () => (cat === null ? [] : MCQS.filter((m) => m.cat === cat)),
    [cat],
  );

  useEffect(() => {
    if (cat === null || done) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [cat, done]);

  const startCat = (c: number) => {
    setCat(c);
    setIdx(0);
    setSelected(null);
    setScore(0);
    setDone(false);
    setSeconds(0);
  };

  const reset = () => {
    setCat(null);
    setDone(false);
  };

  const current = questions[idx];
  const q = current ? current[L] : null;

  const choose = (i: number) => {
    if (selected !== null) return;
    setSelected(i);
    if (q && i === q.answer) setScore((s) => s + 1);
  };

  const next = () => {
    if (idx + 1 >= questions.length) {
      setDone(true);
    } else {
      setIdx((n) => n + 1);
      setSelected(null);
    }
  };

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <div className="min-h-screen bg-secondary/40">
      <header className="glass sticky top-0 z-40 border-b border-border">
        <div className="container-px flex h-16 items-center justify-between">
          <Link to="/">
            <Logo />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-2 text-sm font-semibold hover:border-primary/40"
          >
            <ArrowLeft className="h-4 w-4" />
            {t.mcq.backHome}
          </Link>
        </div>
      </header>

      <main className="container-px py-10">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/8 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {t.mcq.tag}
            </span>
            <h1 className="mt-3 text-3xl font-extrabold text-foreground sm:text-4xl">
              {t.mcq.title}
            </h1>
            <p className="mt-2 text-muted-foreground">{t.mcq.subtitle}</p>
          </div>

          {/* Category selection */}
          {cat === null && (
            <div className="mt-8">
              <p className="mb-3 text-center text-sm font-semibold text-muted-foreground">
                {t.mcq.chooseCategory}
              </p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {t.mcq.categories.map((c, i) => (
                  <motion.button
                    key={c}
                    whileHover={{ y: -3 }}
                    onClick={() => startCat(i)}
                    className="rounded-2xl border border-border bg-card p-5 text-left shadow-soft transition-colors hover:border-primary/40"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-sm font-extrabold text-primary">
                      {i + 1}
                    </span>
                    <span className="mt-3 block font-bold text-foreground">{c}</span>
                    <span className="text-xs text-muted-foreground">
                      {MCQS.filter((m) => m.cat === i).length} {t.mcq.question}
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>
          )}

          {/* Quiz */}
          {cat !== null && !done && q && (
            <div className="mt-8 rounded-3xl border border-border bg-card p-6 shadow-elegant sm:p-8">
              <div className="flex items-center justify-between text-sm font-semibold">
                <span className="text-muted-foreground">
                  {t.mcq.question} {idx + 1} {t.mcq.of} {questions.length}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/8 px-3 py-1 text-primary">
                  <Clock className="h-4 w-4" />
                  {mm}:{ss}
                </span>
              </div>

              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-secondary">
                <motion.div
                  className="h-full rounded-full bg-accent"
                  animate={{ width: `${((idx + 1) / questions.length) * 100}%` }}
                />
              </div>

              <h2 className="mt-6 text-xl font-bold text-foreground">{q.q}</h2>

              <div className="mt-5 grid gap-3">
                {q.options.map((opt, i) => {
                  const isCorrect = selected !== null && i === q.answer;
                  const isWrong = selected === i && i !== q.answer;
                  return (
                    <button
                      key={i}
                      onClick={() => choose(i)}
                      className={`flex items-center justify-between rounded-xl border-2 px-4 py-3.5 text-left font-medium transition-colors ${
                        isCorrect
                          ? "border-green-500 bg-green-50 text-green-800"
                          : isWrong
                            ? "border-destructive bg-destructive/10 text-destructive"
                            : "border-border bg-background hover:border-primary/40"
                      }`}
                    >
                      <span>{opt}</span>
                      {isCorrect && <Check className="h-5 w-5" />}
                      {isWrong && <X className="h-5 w-5" />}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex items-center justify-between">
                <span className="text-sm font-semibold text-muted-foreground">
                  {t.mcq.score}: {score}
                </span>
                <button
                  onClick={next}
                  disabled={selected === null}
                  className="rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground transition-opacity disabled:opacity-40"
                >
                  {idx + 1 >= questions.length ? t.mcq.finish : t.mcq.next}
                </button>
              </div>
            </div>
          )}

          {/* Result */}
          <AnimatePresence>
            {done && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-8 rounded-3xl border border-border bg-card p-8 text-center shadow-elegant"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/20">
                  <Trophy className="h-8 w-8 text-accent" />
                </div>
                <h2 className="mt-4 text-2xl font-extrabold text-foreground">
                  {t.mcq.result}
                </h2>
                <p className="mt-2 text-4xl font-extrabold text-primary">
                  {score}{" "}
                  <span className="text-xl text-muted-foreground">
                    {t.mcq.of} {questions.length} {t.mcq.correct}
                  </span>
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    onClick={() => startCat(cat!)}
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground"
                  >
                    <RotateCcw className="h-4 w-4" />
                    {t.mcq.restart}
                  </button>
                  <button
                    onClick={reset}
                    className="rounded-full border border-border bg-card px-5 py-2.5 text-sm font-bold hover:border-primary/40"
                  >
                    {t.mcq.chooseCategory}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
