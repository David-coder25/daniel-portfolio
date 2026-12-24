import { media } from "../../data/portfolio";
import { ButtonLink } from "../ui/ButtonLink";

export function HeroSection() {
  return (
    <section className="hero" id="top">
      <div className="hero-grid" />
      <div className="hero-glow" />
      <div className="lens-wrap" aria-hidden="true">
        <div className="orbit orbit-one">
          <span />
        </div>
        <div className="orbit orbit-two">
          <span />
        </div>
        <div className="lens">
          <div className="lens-ring">
            <div className="lens-glass">
              <i />
            </div>
          </div>
        </div>
        <div className="floating-frame frame-one">
          <img src={media.carWide} alt="" />
        </div>
        <div className="floating-frame frame-two">
          <img src={media.abstract} alt="" />
        </div>
      </div>
      <div className="hero-content">
        <h1>
          <span>Daniel T</span>
        </h1>
        <div className="hero-highlights">
          <span className="hero-highlight">Freelance Video Editor</span>
          <span className="hero-highlight">Remote Worldwide</span>
        </div>
        <p className="hero-message">Videos that hold attention.</p>
        <div className="hero-bottom">
          <div className="hero-summary">
            <p>
              Travel vlogs, YouTube videos and AI UGC ads, edited for retention.
            </p>
          </div>
          <div className="hero-actions">
            <ButtonLink href="#work">WATCH MY WORK</ButtonLink>
            <ButtonLink href="#contact" secondary>
              HIRE ME
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
