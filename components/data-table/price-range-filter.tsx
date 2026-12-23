"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Slider } from "@/components/ui/slider";

// Фильтр по диапазону цены: ренж-слайдер + два числовых поля. bounds —
// границы данных (min/max по всей выборке), value — выбранный диапазон
// (null = не сужен, равен bounds).
//
// Текстовые поля держат СВОЁ состояние (minText/maxText), не выводятся
// напрямую из value на каждый рендер — иначе печать по одной цифре
// (например "7" перед "700") на каждое нажатие немедленно зажимается
// clamp'ом к границе другого поля и обратно к bounds, стирая то, что
// печатает пользователь. Слайдер (drag, не печать) по-прежнему коммитит
// сразу. Текстовые поля коммитят по blur/Enter, тогда же нормализуются
// (клампятся к bounds, min/max меняются местами при необходимости).
export function PriceRangeFilter({
  bounds,
  value,
  onChange,
}: {
  bounds: [number, number];
  value: [number, number] | null;
  onChange: (next: [number, number] | null) => void;
}) {
  const [open, setOpen] = React.useState(false);
  const current = value ?? bounds;
  const isActive = value !== null;

  const [minText, setMinText] = React.useState(String(current[0]));
  const [maxText, setMaxText] = React.useState(String(current[1]));

  // Поля синхронизируются со значением в момент открытия попапа
  // (не на каждый ре-рендер, чтобы не мешать печати).
  function handleOpenChange(next: boolean) {
    if (next) {
      setMinText(String(current[0]));
      setMaxText(String(current[1]));
    }
    setOpen(next);
  }

  function normalize(nextMin: number, nextMax: number) {
    const lo = Math.max(bounds[0], Math.min(nextMin, nextMax));
    const hi = Math.min(bounds[1], Math.max(nextMin, nextMax));
    const result: [number, number] = [lo, hi];
    onChange(result[0] === bounds[0] && result[1] === bounds[1] ? null : result);
    setMinText(String(result[0]));
    setMaxText(String(result[1]));
  }

  function commitFromText() {
    const min = Number(minText);
    const max = Number(maxText);
    normalize(Number.isFinite(min) ? min : bounds[0], Number.isFinite(max) ? max : bounds[1]);
  }

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="min-w-44 justify-between font-normal">
          <span className="truncate">
            {isActive ? `Цена: $${current[0]}–${current[1]}` : "Цена, розница"}
          </span>
          <ChevronDown className="opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-72 p-4" align="start">
        <div className="flex flex-col gap-4">
          <Slider
            min={bounds[0]}
            max={bounds[1]}
            step={1}
            value={current}
            onValueChange={(v) => normalize(v[0], v[1])}
          />
          <div className="flex items-center gap-2">
            <div className="flex-1">
              <Label htmlFor="price-min" className="mb-1 text-xs text-muted-foreground">
                От, $
              </Label>
              <Input
                id="price-min"
                type="number"
                value={minText}
                onChange={(e) => setMinText(e.target.value)}
                onBlur={commitFromText}
                onKeyDown={(e) => e.key === "Enter" && commitFromText()}
              />
            </div>
            <span className="mt-5 text-muted-foreground">—</span>
            <div className="flex-1">
              <Label htmlFor="price-max" className="mb-1 text-xs text-muted-foreground">
                До, $
              </Label>
              <Input
                id="price-max"
                type="number"
                value={maxText}
                onChange={(e) => setMaxText(e.target.value)}
                onBlur={commitFromText}
                onKeyDown={(e) => e.key === "Enter" && commitFromText()}
              />
            </div>
          </div>
          {isActive && (
            <Button variant="ghost" size="sm" onClick={() => onChange(null)}>
              Сбросить диапазон
            </Button>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
