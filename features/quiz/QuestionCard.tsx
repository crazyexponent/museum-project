import { cn } from "@/lib/utils";
import type { PublicQuizQuestion } from "@/types/quiz";

interface QuestionCardProps {
  question: PublicQuizQuestion;
  selectedIndex: number | null;
  onSelect: (index: number) => void;
}

export default function QuestionCard({
  question,
  selectedIndex,
  onSelect,
}: QuestionCardProps) {
  return (
    <fieldset className="flex flex-col gap-6">
      <legend className="font-serif text-2xl leading-snug text-ivory sm:text-3xl">
        {question.question}
      </legend>
      <div className="flex flex-col gap-3">
        {question.options.map((option, index) => {
          const selected = selectedIndex === index;
          return (
            <label
              key={option}
              className={cn(
                "flex cursor-pointer items-center gap-4 rounded-md border px-5 py-4 transition-colors",
                selected
                  ? "border-gold bg-gold/10 text-ivory"
                  : "border-ivory/15 bg-surface text-ivory/90 hover:border-gold/50",
              )}
            >
              <input
                type="radio"
                name={`question-${question.id}`}
                checked={selected}
                onChange={() => onSelect(index)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-medium",
                  selected
                    ? "border-gold bg-gold text-charcoal"
                    : "border-ivory/30 text-muted",
                )}
              >
                {String.fromCharCode(65 + index)}
              </span>
              <span>{option}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
