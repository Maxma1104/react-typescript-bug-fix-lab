import { useEffect, useRef, useState } from "react";

export type SearchResult = { id: string; label: string };

type Props = {
  search: (query: string) => Promise<SearchResult[]>;
};

export function SearchRaceFix({ search }: Props) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const latestRequest = useRef(0);

  useEffect(() => {
    const requestId = ++latestRequest.current;
    if (!query) {
      setResults([]);
      return;
    }

    void search(query).then((nextResults) => {
      if (requestId === latestRequest.current) setResults(nextResults);
    });
  }, [query, search]);

  return (
    <div>
      <label>
        Search packages
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      <ul aria-label="Search results">
        {results.map((result) => (
          <li key={result.id}>{result.label}</li>
        ))}
      </ul>
    </div>
  );
}
