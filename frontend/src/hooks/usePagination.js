import { useState } from 'react';

export default function usePagination(initialPage = 1, initialLimit = 10) {
  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);

  const nextPage = () => setPage((p) => p + 1);
  const prevPage = () => setPage((p) => Math.max(p - 1, 1));
  const goTo = (p) => setPage(Math.max(p, 1));
  const reset = () => setPage(initialPage);

  return { page, limit, setPage, setLimit, nextPage, prevPage, goTo, reset };
}