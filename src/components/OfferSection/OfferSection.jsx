import { useState } from "react";
import "./OfferSection.css";

const NEWS_ITEMS = [
  { date: "2023.08.11", title: "Other information from system" },
  { date: "2023.09.02", title: "Latest updates on our platform" },
  { date: "2023.10.15", title: "Community insights and trends" },
];

const ACCORDION_ITEMS = [
  {
    id: "collab",
    title: "Collaborative & partnership",
    content:
      "We work side by side with your team to align goals, share expertise, and deliver outcomes that scale beyond a single project.",
    defaultOpen: true,
  },
  {
    id: "weight",
    title: "We talk about our weight",
    content:
      "Transparency matters. We discuss scope, timelines, and trade-offs openly so everyone stays aligned from kickoff to launch.",
  },
  {
    id: "digital",
    title: "Filling digital confidence",
    content:
      "From research to rollout, we help you build digital products that earn trust—with clear UX, solid engineering, and measurable impact.",
    hasAccent: true,
  },
];

export default function OfferSection() {
  const [openId, setOpenId] = useState("collab");

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="services" className="offer section">
      <div className="container">
        <h2 className="offer__title">
          What we <span className="offer__underline-wrap">can</span> offer you!
        </h2>

        <div className="offer__grid">
          <ul className="offer__news">
            {NEWS_ITEMS.map((item) => (
              <li key={item.date} className="offer__news-item">
                <span className="offer__date">{item.date}</span>
                <span className="offer__news-title">{item.title}</span>
              </li>
            ))}
          </ul>

          <div className="offer__accordion">
            {ACCORDION_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`offer__panel ${isOpen ? "offer__panel--open" : ""}`}
                >
                  <button
                    type="button"
                    className="offer__panel-header"
                    onClick={() => toggle(item.id)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.title}</span>
                    <span className="offer__icon" aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <div className="offer__panel-body">
                    <p>{item.content}</p>
                    {item.hasAccent && (
                      <div className="offer__accent-shape" aria-hidden="true" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
