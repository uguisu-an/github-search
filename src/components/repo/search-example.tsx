import Link from "next/link";

export function SearchExample({ example }: { example: string }) {
  return (
    <Link
      key={example}
      href={`?q=${encodeURIComponent(example)}`}
      className="px-3 py-2 rounded-lg bg-secondary hover:bg-secondary/80 text-sm transition-colors text-center"
    >
      {example}
    </Link>
  );
}
