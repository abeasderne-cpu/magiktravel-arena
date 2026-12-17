import { useMemo, useState } from "react";
import { Link } from "../router";
import { countries, destinations, hotels, quizQuestions, tours, type Country, type QuizIcon } from "../data";
import { useBlogPosts } from "../blogStore";
import { Button, Container, Flag } from "../ui";
import { TourCard } from "../components/TourCard";
import { cn } from "../utils/cn";
import { IconArrowLeft, IconArrowRight, IconBag, IconCheck, IconCompass, IconLandmark, IconMountain, IconSparkles, IconSun, IconUtensils, IconWaves } from "../icons";

const iconFor: Record<QuizIcon, typeof IconSun> = {
  sun: IconSun,
  landmark: IconLandmark,
  utensils: IconUtensils,
  mountain: IconMountain,
  waves: IconWaves,
  bag: IconBag,
  compass: IconCompass,
  sparkles: IconSparkles,
};

export function QuizPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>(() => quizQuestions.map(() => -1));
  const posts = useBlogPosts();
  const total = quizQuestions.length;
  const complete = answers.every((a) => a >= 0);

  const result = useMemo(() => {
    const scores: Record<Country, number> = { Italy: 0, India: 0, Morocco: 0 };
    answers.forEach((a, i) => {
      if (a < 0) return;
      const w = quizQuestions[i].options[a].weights;
      scores.Italy += w.Italy;
      scores.India += w.India;
      scores.Morocco += w.Morocco;
    });
    return countries.reduce((best, c) => (scores[c] > scores[best] ? c : best), "Italy" as Country);
  }, [answers]);

  const restart = () => {
    setAnswers(quizQuestions.map(() => -1));
    setStep(0);
  };

  if (complete) {
    const d = destinations[result];
    const recommended = tours.filter((t) => t.country === result).slice(0, 2);
    const stay = hotels.find((h) => h.country === result);
    const guide = posts.find((p) => p.country === result);

    return (
      <Container className="py-12 sm:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">Your perfect journey</p>
            <h1 className="mt-2 text-3xl font-bold sm:text-4xl">You're drawn to {result}</h1>
            <p className="mt-4 text-lg leading-relaxed text-muted">{d.quizBlurb}</p>
            <ul className="mt-6 space-y-2.5">
              {d.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2.5 text-sm">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-success-soft text-success">
                    <IconCheck size={12} />
                  </span>
                  {h}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted">
              Best time to go: <span className="font-semibold text-ink">{d.bestTime}</span>
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Link to={`/destinations/${result}`} className="inline-flex h-11 items-center rounded-lg bg-brand px-5 text-sm font-semibold text-white hover:bg-brand-dark">
                Explore {result}
              </Link>
              <Button variant="outline" onClick={restart}>
                Retake the quiz
              </Button>
            </div>
          </div>
          <div className="order-1 relative aspect-[4/3] overflow-hidden rounded-2xl lg:order-2">
            <img src={d.image} alt={result} className="h-full w-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-5">
              <div className="flex items-center gap-2 text-white">
                <Flag country={result} size={18} />
                <span className="text-lg font-semibold">{result}</span>
              </div>
              <p className="text-sm text-white/85">{d.tagline}</p>
            </div>
          </div>
        </div>

        <section className="mt-14">
          <h2 className="text-2xl font-bold">Start with these experiences</h2>
          <div className="mt-5 grid gap-6 sm:grid-cols-2">
            {recommended.map((t) => (
              <TourCard key={t.id} tour={t} />
            ))}
          </div>
        </section>

        <section className="mt-14 grid gap-6 lg:grid-cols-2">
          {stay && (
            <div className="flex flex-col gap-4 rounded-xl border border-line p-4 sm:flex-row">
              <img src={stay.image} alt={`Illustrative view of ${stay.city}, not a property photograph`} className="h-40 w-full shrink-0 rounded-lg object-cover sm:h-28 sm:w-36" />
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-wider text-muted">Stay here</p>
                <p className="mt-1 text-lg font-semibold">{stay.name}</p>
                <p className="text-sm text-muted">
                  {stay.city} · rooms and current rates on Klook
                </p>
                <a href={stay.klookUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex h-9 items-center justify-center rounded-lg bg-brand px-4 text-sm font-semibold text-white hover:bg-brand-dark">View stay on Klook</a>
              </div>
            </div>
          )}
          {guide && (
            <div className="rounded-xl border border-line p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-muted">Read this first</p>
              <Link to={`/blog/${guide.slug}`} className="mt-1 block text-lg font-semibold leading-snug hover:text-brand">
                {guide.title}
              </Link>
              <p className="mt-1 text-sm text-muted">{guide.readTime}</p>
              <Link to={`/blog/${guide.slug}`} className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-brand">
                Read guide <IconArrowRight size={14} />
              </Link>
            </div>
          )}
        </section>
      </Container>
    );
  }

  const q = quizQuestions[step];

  return (
    <Container className="py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center justify-between text-sm text-muted">
          <span className="font-semibold text-ink">
            Question {step + 1} of {total}
          </span>
          <span>Interactive Trip Planner</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface">
          <div className="h-full rounded-full bg-brand transition-all duration-500" style={{ width: `${(step / total) * 100 + (answers[step] >= 0 ? 100 / total : 0)}%` }} />
        </div>

        <h1 className="mt-10 text-2xl font-bold sm:text-3xl">{q.question}</h1>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {q.options.map((o, i) => {
            const selected = answers[step] === i;
            const OptionIcon = iconFor[o.icon];
            return (
              <button
                key={o.label}
                onClick={() => setAnswers((a) => a.map((v, idx) => (idx === step ? i : v)))}
                className={cn(
                  "flex items-center gap-4 rounded-xl border-2 p-4 text-left transition-all",
                  selected ? "border-brand bg-brand-soft" : "border-line bg-white hover:border-brand/50 hover:bg-surface",
                )}
                aria-pressed={selected}
              >
                <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-full", selected ? "bg-brand text-white" : "bg-surface text-ink")}>
                  <OptionIcon size={20} />
                </span>
                <span className="text-sm font-medium leading-snug sm:text-base">{o.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 flex items-center justify-between">
          <Button variant="ghost" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} className="gap-1 pl-2">
            <IconArrowLeft size={16} /> Back
          </Button>
          <Button
            size="lg"
            disabled={answers[step] < 0}
            onClick={() => {
              if (step < total - 1) {
                setStep((s) => s + 1);
                window.scrollTo({ top: 0 });
              } else {
                const next = [...answers];
                if (next[step] < 0) return;
                setAnswers(next);
                window.scrollTo({ top: 0 });
              }
            }}
          >
            {step === total - 1 ? "See my result" : "Next question"} <IconArrowRight size={16} />
          </Button>
        </div>
      </div>
    </Container>
  );
}
