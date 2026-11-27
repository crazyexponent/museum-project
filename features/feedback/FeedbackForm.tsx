"use client";

import { useActionState, useEffect, useState } from "react";
import { CircleCheck, Star } from "lucide-react";
import Button from "@/components/ui/Button";
import { useToast } from "@/context/ToastContext";
import { submitFeedbackAction } from "@/features/feedback/actions";
import { feedbackSchema } from "@/features/feedback/schemas";
import { cn } from "@/lib/utils";
import { idleState } from "@/types/action";

const inputClass =
  "w-full rounded-md border border-ivory/15 bg-charcoal px-3 text-ivory outline-none transition-colors placeholder:text-muted focus:border-gold aria-invalid:border-danger";

function FeedbackFormFields({ onReset }: { onReset: () => void }) {
  const [state, formAction, pending] = useActionState(submitFeedbackAction, idleState);
  const { toast } = useToast();
  const [values, setValues] = useState({ name: "", email: "", rating: 0, message: "" });
  const [clientErrors, setClientErrors] = useState<Record<string, string[]>>({});

  useEffect(() => {
    if (state.status === "success") {
      toast({ title: "Feedback sent", description: state.message, variant: "success" });
    }
    if (state.status === "error" && !state.fieldErrors) {
      toast({
        title: "Something went wrong",
        description: state.message,
        variant: "error",
      });
    }
  }, [state, toast]);

  if (state.status === "success") {
    return (
      <div className="hairline flex flex-col items-center gap-4 rounded-lg bg-surface px-6 py-14 text-center">
        <CircleCheck className="size-10 text-success" aria-hidden="true" />
        <h2 className="font-serif text-3xl text-ivory">Thank you</h2>
        <p className="max-w-md text-muted">
          Your feedback helps the Heritage team improve the museum experience.
        </p>
        <Button variant="ghost" onClick={onReset}>
          Send another response
        </Button>
      </div>
    );
  }

  const errorFor = (field: string) =>
    clientErrors[field]?.[0] ?? state.fieldErrors?.[field]?.[0];

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    const result = feedbackSchema.safeParse(values);
    if (result.success) {
      setClientErrors({});
      return;
    }
    event.preventDefault();
    const next: Record<string, string[]> = {};
    for (const issue of result.error.issues) {
      const key = String(issue.path[0]);
      next[key] = [...(next[key] ?? []), issue.message];
    }
    setClientErrors(next);
  };

  return (
    <form
      action={formAction}
      noValidate
      onSubmit={handleSubmit}
      className="flex flex-col gap-6"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-sm text-ivory">
            Name
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={(event) => setValues({ ...values, name: event.target.value })}
            aria-invalid={Boolean(errorFor("name"))}
            aria-describedby={errorFor("name") ? "name-error" : undefined}
            className={cn(inputClass, "h-11")}
          />
          {errorFor("name") ? (
            <p id="name-error" className="text-sm text-danger">
              {errorFor("name")}
            </p>
          ) : null}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-sm text-ivory">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => setValues({ ...values, email: event.target.value })}
            aria-invalid={Boolean(errorFor("email"))}
            aria-describedby={errorFor("email") ? "email-error" : undefined}
            className={cn(inputClass, "h-11")}
          />
          {errorFor("email") ? (
            <p id="email-error" className="text-sm text-danger">
              {errorFor("email")}
            </p>
          ) : null}
        </div>
      </div>

      <fieldset className="flex flex-col gap-2">
        <legend className="text-sm text-ivory">How was your visit?</legend>
        <input type="hidden" name="rating" value={values.rating} />
        <div className="flex gap-1" role="radiogroup" aria-label="Rating">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              role="radio"
              aria-checked={values.rating === star}
              aria-label={`${star} ${star === 1 ? "star" : "stars"}`}
              onClick={() => setValues({ ...values, rating: star })}
              className="rounded-md p-1 text-gold transition-transform hover:scale-110"
            >
              <Star
                className={cn(
                  "size-8",
                  star <= values.rating ? "fill-current" : "text-ivory/30",
                )}
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
        {errorFor("rating") ? (
          <p className="text-sm text-danger">{errorFor("rating")}</p>
        ) : null}
      </fieldset>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-sm text-ivory">
          Your feedback
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          value={values.message}
          onChange={(event) => setValues({ ...values, message: event.target.value })}
          aria-invalid={Boolean(errorFor("message"))}
          aria-describedby={errorFor("message") ? "message-error" : undefined}
          className={cn(inputClass, "py-3")}
        />
        <div className="flex justify-between text-sm">
          <span id="message-error" className="text-danger">
            {errorFor("message")}
          </span>
          <span className="text-muted">{values.message.length} / 1000</span>
        </div>
      </div>

      <div>
        <Button type="submit" loading={pending}>
          Send feedback
        </Button>
      </div>
    </form>
  );
}

export default function FeedbackForm() {
  const [round, setRound] = useState(0);
  return (
    <FeedbackFormFields key={round} onReset={() => setRound((value) => value + 1)} />
  );
}
