import "./Testimonials.css";

const AVATARS = [
  { src: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop", size: "sm", top: "8%", left: "12%" },
  { src: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop", size: "md", top: "15%", right: "18%" },
  { src: "https://images.unsplash.com/photo-1633332755192-727a05c4013a?w=70&h=70&fit=crop", size: "sm", bottom: "25%", left: "8%" },
  { src: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=90&h=90&fit=crop", size: "md", bottom: "12%", right: "10%" },
  { src: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=75&h=75&fit=crop", size: "sm", top: "45%", left: "5%" },
  { src: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=85&h=85&fit=crop", size: "md", top: "50%", right: "6%" },
];

export default function Testimonials() {
  return (
    <section id="portfolio" className="testimonials section">
      <div className="container">
        <h2 className="testimonials__title">
          What our customer says About Us
        </h2>

        <div className="testimonials__stage">
          {AVATARS.map((avatar, i) => (
            <div
              key={i}
              className={`testimonials__bubble testimonials__bubble--${avatar.size}`}
              style={{ top: avatar.top, left: avatar.left, right: avatar.right, bottom: avatar.bottom }}
            >
              <img src={avatar.src} alt="" loading="lazy" />
            </div>
          ))}

          <blockquote className="testimonials__quote">
            <span className="testimonials__mark testimonials__mark--open" aria-hidden="true">
              &ldquo;
            </span>
            <p>
              Working with Clarion transformed how we approach product design.
              Their team brought clarity, creativity, and a relentless focus on
              user experience. We saw measurable growth within the first quarter.
            </p>
            <span className="testimonials__mark testimonials__mark--close" aria-hidden="true">
              &rdquo;
            </span>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
