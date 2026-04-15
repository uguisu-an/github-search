import Link from "next/link";
import { Separator } from "../ui/separator";

export function Header() {
  return (
    <header className="w-full sticky top-0 z-50 bg-background">
      <div className="flex h-14 items-center px-6">
        <Link href="/" className="font-semibold text-lg tracking-tight">
          GitHub Search
        </Link>
      </div>
      <Separator />
    </header>
  );
}
