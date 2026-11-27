export default function SignificanceBlock({ text }: { text: string }) {
  return (
    <blockquote className="rounded-lg border-l-2 border-gold bg-surface px-6 py-6 font-serif text-xl leading-relaxed text-ivory sm:text-2xl">
      {text}
    </blockquote>
  );
}
