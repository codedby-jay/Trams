import { SemiCircle, SquiggleLeft } from "../Decorations/Squiggle";
import "./Hero.css";

const AVATARS = [
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&h=120&fit=crop",
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&h=120&fit=crop",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop",
  "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=120&h=120&fit=crop",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop",
];

export default function Hero() {
  return (
    <section id="home" className="hero section">
      <div className="container hero__inner">
        <SquiggleLeft className="hero__squiggle hero__squiggle--left" />
        <SemiCircle className="hero__semi hero__semi--right" />

        <div className="hero__content">
          <h1 className="hero__title">
            The thinkers and doers were{" "}
            <span className="hero__highlight-wrap">
              <span className="hero__highlight-bg" aria-hidden="true" />
              <span className="hero__highlight">changing</span>
            </span>{" "}
            the status Quo with
          </h1>
          <p className="hero__subtitle">
            We partner with ambitious teams to design products, shape strategy,
            and deliver experiences that move people forward.
          </p>
          <p className="hero__subtitle hero__subtitle--second">
            From insight to execution, we help you build what comes next.
          </p>
        </div>

        <div className="hero__avatars" aria-hidden="true">
          {AVATARS.map((src, i) => (
            <div
              key={src}
              className="hero__avatar"
              style={{ "--i": i }}
            >
              <img src={src} alt="" loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
