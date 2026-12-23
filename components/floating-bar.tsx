"use client";

import { useSidebar } from "@/components/ui/sidebar";

// Плавающая панель, зафиксированная у нижнего края экрана (100px от
// реального края окна браузера) — для массовых действий над выбранными
// строками таблицы и подобных временных тулбаров. Значение отступа —
// 75px от containing block (см. ниже), не 100px: приложение само
// обёрнуто в рамку с 25px отступом от реального края экрана
// (app/layout.tsx), поэтому 75px + эти 25px = 100px от настоящего края
// окна браузера — то, что просил пользователь. НЕ position:sticky — sticky-элемент
// "прилипает", только когда он был бы вытеснен вверх при скролле вниз;
// для панели, стоящей ВЫШЕ длинной таблицы, это не работает — она
// просто уезжает вместе с контентом (проверено вживую при разработке
// массовых действий Каталога). Только настоящий position:fixed даёт
// вид "висит над контентом на фиксированном расстоянии от низа экрана"
// при любой прокрутке.
//
// Контур приложения (см. app/layout.tsx) оборачивает всё в контейнер с
// transform, который становится containing block для всех
// position:fixed потомков — поэтому "экран" для fixed-элементов здесь
// это скруглённая панель приложения (как и у самого сайдбара), не
// реальный viewport браузера. Левый отступ считается от CSS-переменных
// сайдбара (--sidebar-width/--sidebar-width-icon), чтобы панель не
// перекрывала сайдбар и сама подстраивалась при сворачивании/мобильном
// режиме, без измерения DOM.
export function FloatingBar({ children }: { children: React.ReactNode }) {
  const { state, isMobile } = useSidebar();
  const paddingLeft = isMobile
    ? "0px"
    : state === "expanded"
      ? "var(--sidebar-width)"
      : "var(--sidebar-width-icon)";

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-[75px] z-30 flex justify-center px-6 transition-[padding] duration-200 ease-linear"
      style={{ paddingLeft }}
    >
      <div className="pointer-events-auto w-full max-w-3xl">{children}</div>
    </div>
  );
}
