import { useEffect, useMemo, useState } from "react";

type Props = { items: string[]; pageSize: number };

export function FilteredPaginationFix({ items, pageSize }: Props) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const filtered = useMemo(
    () => items.filter((item) => item.toLowerCase().includes(query.toLowerCase())),
    [items, query],
  );
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const validPage = Math.min(page, pageCount);

  useEffect(() => setPage(validPage), [validPage]);
  const visible = filtered.slice((validPage - 1) * pageSize, validPage * pageSize);

  return (
    <div>
      <label>
        Filter libraries
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
      <ul>{visible.map((item) => <li key={item}>{item}</li>)}</ul>
      {visible.length === 0 && <p>No results on this page</p>}
      <p>Page {validPage} of {pageCount}</p>
      <button disabled={validPage === 1} onClick={() => setPage((value) => value - 1)}>Previous page</button>
      <button disabled={validPage === pageCount} onClick={() => setPage((value) => value + 1)}>Next page</button>
    </div>
  );
}
