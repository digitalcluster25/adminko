"use client";

import * as React from "react";
import { Check, ChevronDown, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

// Мультивыбор для фильтров таблиц (категория/бренд и т.п.) — переиспользуемый
// примитив: Popover + Command со списком чекбокс-пунктов. Триггер показывает
// плейсхолдер, когда ничего не выбрано, название одного значения при выборе
// одного, и счётчик — при нескольких.
export function MultiSelectFilter({
  placeholder,
  options,
  selected,
  onChange,
  className,
}: {
  placeholder: string;
  options: { value: string; label: string }[];
  selected: Set<string>;
  onChange: (next: Set<string>) => void;
  className?: string;
}) {
  const [open, setOpen] = React.useState(false);

  function toggle(value: string) {
    const next = new Set(selected);
    if (next.has(value)) next.delete(value);
    else next.add(value);
    onChange(next);
  }

  const triggerLabel =
    selected.size === 0
      ? placeholder
      : selected.size === 1
        ? options.find((o) => o.value === [...selected][0])?.label ?? placeholder
        : `${placeholder.replace(/^Все /, "")}: ${selected.size}`;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className={"min-w-40 justify-between font-normal " + (className ?? "")}
        >
          <span className="truncate">{triggerLabel}</span>
          <ChevronDown className="opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-56 p-0" align="start">
        <Command>
          <CommandInput placeholder="Поиск…" />
          <CommandList>
            <CommandEmpty>Ничего не найдено</CommandEmpty>
            <CommandGroup>
              {options.map((option) => {
                const isSelected = selected.has(option.value);
                return (
                  <CommandItem key={option.value} onSelect={() => toggle(option.value)}>
                    <div
                      className={
                        "flex size-4 items-center justify-center rounded-sm border " +
                        (isSelected ? "bg-primary border-primary text-primary-foreground" : "opacity-50")
                      }
                    >
                      {isSelected && <Check className="size-3" />}
                    </div>
                    <span>{option.label}</span>
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </CommandList>
          {selected.size > 0 && (
            <div className="border-t p-1">
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-center text-muted-foreground"
                onClick={() => onChange(new Set())}
              >
                <X />
                Сбросить
              </Button>
            </div>
          )}
        </Command>
      </PopoverContent>
    </Popover>
  );
}
