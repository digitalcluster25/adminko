import { ScreenPlaceholder } from "@/components/screen-placeholder";

// Заглушка редактора товара (2026-09-17). Полноценный ProductForm — этап 5
// плана (ТЗ раздел 6), зависит от миграции атрибутов. "Новый товар" и
// "Редактировать" в Каталоге ведут сюда до тех пор.
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const isNew = id === "new";
  return (
    <ScreenPlaceholder
      title={isNew ? "Новый товар" : `Товар #${id}`}
      status="Редактор товара — этап 5 плана (после миграции атрибутов), пока не реализован."
      note="Экранная спецификация уже есть в Outline («Экранные спецификации» → «Товар»), включая аудит текущей формы и список изменений."
    />
  );
}
