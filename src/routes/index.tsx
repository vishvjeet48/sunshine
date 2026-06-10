import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence } from "motion/react";
import { useI18n, type Lang } from "../lib/i18n";
import { Loader } from "../components/Loader";
import { LanguageSelect } from "../components/LanguageSelect";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { FloatingActions } from "../components/FloatingActions";
import {
  Hero, QuickActions, About, WhyChoose, Journey, Courses, Vehicles,
  Instructors, MCQTeaser, TrafficSigns, Tips, Testimonials, StudentWall,
  Office, Location, GoogleReviews, Stats, FAQ, Contact,
} from "../components/Sections";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const { lang } = useI18n();
  const [loaded, setLoaded] = useState(false);
  const [chosen, setChosen] = useState<Lang | null>(null);

  const langReady = chosen !== null || lang !== null;

  return (
    <>
      <AnimatePresence>
        {!loaded && <Loader key="loader" onDone={() => setLoaded(true)} />}
      </AnimatePresence>

      {loaded && !langReady && (
        <LanguageSelect onSelect={(l) => setChosen(l)} />
      )}

      {loaded && langReady && (
        <div className="min-h-screen bg-background">
          <Navbar />
          <main>
            <Hero />
            <QuickActions />
            <About />
            <WhyChoose />
            <Journey />
            <Courses />
            <Vehicles />
            <Instructors />
            <MCQTeaser />
            <TrafficSigns />
            <Tips />
            <Testimonials />
            <StudentWall />
            <Office />
            <Location />
            <GoogleReviews />
            <Stats />
            <FAQ />
            <Contact />
          </main>
          <Footer />
          <FloatingActions />
        </div>
      )}
    </>
  );
}
