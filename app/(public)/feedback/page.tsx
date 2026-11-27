import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import FeedbackForm from "@/features/feedback/FeedbackForm";

export const metadata: Metadata = {
  title: "Feedback",
  description: "Tell the Heritage team about your visit.",
};

export default function FeedbackPage() {
  return (
    <div className="container-page page-top flex max-w-3xl flex-col gap-10 pb-12">
      <SectionHeading
        as="h1"
        eyebrow="Share your thoughts"
        title="Visitor feedback"
        subtitle="Tell us what worked and what could be better."
      />
      <FeedbackForm />
    </div>
  );
}
