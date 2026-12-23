"use client";

import { Button } from "@/components/ui/button";

// Инкрементальная подгрузка вместо постраничной пагинации (см.
// "Экранные спецификации" → "Не постраничная пагинация, а
// инкрементальная подгрузка — кнопка «Загрузить ещё (N)»"). Показывает
// счётчик "Загружено: N из total" и кнопку, пока есть что подгружать.
export function LoadMoreButton({
  loadedCount,
  totalCount,
  remainingCount,
  onLoadMore,
  loading,
}: {
  loadedCount: number;
  totalCount: number;
  remainingCount: number;
  onLoadMore: () => void;
  loading?: boolean;
}) {
  return (
    <div className="flex flex-col items-center gap-2 py-4">
      <p className="text-xs text-muted-foreground">
        Загружено: {loadedCount} из {totalCount}
      </p>
      {remainingCount > 0 && (
        <Button variant="outline" size="sm" onClick={onLoadMore} disabled={loading}>
          {loading ? "Загрузка…" : `Загрузить ещё (${remainingCount})`}
        </Button>
      )}
    </div>
  );
}
