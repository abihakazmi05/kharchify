
import { useState } from "react";

export default function Account({ data }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <main className="page-wrap account-page">
      <span className="new-eyebrow">{data.eyebrow}</span>
      <h1 className="page-title">{data.title}</h1>
      <p className="page-sub">{data.subtitle}</p>

      <form className="form-card" onSubmit={submit}>
        <label htmlFor="email">{data.emailLabel}</label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
        />

        <label htmlFor="password">{data.passwordLabel}</label>
        <input
          id="password"
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
        />

        <button className="new-primary" type="submit">
          {data.button}
        </button>

        {sent && <p className="form-note">{data.demoNote}</p>}

        <div className="account-options">
          <a href="/forgot-password">Forgot Password?</a>
          <span>New User? <a href="/signup">Sign Up</a></span>
        </div>
      </form>
    </main>
  );
}
