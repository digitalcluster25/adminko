"use client";

import { X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

// Строка активных фильтров: один чип на значение, с крестиком удаления,
// плюс общая кнопка "Очистить все фильтры", когда чипов больше одного.
// Переиспользуемый примитив для любой таблицы с фильтрами.
export function ActiveFiltersBar({
  chips,
  onClearAll,
}: {
  chips: { key: string; label: string; onRemove: () => void }[];
  onClearAll: () => void;
}) {
  if (chips.length === 0) return null;
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {chips.map((chip) => (
        <Badge key={chip.key} variant="secondary" className="gap-1 py-1 pr-1 pl-2.5 font-normal">
          {chip.label}
          <button
            type="button"
            onClick={chip.onRemove}
            aria-label={`Убрать фильтр: ${chip.label}`}
            className="rounded-full p-0.5 hover:bg-background"
          >
            <X className="size-3" />
          </button>
        </Badge>
      ))}
      {chips.length > 1 && (
        <Button variant="ghost" size="sm" className="h-7 text-muted-foreground" onClick={onClearAll}>
          Очистить все фильтры
        </Button>
      )}
    </div>
  );
}
