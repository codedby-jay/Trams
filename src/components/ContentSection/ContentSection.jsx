import { SquiggleRight, TriangleAccent } from "../Decorations/Squiggle";
import "./ContentSection.css";

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function ContentSection({
  id,
  variant = "left",
  title,
  description,
  imageSrc,
  imageAlt,
  glow = false,
}) {
  return (
    <section id={id} className={`content-section section content-section--${variant}`}>
      <div className="container">
        {glow && <div className="content-section__glow" aria-hidden="true" />}
        {variant === "right" && (
          <SquiggleRight className="content-section__connector" />
        )}

        <div className="content-section__grid">
          <div className="content-section__visual">
            {variant === "right" && <TriangleAccent className="content-section__triangles" />}
            <div className="content-section__image-wrap">
              <img src={imageSrc} alt={imageAlt} loading="lazy" />
            </div>
          </div>

          <div className="content-section__text">
            <h2 className="content-section__title">{title}</h2>
            <p className="content-section__desc">{description}</p>
            <a href="#services" className="read-more">
              Read more <ArrowIcon />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
