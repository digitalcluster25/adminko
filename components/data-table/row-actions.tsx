"use client";

import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

// Колонка действий строки таблицы: "редактировать" + "удалить" —
// плоские иконки, не dropdown (см. "Экранные спецификации" → "Колонка
// действий — иконки «редактировать»... и «удалить»"). Переиспользуется
// в любой таблице сущностей (Каталог, Категории, Бренды, Атрибуты,
// Публикации, Страницы, Пользователи).
export function RowActions({
  onEdit,
  onDelete,
  editLabel = "Редактировать",
  deleteLabel = "Удалить",
}: {
  onEdit?: () => void;
  onDelete?: () => void;
  editLabel?: string;
  deleteLabel?: string;
}) {
  return (
    <div className="flex items-center justify-end gap-1">
      {onEdit && (
        <Button
          variant="ghost"
          size="icon"
          className="size-8 text-muted-foreground hover:text-foreground"
          aria-label={editLabel}
          onClick={onEdit}
        >
          <Pencil className="size-4" />
        </Button>
      )}
      {onDelete && (
        <Button
          variant="ghost"
          size="icon"
          className="size-8 text-muted-foreground hover:text-destructive"
          aria-label={deleteLabel}
          onClick={onDelete}
        >
          <Trash2 className="size-4" />
        </Button>
      )}
    </div>
  );
}
