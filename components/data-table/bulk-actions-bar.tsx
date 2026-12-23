"use client";

import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

// Панель массовых действий: появляется при выборе 1+ строк (см.
// "Экранные спецификации" → "Массовые действия ... Включить,
// Выключить, Удалить, и сброс выбора"). Переиспользуется в любой
// таблице с чекбоксами (Каталог, Публикации, Страницы...).
export function BulkActionsBar({
  count,
  onEnable,
  onDisable,
  onDelete,
  onClear,
}: {
  count: number;
  onEnable?: () => void;
  onDisable?: () => void;
  onDelete?: () => void;
  onClear: () => void;
}) {
  if (count === 0) return null;
  return (
    <div className="flex items-center gap-3 rounded-lg border bg-muted px-3 py-2">
      <span className="text-sm font-medium">Выбрано: {count}</span>
      <div className="ml-auto flex items-center gap-2">
        {onEnable && (
          <Button variant="outline" size="sm" onClick={onEnable}>
            Включить
          </Button>
        )}
        {onDisable && (
          <Button variant="outline" size="sm" onClick={onDisable}>
            Выключить
          </Button>
        )}
        {onDelete && (
          <Button variant="outline" size="sm" className="text-destructive hover:text-destructive" onClick={onDelete}>
            Удалить
          </Button>
        )}
        <Button variant="ghost" size="icon" className="size-8" aria-label="Сбросить выбор" onClick={onClear}>
          <X className="size-4" />
        </Button>
      </div>
    </div>
  );
}
