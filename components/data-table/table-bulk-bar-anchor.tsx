"use client";

// Оборачивает таблицу и держит панель массовых действий "прилипшей"
// (position:sticky) внутри области этой таблицы, с зазором 15px от её
// нижнего края (решение 2026-09-17 — уточнение к первой версии этого
// примитива: та ставила панель ровно на 15px над низом таблицы, но
// только когда таблица целиком помещалась в экран — при прокрутке
// длинной таблицы панель пропадала из вида и появлялась только у
// самого дна. Теперь панель остаётся видимой на экране всё время, пока
// таблица прокручивается, и садится на своё законное место (15px над
// низом) только когда докрутили до конца — как и полагается sticky).
//
// Обёртка-якорь — position:sticky с bottom:15px, но h-0 (высоты не
// занимает, чтобы не раздвигать пагинацию под таблицей своим
// присутствием в потоке — сама панель внутри переполняет эту нулевую
// высоту вверх через flex items-end, не через overflow-настройки).
// pointer-events-none на обёртке (она растянута на всю ширину, даже
// там, где панели нет) + pointer-events-auto на самой панели.
export function TableBulkBarAnchor({
  visible,
  bar,
  children,
}: {
  visible: boolean;
  bar: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="relative">
      {children}
      {visible && (
        <div className="pointer-events-none sticky inset-x-0 bottom-[15px] z-20 flex h-0 w-full items-end justify-center px-4">
          <div className="pointer-events-auto w-full max-w-3xl">{bar}</div>
        </div>
      )}
    </div>
  );
}
