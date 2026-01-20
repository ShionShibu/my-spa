import { useState, useEffect } from "react";

export default function Home() {
  const [count, setCount] = useState(0);
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    setGreeting("Welcome 👋");
  }, []);

  return (
    <main className="page">
      <section className="home-hero">
        <div className="home-text">
          <h1>{greeting}</h1>
          <p>
            This is a very simple home page with just a clean layout and a small
            counter example.
          </p>
        </div>

        <div className="home-counter-card">
          <h2>Simple Counter</h2>
          <p>Current value: <span>{count}</span></p>
          <div className="home-counter-buttons">
            <button onClick={() => setCount(count + 1)}>+ 1</button>
            <button
              onClick={() => setCount(0)}
              className="secondary"
            >
              Reset
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
