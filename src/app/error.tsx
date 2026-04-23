"use client";

import { Button } from "@/components/ui/button";

export default function Error({
  // error,
  reset,
}: {
  // error: Error;
  reset: () => void;
}) {
  return (
    <div className="w-full md:w-xl mx-auto px-4 py-8 space-y-6">
      <h2>エラーが発生しました</h2>
      <Button variant="outline" onClick={reset}>
        再読み込み
      </Button>
    </div>
  );
}
