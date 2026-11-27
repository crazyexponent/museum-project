import { Check, X } from "lucide-react";
import Button from "@/components/ui/Button";
import { ROUTES } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import type { PublicQuizQuestion, QuizScore } from "@/types/quiz";

interface ResultScreenProps {
  score: QuizScore;
  questions: PublicQuizQuestion[];
  onRestart: () => void;
}

function getVerdict(score: number, total: number): string {
  const ratio = score / total;
  if (ratio >= 0.9) return "Curator level. You know these galleries well.";
  if (ratio >= 0.6)
    return "Well done. A second visit to the galleries will fill the gaps.";
  return "A good start. Explore the collection and try again.";
}

export default function ResultScreen({ score, questions, onRestart }: ResultScreenProps) {
  return (
    <div className="flex flex-col gap-10">
      <div className="hairline flex flex-col items-center gap-3 rounded-lg bg-surface px-6 py-12 text-center">
        <p className="text-xs uppercase tracking-[0.28em] text-gold">Your score</p>
        <p className="font-serif text-7xl text-ivory">
          {score.score}
          <span className="text-3xl text-muted"> / {score.total}</span>
        </p>
        <p className="max-w-md text-muted">{getVerdict(score.score, score.total)}</p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <Button onClick={onRestart}>Try again</Button>
          <Button href={ROUTES.explore} variant="ghost">
            Explore the collection
          </Button>
        </div>
      </div>

      <section aria-labelledby="review-heading" className="flex flex-col gap-4">
        <h2 id="review-heading" className="font-serif text-2xl text-ivory">
          Review your answers
        </h2>
        <ol className="flex flex-col gap-4">
          {score.results.map((result, index) => {
            const question = questions[index];
            return (
              <li key={result.questionId} className="hairline rounded-lg bg-surface p-5">
                <div className="flex items-start gap-3">
                  <span
                    className={cn(
                      "mt-1 flex size-6 shrink-0 items-center justify-center rounded-full",
                      result.isCorrect
                        ? "bg-success/20 text-success"
                        : "bg-danger/20 text-danger",
                    )}
                  >
                    {result.isCorrect ? (
                      <Check className="size-4" aria-label="Correct" />
                    ) : (
                      <X className="size-4" aria-label="Incorrect" />
                    )}
                  </span>
                  <div className="flex flex-col gap-2">
                    <p className="text-ivory">{question.question}</p>
                    {!result.isCorrect ? (
                      <p className="text-sm text-muted">
                        Your answer:{" "}
                        {result.selectedIndex >= 0
                          ? question.options[result.selectedIndex]
                          : "No answer"}
                      </p>
                    ) : null}
                    <p className="text-sm text-gold">
                      Correct answer: {question.options[result.correctIndex]}
                    </p>
                    <p className="text-sm leading-relaxed text-muted">
                      {result.explanation}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
