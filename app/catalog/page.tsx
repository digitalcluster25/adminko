"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { ImageIcon, Plus, Search, X } from "lucide-react";
import { AppTopbar } from "@/components/app-topbar";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { SortableHeader, type SortDirection } from "@/components/data-table/sortable-header";
import { RowActions } from "@/components/data-table/row-actions";
import { BulkActionsBar } from "@/components/data-table/bulk-actions-bar";
import { TableEmptyState } from "@/components/data-table/table-states";
import { MultiSelectFilter } from "@/components/data-table/multi-select-filter";
import { PriceRangeFilter } from "@/components/data-table/price-range-filter";
import { PaginationBar } from "@/components/data-table/pagination-bar";
import { ActiveFiltersBar } from "@/components/data-table/active-filters-bar";
import { ProductQuickView } from "@/components/catalog/product-quick-view";
import { ConfirmDialog } from "@/components/data-table/confirm-dialog";
import { TableBulkBarAnchor } from "@/components/data-table/table-bulk-bar-anchor";
import { mockBrands, mockCategories, mockProducts, type Product } from "@/lib/mock/data";

const PAGE_SIZE_OPTIONS = [10, 20, 50] as const;
type SortKey = "name" | "price" | null;
type PublishedFilter = "all" | "published" | "draft";

function useDebouncedValue<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = React.useState(value);
  React.useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

export default function CatalogPage() {
  const router = useRouter();
  const [products, setProducts] = React.useState<Product[]>(mockProducts);

  const [selectedCategories, setSelectedCategories] = React.useState<Set<string>>(new Set());
  const [selectedBrands, setSelectedBrands] = React.useState<Set<string>>(new Set());
  const [priceRange, setPriceRange] = React.useState<[number, number] | null>(null);
  const [publishedFilter, setPublishedFilter] = React.useState<PublishedFilter>("all");
  const [searchInput, setSearchInput] = React.useState("");
  const debouncedSearch = useDebouncedValue(searchInput, 250);

  const [sortKey, setSortKey] = React.useState<SortKey>(null);
  const [sortDir, setSortDir] = React.useState<SortDirection>(null);
  const [selected, setSelected] = React.useState<Set<number>>(new Set());
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState<number>(PAGE_SIZE_OPTIONS[0]);
  const [quickViewId, setQuickViewId] = React.useState<number | null>(null);
  const [deleteOneId, setDeleteOneId] = React.useState<number | null>(null);
  const [bulkDeleteOpen, setBulkDeleteOpen] = React.useState(false);

  const priceBounds = React.useMemo<[number, number]>(() => {
    if (products.length === 0) return [0, 0];
    return [
      Math.min(...products.map((p) => p.priceMin)),
      Math.max(...products.map((p) => p.priceMax)),
    ];
  }, [products]);

  const activeSearch = debouncedSearch.trim().length >= 3 ? debouncedSearch.trim().toLowerCase() : "";

  const filtered = React.useMemo(() => {
    let list = products;
    if (selectedCategories.size > 0) list = list.filter((p) => selectedCategories.has(p.category));
    if (selectedBrands.size > 0) list = list.filter((p) => selectedBrands.has(p.brand));
    if (priceRange) {
      list = list.filter((p) => p.priceMax >= priceRange[0] && p.priceMin <= priceRange[1]);
    }
    if (publishedFilter !== "all") {
      list = list.filter((p) => (publishedFilter === "published" ? p.published : !p.published));
    }
    if (activeSearch) {
      list = list.filter(
        (p) => p.name.toLowerCase().includes(activeSearch) || p.sku.toLowerCase().includes(activeSearch)
      );
    }
    if (sortKey && sortDir) {
      list = [...list].sort((a, b) => {
        const av = sortKey === "name" ? a.name : a.priceMin;
        const bv = sortKey === "name" ? b.name : b.priceMin;
        const cmp = av < bv ? -1 : av > bv ? 1 : 0;
        return sortDir === "asc" ? cmp : -cmp;
      });
    }
    return list;
  }, [products, selectedCategories, selectedBrands, priceRange, publishedFilter, activeSearch, sortKey, sortDir]);

  // Сброс страницы при смене фильтров — на рендере, без эффекта.
  const [resetKey, setResetKey] = React.useState<unknown[]>([]);
  const nextKey = [selectedCategories, selectedBrands, priceRange, publishedFilter, activeSearch, pageSize];
  if (nextKey.some((v, i) => v !== resetKey[i])) {
    setResetKey(nextKey);
    setPage(1);
  }

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const pageItems = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const quickViewProduct = products.find((p) => p.id === quickViewId) ?? null;

  function handleSort(key: Exclude<SortKey, null>) {
    if (sortKey !== key) {
      setSortKey(key);
      setSortDir("asc");
    } else if (sortDir === "asc") {
      setSortDir("desc");
    } else {
      setSortKey(null);
      setSortDir(null);
    }
  }

  function toggleSelectAll() {
    setSelected((prev) =>
      prev.size === pageItems.length ? new Set() : new Set(pageItems.map((p) => p.id))
    );
  }

  function toggleSelectRow(id: number) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function togglePublished(id: number) {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, published: !p.published } : p)));
  }

  function bulkSetPublished(value: boolean) {
    setProducts((prev) => prev.map((p) => (selected.has(p.id) ? { ...p, published: value } : p)));
    setSelected(new Set());
  }

  function bulkDelete() {
    setProducts((prev) => prev.filter((p) => !selected.has(p.id)));
    setSelected(new Set());
    setBulkDeleteOpen(false);
  }

  function deleteOne(id: number) {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setDeleteOneId(null);
  }

  const deleteOneProduct = products.find((p) => p.id === deleteOneId) ?? null;

  const selectAllState: boolean | "indeterminate" =
    selected.size === 0 ? false : selected.size === pageItems.length ? true : "indeterminate";

  const publishedFilterLabels: Record<Exclude<PublishedFilter, "all">, string> = {
    published: "Вкл: опубликован",
    draft: "Вкл: черновик",
  };

  const filterChips = [
    ...[...selectedCategories].map((value) => ({
      key: `cat-${value}`,
      label: `Категория: ${value}`,
      onRemove: () =>
        setSelectedCategories((prev) => {
          const next = new Set(prev);
          next.delete(value);
          return next;
        }),
    })),
    ...[...selectedBrands].map((value) => ({
      key: `brand-${value}`,
      label: `Бренд: ${value}`,
      onRemove: () =>
        setSelectedBrands((prev) => {
          const next = new Set(prev);
          next.delete(value);
          return next;
        }),
    })),
    ...(priceRange
      ? [
          {
            key: "price",
            label: `Цена: $${priceRange[0]}–${priceRange[1]}`,
            onRemove: () => setPriceRange(null),
          },
        ]
      : []),
    ...(publishedFilter !== "all"
      ? [
          {
            key: "published",
            label: publishedFilterLabels[publishedFilter],
            onRemove: () => setPublishedFilter("all"),
          },
        ]
      : []),
    ...(activeSearch
      ? [
          {
            key: "search",
            label: `Поиск: «${debouncedSearch.trim()}»`,
            onRemove: () => setSearchInput(""),
          },
        ]
      : []),
  ];

  function clearAllFilters() {
    setSelectedCategories(new Set());
    setSelectedBrands(new Set());
    setPriceRange(null);
    setPublishedFilter("all");
    setSearchInput("");
  }


  return (
    <>
      <AppTopbar title="Каталог" />
      <main className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Поиск по SKU и названию…"
              className="h-8 w-56 pl-8 pr-7"
            />
            {searchInput.length > 0 && (
              <button
                type="button"
                onClick={() => setSearchInput("")}
                aria-label="Очистить поиск"
                className="absolute top-1/2 right-1.5 -translate-y-1/2 rounded-full p-0.5 text-muted-foreground hover:bg-accent hover:text-foreground"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>
          <MultiSelectFilter
            placeholder="Все категории"
            options={mockCategories.map((c) => ({ value: c.name, label: c.name }))}
            selected={selectedCategories}
            onChange={setSelectedCategories}
          />
          <MultiSelectFilter
            placeholder="Все бренды"
            options={mockBrands.map((b) => ({ value: b.name, label: b.name }))}
            selected={selectedBrands}
            onChange={setSelectedBrands}
          />
          <PriceRangeFilter bounds={priceBounds} value={priceRange} onChange={setPriceRange} />
          <Select value={publishedFilter} onValueChange={(v) => setPublishedFilter(v as PublishedFilter)}>
            <SelectTrigger size="sm" className="w-36">
              <SelectValue placeholder="Вкл" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Вкл: все</SelectItem>
              <SelectItem value="published">Только опубликованные</SelectItem>
              <SelectItem value="draft">Только черновики</SelectItem>
            </SelectContent>
          </Select>
          <div className="ml-auto">
            <Button size="sm" onClick={() => router.push("/catalog/product/new")}>
              <Plus />
              Новый товар
            </Button>
          </div>
        </div>

        <ActiveFiltersBar chips={filterChips} onClearAll={clearAllFilters} />

        <TableBulkBarAnchor
          visible={selected.size > 0}
          bar={
            <BulkActionsBar
              count={selected.size}
              onEnable={() => bulkSetPublished(true)}
              onDisable={() => bulkSetPublished(false)}
              onDelete={() => setBulkDeleteOpen(true)}
              onClear={() => setSelected(new Set())}
            />
          }
        >
        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-10">
                  <Checkbox
                    checked={selectAllState}
                    onCheckedChange={toggleSelectAll}
                    aria-label="Выбрать все видимые"
                    disabled={pageItems.length === 0}
                  />
                </TableHead>
                <TableHead className="w-14" />
                <TableHead>SKU</TableHead>
                <TableHead>
                  <SortableHeader
                    label="Название"
                    direction={sortKey === "name" ? sortDir : null}
                    onSort={() => handleSort("name")}
                  />
                </TableHead>
                <TableHead>Бренд</TableHead>
                <TableHead>Категория</TableHead>
                <TableHead className="text-right">
                  <SortableHeader
                    label="Розница, $"
                    direction={sortKey === "price" ? sortDir : null}
                    onSort={() => handleSort("price")}
                    align="right"
                  />
                </TableHead>
                <TableHead className="text-center">Вкл</TableHead>
                <TableHead className="w-20" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {pageItems.length === 0 ? (
                <TableEmptyState
                  colSpan={9}
                  description="Попробуйте изменить фильтры или запрос поиска."
                />
              ) : (
                pageItems.map((product) => (
                  <TableRow key={product.id} data-state={selected.has(product.id) ? "selected" : undefined}>
                    <TableCell>
                      <Checkbox
                        checked={selected.has(product.id)}
                        onCheckedChange={() => toggleSelectRow(product.id)}
                        aria-label={`Выбрать ${product.name}`}
                      />
                    </TableCell>
                    <TableCell>
                      <div className="flex size-9 items-center justify-center rounded-md bg-muted text-muted-foreground">
                        <ImageIcon className="size-4" />
                      </div>
                    </TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">{product.sku}</TableCell>
                    <TableCell>
                      <button
                        onClick={() => setQuickViewId(product.id)}
                        className="text-left font-medium hover:underline underline-offset-2"
                      >
                        {product.name}
                      </button>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{product.brand}</TableCell>
                    <TableCell className="text-muted-foreground">{product.category}</TableCell>
                    <TableCell className="text-right tabular-nums">
                      {product.priceMin === product.priceMax
                        ? `$${product.priceMin}`
                        : `$${product.priceMin}–${product.priceMax}`}
                    </TableCell>
                    <TableCell className="text-center">
                      <Switch
                        checked={product.published}
                        onCheckedChange={() => togglePublished(product.id)}
                        aria-label={product.published ? "Опубликован" : "Черновик"}
                      />
                    </TableCell>
                    <TableCell>
                      <RowActions
                        onEdit={() => router.push(`/catalog/product/${product.id}`)}
                        onDelete={() => setDeleteOneId(product.id)}
                      />
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
        </TableBulkBarAnchor>

        <div className="flex flex-col items-center gap-2">
          <div className="flex w-full items-center justify-center gap-4">
            <p className="text-xs text-muted-foreground">
              Показано {pageItems.length === 0 ? 0 : (currentPage - 1) * pageSize + 1}–
              {(currentPage - 1) * pageSize + pageItems.length} из {filtered.length}
            </p>
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-muted-foreground">На странице</span>
              <Select value={String(pageSize)} onValueChange={(v) => setPageSize(Number(v))}>
                <SelectTrigger size="sm" className="w-[72px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PAGE_SIZE_OPTIONS.map((size) => (
                    <SelectItem key={size} value={String(size)}>
                      {size}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <PaginationBar page={currentPage} pageCount={pageCount} onPageChange={setPage} />
        </div>
      </main>

      <ProductQuickView
        product={quickViewProduct}
        open={quickViewId !== null}
        onOpenChange={(open) => !open && setQuickViewId(null)}
        onEdit={() => {
          if (quickViewProduct) router.push(`/catalog/product/${quickViewProduct.id}`);
        }}
      />

      <ConfirmDialog
        open={deleteOneId !== null}
        onOpenChange={(open) => !open && setDeleteOneId(null)}
        title={deleteOneProduct ? `Удалить «${deleteOneProduct.name}»?` : "Удалить товар?"}
        description="Действие необратимо."
        onConfirm={() => deleteOneId !== null && deleteOne(deleteOneId)}
      />

      <ConfirmDialog
        open={bulkDeleteOpen}
        onOpenChange={setBulkDeleteOpen}
        title={`Удалить выбранные товары (${selected.size})?`}
        description="Действие необратимо."
        onConfirm={bulkDelete}
      />
    </>
  );
}
