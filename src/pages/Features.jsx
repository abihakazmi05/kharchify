import { Link } from "react-router-dom";
const statusClass = {
  "Available": "ok",
  "Partly available": "part",
  "Planned": "plan",
};

export default function Features({ data }) {
  return (
    <main className="page-wrap">
      <span className="new-eyebrow">{data.eyebrow}</span>
      <h1 className="page-title">{data.title}</h1>
      <p className="page-sub">{data.subtitle}</p>

      <div className="stat-row">
        {data.stats.map((s) => (
          <div className="stat" key={s.label}>
            <b>{s.value}</b>
            <span>{s.label}</span>
          </div>
        ))}
      </div>

      {data.categories.map((c) => (
        <section className="cat" key={c.name}>
          <div className="cat-head">
            <h2>{c.name}</h2>
            <small>{c.items.length} features</small>
          </div>
          <div className="item-grid">
            {c.items.map((i) => (
              <div className="item" key={i.title}>
                <span>{i.title}</span>
                <em className={`pill ${statusClass[i.status]}`}>{i.status}</em>
              </div>
            ))}
          </div>
        </section>
      ))}
      <div className="features-bottom-cta">
  <Link to="/download" className="features-download-btn">
    Experience all features on Android <span>→</span>
  </Link>
</div>
    </main>
  );
}