import Button from "../Button/Button";
import { SemiCircle, SquiggleRight } from "../Decorations/Squiggle";
import "./Newsletter.css";

export default function Newsletter() {
  return (
    <section className="newsletter section" id="blog">
      <div className="container newsletter__inner">
        <SemiCircle className="newsletter__semi" color="var(--color-lavender)" />
        <SquiggleRight className="newsletter__squiggle" />

        <h2 className="newsletter__title">Subscribe to our newsletter</h2>
        <p className="newsletter__subtitle">
          Thank you for your interest in our company
        </p>
        <Button className="newsletter__btn">Subscribe Now</Button>
      </div>
    </section>
  );
}
