export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.q} className="group py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
            {item.q}
            <span aria-hidden className="text-teal-deep transition group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="faq-answer mt-3 max-w-2xl leading-relaxed text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
