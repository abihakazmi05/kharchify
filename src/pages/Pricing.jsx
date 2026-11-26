import { useState } from "react";

const inr = (n) => "₹" + n.toLocaleString("en-IN");

export default function Pricing({ data }) {
  const [yearly, setYearly] = useState(false);

  return (
    <main className="page-wrap">
      <span className="new-eyebrow">{data.eyebrow}</span>
      <h1 className="page-title">{data.title}</h1>
      <p className="page-sub">{data.subtitle}</p>

      <div className="toggle">
        <button className={!yearly ? "on" : ""} onClick={() => setYearly(false)}>
          {data.billing.monthly}
        </button>
        <button className={yearly ? "on" : ""} onClick={() => setYearly(true)}>
          {data.billing.yearly}
        </button>
      </div>

      <div className="plan-grid">
        {data.plans.map((p) => (
          <article className={p.popular ? "plan popular" : "plan"} key={p.name}>
            {p.popular && <span className="flag">Most popular</span>}
            <h3>{p.name}</h3>
            <div className="price">
              {inr(yearly ? p.yearly : p.monthly)}
              <small>{p.monthly === 0 ? "" : yearly ? " / year" : " / month"}</small>
            </div>
            <p className="plan-note">{p.note}</p>
            <ul>
              {p.points.map((x) => <li key={x}>{x}</li>)}
            </ul>
            <button className="new-primary plan-btn">{p.cta}</button>
          </article>
        ))}
      </div>

      <div className="guarantee">
  <span>{data.guarantee.icon}</span>
  <b>{data.guarantee.title}</b>
  <p>{data.guarantee.text}</p>
</div>
 <h2 className="pricing-section-title">
  {data.table.title}
</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>{data.table.head.map((h) => <th key={h}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {data.table.rows.map((r) => (
              <tr key={r[0]}>
                {r.map((c, i) => <td key={i}>{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <section className="page-faq">
        {data.faqs.map((f) => (
          <details key={f.q} className="new-faq-item">
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>
    </main>
  );
}