"use client";

import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export type SortDirection = "asc" | "desc" | null;

// Переиспользуемый заголовок сортируемой колонки таблицы. Используется
// везде, где есть сортировка по клику на заголовок (см. "Экранные
// спецификации" → таблицы с "Сортировка — по клику на заголовок
// колонки"). Логику цикла (asc → desc → none) держит родитель через
// onSort — этот компонент только отображает текущее состояние.
export function SortableHeader({
  label,
  direction,
  onSort,
  align = "left",
}: {
  label: string;
  direction: SortDirection;
  onSort: () => void;
  align?: "left" | "right";
}) {
  const Icon = direction === "asc" ? ArrowUp : direction === "desc" ? ArrowDown : ArrowUpDown;
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={onSort}
      data-active={direction !== null}
      className={
        "-ml-3 h-8 gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground data-[active=true]:text-foreground" +
        (align === "right" ? " ml-auto flex-row-reverse -mr-3" : "")
      }
    >
      {label}
      <Icon className="size-3.5" />
    </Button>
  );
}
