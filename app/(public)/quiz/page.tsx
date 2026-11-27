import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import QuizRunner from "@/features/quiz/QuizRunner";

export const metadata: Metadata = {
  title: "Knowledge Quiz",
  description:
    "Test what you learned in the Heritage galleries with a ten-question quiz.",
};

export default function QuizPage() {
  return (
    <div className="container-page page-top flex max-w-3xl flex-col gap-10 pb-12">
      <SectionHeading
        as="h1"
        eyebrow="Test yourself"
        title="Museum knowledge quiz"
        subtitle="Ten questions drawn from the four galleries."
      />
      <QuizRunner />
    </div>
  );
}
