export default function FactsList({ facts }: { facts: string[] }) {
  return (
    <ol className="flex flex-col gap-4">
      {facts.map((fact, index) => (
        <li key={fact} className="hairline flex gap-4 rounded-lg bg-surface p-5">
          <span className="font-serif text-3xl leading-none text-gold">
            {String(index + 1).padStart(2, "0")}
          </span>
          <p className="leading-relaxed text-ivory/90">{fact}</p>
        </li>
      ))}
    </ol>
  );
}
