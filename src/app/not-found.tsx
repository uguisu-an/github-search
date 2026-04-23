import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="w-full md:w-xl mx-auto px-4 py-8 space-y-6">
      <h2>ページが見つかりません</h2>
      <Button variant="outline" asChild>
        <Link href="/">ホームへ戻る</Link>
      </Button>
    </div>
  );
}
