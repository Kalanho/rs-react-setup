# Decision log — Mini-shop (Task 3)

## 2026-12-28

- Decision: выбрала Zustand для глобального состояния.
- Justification: меньше boilerplate чем у Redux, не нужен Provider, встроенный persist закрывает требование с localStorage. Плюс пара с TanStack Query в Task 4 выглядит логичнее для моего стека
- Concepts explained: понял разницу — Context перерисовывает всех потребителей при любом изменении, а Zustand через селекторы перерисовывает только те компоненты, чей срез изменился. Поэтому тему кладу в Context (меняется редко), а корзину в store (меняется часто)
