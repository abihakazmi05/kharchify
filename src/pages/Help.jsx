import { useState } from "react";

export default function Help({ data }) {
  const all = data.groups.flatMap((g) => g.articles);
  const [activeId, setActiveId] = useState(all[0].id);
  const article = all.find((a) => a.id === activeId);

  return (
    <main className="page-wrap">
      <span className="new-eyebrow">{data.eyebrow}</span>
      <h1 className="page-title">{data.title}</h1>
      <p className="page-sub">{data.subtitle}</p>

      <div className="help-layout">
        <aside className="help-side">
          {data.groups.map((g) => (
            <div className="help-group" key={g.name}>
              <h4>{g.name}</h4>
              {g.articles.map((a) => (
                <button
                  key={a.id}
                  className={a.id === activeId ? "help-link on" : "help-link"}
                  onClick={() => setActiveId(a.id)}
                >
                  {a.title}
                </button>
              ))}
            </div>
          ))}
        </aside>

        <article className="help-main">
          <h2>{article.title}</h2>
          <p className="help-intro">{article.intro}</p>
          {article.sections.map((s) => (
            <section key={s.id}>
              <h3 id={s.id}>{s.heading}</h3>
              <p>{s.text}</p>
            </section>
          ))}
        </article>

        <aside className="help-toc">
          <h4>On this page</h4>
          {article.sections.map((s) => (
            <a key={s.id} href={`#${s.id}`}>{s.heading}</a>
          ))}
        </aside>
      </div>
    </main>
  );
}