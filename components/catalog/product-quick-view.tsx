"use client";

import { ImageIcon, Pencil } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import type { Product } from "@/lib/mock/data";

// Боковая панель быстрого просмотра товара (см. "Экранные спецификации"
// → "Боковая панель быстрого просмотра (клик по названию)"). На этом
// этапе — только просмотр + переход в полный редактор (заглушка "Товар",
// см. ADR/решение 2026-09-17); инлайн-правка полей — добавится вместе с
// реальным Product API.
export function ProductQuickView({
  product,
  open,
  onOpenChange,
  onEdit,
}: {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onEdit: () => void;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="sm:max-w-md">
        {product && (
          <>
            <SheetHeader>
              <div className="mb-2 flex h-40 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                <ImageIcon className="size-8" />
              </div>
              <SheetTitle>{product.name}</SheetTitle>
              <SheetDescription>{product.sku}</SheetDescription>
            </SheetHeader>

            <div className="flex flex-col gap-3 px-4 text-sm">
              <div className="flex items-center gap-2">
                <Badge variant={product.published ? "default" : "secondary"}>
                  {product.published ? "Опубликован" : "Черновик"}
                </Badge>
              </div>
              <dl className="grid grid-cols-2 gap-y-2 rounded-lg border p-3">
                <dt className="text-muted-foreground">Бренд</dt>
                <dd className="text-right">{product.brand}</dd>
                <dt className="text-muted-foreground">Категория</dt>
                <dd className="text-right">{product.category}</dd>
                <dt className="text-muted-foreground">Цена</dt>
                <dd className="text-right tabular-nums">
                  {product.priceMin === product.priceMax
                    ? `$${product.priceMin}`
                    : `$${product.priceMin}–${product.priceMax}`}
                </dd>
              </dl>
              <p className="text-xs text-muted-foreground">
                Галерея, краткое описание и ссылки «Источник»/«Магазин» появятся вместе с
                реальными данными товара — сейчас доступны только поля из мок-каталога.
              </p>
            </div>

            <SheetFooter>
              <Button onClick={onEdit}>
                <Pencil />
                Редактировать
              </Button>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
