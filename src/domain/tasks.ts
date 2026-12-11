export const completed = (rows: { done: boolean }[]) =>
  rows.filter((t) => t.done).length;
