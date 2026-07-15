import { FilteredPaginationFix } from "./FilteredPaginationFix";
import { SearchRaceFix } from "./SearchRaceFix";
import { SingleSubmitFix } from "./SingleSubmitFix";
import "./styles.css";

const demoSearch = (query: string) =>
  new Promise<{ id: string; label: string }[]>((resolve) => {
    const latency = query.length <= 2 ? 700 : 180;
    setTimeout(
      () => resolve(
        ["React", "Redux", "Router", "TypeScript", "Vitest"]
          .filter((item) => item.toLowerCase().includes(query.toLowerCase()))
          .map((label) => ({ id: label.toLowerCase(), label })),
      ),
      latency,
    );
  });

export default function App() {
  return (
    <main>
      <header>
        <p className="eyebrow">Yuanliang Ma · React / TypeScript</p>
        <h1>Production bugs, made reproducible.</h1>
        <p className="lede">Three small failures that cause real support tickets—each fixed at the user-visible boundary and protected by an automated regression test.</p>
      </header>
      <section className="grid">
        <article><span>01 · Async race</span><h2>Latest search wins</h2><p>Slow responses can no longer overwrite newer results. Try typing “re”, then “react” quickly.</p><SearchRaceFix search={demoSearch} /></article>
        <article><span>02 · Duplicate action</span><h2>One click, one write</h2><p>Repeated input cannot create duplicate requests while saving.</p><SingleSubmitFix save={() => new Promise((resolve) => setTimeout(resolve, 600))} /></article>
        <article><span>03 · Invalid state</span><h2>Pagination stays valid</h2><p>Filtering automatically returns the user to an existing page.</p><FilteredPaginationFix items={["React", "Redux", "Router", "TypeScript", "Vitest"]} pageSize={2} /></article>
      </section>
      <footer><strong>Need one reproducible React/TypeScript issue fixed?</strong><span>Fixed scope · test evidence · build verification</span><a href="mailto:mayuanliang1104@gmail.com">mayuanliang1104@gmail.com</a></footer>
    </main>
  );
}
