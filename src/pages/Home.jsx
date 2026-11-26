
import { Link } from "react-router-dom";
import {
  ArrowUpRight, Receipt, Wallet, Package, Users,
  Smartphone, ChevronDown, TrendingUp, TrendingDown,
} from "lucide-react";

const iconMap = { Receipt, Wallet, Package, Users, Smartphone };

export default function Home({ data }) {
  if (!data) return <p>Loading...</p>;

  const ticker = data.ticker || [];
  const loop = [...ticker, ...ticker];

  return (
    <main className="hm">
      <section className="hm-hero">
        <div className="hm-glow g-a" />
        <div className="hm-glow g-b" />

        <div className="hm-wrap hm-hero-in">
          <span className="hm-pill"><i /> {data.tag}</span>

          <h1>{data.hero.title}</h1>
          <p>{data.hero.description}</p>

          <div className="hm-actions">
            <Link to="/download" className="hm-btn hm-btn-main">
              {data.hero.button} <ArrowUpRight size={18} />
            </Link>
            <a href="#steps" className="hm-btn hm-btn-ghost">
              {data.hero.secondaryButton}
            </a>
          </div>

          <div className="hm-chips">
            {data.hero.trustPoints.map((point) => (
              <span key={point}>
                <span className="hm-check">✓</span> {point}
              </span>
            ))}
          </div>

          <div className="hm-chips">
            <div>
              <small>{data.preview.salesLabel}</small>
              <b>{data.preview.sales}</b>
              <small>{data.preview.salesNote}</small>
            </div>
            <div>
              <small>{data.preview.dueLabel}</small>
              <b className="warm">{data.preview.due}</b>
              <small>{data.preview.dueNote}</small>
            </div>
            <div>
              <small>{data.preview.recentBills}</small>
              <b>{data.preview.bills.length} bills</b>
            </div>
          </div>

         
<div className="hm-bills">
  <div className="hm-bills-head">
    <div>
      <span className="hm-bills-label">TRANSACTION HISTORY</span>
      <h3>{data.preview.recentBills}</h3>
    </div>
    <Link to="/features" className="hm-bills-link">
      See all <ArrowUpRight size={15} />
    </Link>
  </div>

  <div className="hm-bills-list">
    {data.preview.bills.map((bill, index) => (
      <div className="hm-bill" key={bill.name}>
        <span className="hm-bill-avatar">{bill.initial}</span>

        <div className="hm-bill-info">
          <b>{bill.name}</b>
          <small>{bill.detail}</small>
        </div>

        <strong>{bill.amount}</strong>
      </div>
    ))}
  </div>

  <div className="hm-bills-footer">
    <span className="hm-check">✓</span>
    {data.preview.note}
  </div>
</div>
</div> {/* hm-wrap hm-hero-in close */}


        <div className="hm-ticker" aria-label="Sample mandi rates">
          <div className="hm-track">
            {loop.map((t, i) => (
              <span className="hm-tick" key={i}>
                {t.name} <b>₹{t.rate}/kg</b>
                {t.up
                  ? <TrendingUp size={15} className="up" />
                  : <TrendingDown size={15} className="down" />}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="hm-sec">
        <div className="hm-wrap">
          <span className="hm-eyebrow">WHAT YOU GET</span>
          <h2>{data.featuresHeading}</h2>
          <p>{data.featuresSubtitle}</p>

          <div className="hm-feat">
            {data.features.map((f) => {
              const Icon = iconMap[f.icon];
              return (
                <article className="hm-card" key={f.number}>
                  <span className="hm-ico">
                    {Icon && <Icon size={24} />}
                  </span>
                  <span className="hm-num">{f.number}</span>
                  <h3>{f.title}</h3>
                  <p>{f.description}</p>
                  <Link to="/features">
                    Explore <ArrowUpRight size={15} />
                  </Link>
                </article>
              );
            })}
          </div>
          <Link to="/features">{data.featuresLink}</Link>
        </div>
      </section>

      <section className="hm-sec hm-alt" id="steps">
        <div className="hm-wrap">
          <span className="hm-eyebrow">GET STARTED</span>
          <h2>{data.stepsHeading}</h2>
          <p>{data.stepsSubtitle}</p>

          <ol className="hm-steps">
            {data.steps.map((s) => {
              const Icon = iconMap[s.icon];
              return (
                <li key={s.number}>
                  <span className="hm-dot">{s.number}</span>
                  {Icon && <Icon size={26} />}
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </li>
              );
            })}
          </ol>
          <Link to="/help">{data.stepsLink}</Link>
        </div>
      </section>

      <section className="hm-sec">
        <div className="hm-wrap hm-narrow">
          <span className="hm-eyebrow">QUESTIONS PEOPLE ASK.</span>
          <h2>{data.faqHeading}</h2>

          {data.faqs.map((f) => (
            <details className="hm-faq" key={f.q}>
              <summary>
                {f.q}<ChevronDown size={19} />
              </summary>
              <p>{f.a || "Please contact Kharchify support for more information."}</p>
            </details>
          ))}
        </div>
      </section>

     <section className="hm-wrap">
  <div className="hm-cta">
    <span>{data.cta?.tag || "READY WHEN YOU ARE"}</span>
    <h2>{data.cta?.title || "Make your first bill the easy way."}</h2>
    <p>{data.cta?.description || "Start your free 30-day trial today."}</p>
    <Link to="/download" className="hm-btn hm-btn-light">
      {data.cta?.button || "Get Kharchify"} <ArrowUpRight size={18} />
    </Link>
  </div>
</section>
    </main>
  );
}
