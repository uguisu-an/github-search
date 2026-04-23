"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function SearchInput() {
  // 今はボタンを押して送っているだけなのでRSCでもいいかもしれないが、将来的にリアルタイム処理を入れるかもしれないので一旦RCCのままにする

  const router = useRouter();
  const searchParams = useSearchParams();
  const [value, setValue] = useState(searchParams.get("q") ?? "");

  const handleSubmit = useCallback(
    (e: React.SubmitEvent) => {
      e.preventDefault();
      if (!value.trim()) return;

      const params = new URLSearchParams(searchParams);
      params.set("q", value.trim());
      params.delete("page"); // 新しい検索でページをリセット
      router.push(`?${params.toString()}`);
    },
    [value, searchParams, router],
  );

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <Input
        type="text"
        placeholder="リポジトリ名を入力してください"
        value={value}
        aria-label="検索キーワード"
        onChange={(e) => setValue(e.target.value)}
        className="flex-1"
      />
      <Button type="submit">検索</Button>
    </form>
  );
}
