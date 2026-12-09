import { splitSupportMaterial } from "@/lib/supportMaterial";

export function SupportNote({ value, className = "" }: { value: string; className?: string }) {
  const { text, links } = splitSupportMaterial(value);
  if (!text && !links.length) return <span className={className}>—</span>;
  return (
    <div className={className}>
      {text ? <p className="whitespace-pre-wrap">{text}</p> : null}
      {links.length ? (
        <div className="mt-2 flex flex-col items-start gap-1">
          {links.map((url) => (
            <a
              key={url}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-sky-700 px-2.5 py-1 text-xs font-semibold text-white hover:bg-sky-600"
            >
              ver material de apoyo
            </a>
          ))}
        </div>
      ) : null}
    </div>
  );
}
