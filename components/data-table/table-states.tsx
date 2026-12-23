"use client";

import type { LucideIcon } from "lucide-react";
import { AlertCircle, Inbox, RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { TableCell, TableRow } from "@/components/ui/table";

// Три общих состояния списка/таблицы (пусто / ошибка / загрузка) —
// зафиксированы как открытая задача в "UX-качество / Дизайн-система"
// (Экранные спецификации): раньше каждый экран описывал их по
// отдельности (Каталог — свой skeleton+Повторить, Публикации/Страницы —
// не описаны вовсе). Единый паттерн для всех таблиц сущностей.

export function TableEmptyState({
  title = "Ничего не найдено",
  description,
  icon: Icon = Inbox,
  colSpan,
}: {
  title?: string;
  description?: string;
  icon?: LucideIcon;
  colSpan: number;
}) {
  return (
    <TableRow className="hover:bg-transparent">
      <TableCell colSpan={colSpan} className="h-56 text-center">
        <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
          <Icon className="size-8" />
          <p className="text-sm font-medium text-foreground">{title}</p>
          {description && <p className="text-xs">{description}</p>}
        </div>
      </TableCell>
    </TableRow>
  );
}

export function TableErrorState({
  message = "Не удалось загрузить данные",
  onRetry,
  colSpan,
}: {
  message?: string;
  onRetry: () => void;
  colSpan: number;
}) {
  return (
    <TableRow className="hover:bg-transparent">
      <TableCell colSpan={colSpan} className="h-56 text-center">
        <div className="flex flex-col items-center justify-center gap-3 text-muted-foreground">
          <AlertCircle className="size-8" />
          <p className="text-sm font-medium text-foreground">{message}</p>
          <Button variant="outline" size="sm" onClick={onRetry}>
            <RotateCw className="size-3.5" />
            Повторить
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );
}

export function TableSkeletonRows({ rows = 6, columns }: { rows?: number; columns: number }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <TableRow key={rowIndex} className="hover:bg-transparent">
          {Array.from({ length: columns }).map((__, colIndex) => (
            <TableCell key={colIndex}>
              <Skeleton className="h-5 w-full max-w-[10rem]" />
            </TableCell>
          ))}
        </TableRow>
      ))}
    </>
  );
}
