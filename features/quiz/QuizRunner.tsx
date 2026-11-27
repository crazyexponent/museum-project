"use client";

import { useEffect, useState } from "react";
import { CircleAlert } from "lucide-react";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import { Skeleton } from "@/components/ui/Skeleton";
import ProgressBar from "@/features/quiz/ProgressBar";
import QuestionCard from "@/features/quiz/QuestionCard";
import ResultScreen from "@/features/quiz/ResultScreen";
import type { PublicQuizQuestion, QuizScore } from "@/types/quiz";

export default function QuizRunner() {
  const [attempt, setAttempt] = useState(0);
  const [questions, setQuestions] = useState<PublicQuizQuestion[] | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [score, setScore] = useState<QuizScore | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/quiz", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Request failed");
        return response.json() as Promise<{ data: PublicQuizQuestion[] }>;
      })
      .then((json) => setQuestions(json.data))
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setLoadError(true);
      });
    return () => controller.abort();
  }, [attempt]);

  const restart = () => {
    setQuestions(null);
    setLoadError(false);
    setIndex(0);
    setAnswers([]);
    setScore(null);
    setSubmitError(null);
    setAttempt((value) => value + 1);
  };

  if (loadError) {
    return (
      <EmptyState
        icon={CircleAlert}
        title="Could not load the quiz"
        message="Check your connection and try again."
        action={<Button onClick={restart}>Try again</Button>}
      />
    );
  }

  if (!questions) {
    return (
      <div className="flex flex-col gap-6" role="status" aria-label="Loading quiz">
        <Skeleton className="h-6 w-full" />
        <Skeleton className="h-10 w-3/4" />
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-16 w-full" />
      </div>
    );
  }

  if (score) {
    return <ResultScreen score={score} questions={questions} onRestart={restart} />;
  }

  const question = questions[index];
  const selected = answers[index] ?? null;
  const isLast = index === questions.length - 1;

  const select = (choice: number) => {
    setAnswers((current) => {
      const next = [...current];
      next[index] = choice;
      return next;
    });
  };

  const submit = async () => {
    setSubmitting(true);
    setSubmitError(null);
    try {
      const payload = questions.map((_, position) => answers[position] ?? -1);
      const response = await fetch("/api/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: payload }),
      });
      if (!response.ok) throw new Error("Request failed");
      setScore((await response.json()) as QuizScore);
    } catch {
      setSubmitError("We could not score your answers. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const next = () => {
    if (isLast) {
      void submit();
    } else {
      setIndex((value) => value + 1);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <ProgressBar current={index + 1} total={questions.length} />
      <QuestionCard question={question} selectedIndex={selected} onSelect={select} />
      {submitError ? (
        <p
          role="alert"
          className="rounded-md border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger"
        >
          {submitError}
        </p>
      ) : null}
      <div className="flex items-center justify-between gap-3">
        <Button
          variant="ghost"
          onClick={() => setIndex((value) => value - 1)}
          disabled={index === 0 || submitting}
        >
          Back
        </Button>
        <Button onClick={next} disabled={selected === null} loading={submitting}>
          {isLast ? "Finish quiz" : "Next question"}
        </Button>
      </div>
    </div>
  );
}
