import { media } from "../../data/portfolio"
import { ButtonLink } from "../ui/ButtonLink"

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
        <div className="hero-kicker">
          <span>FREELANCE VIDEO EDITOR</span>
          <span>REMOTE WORLDWIDE</span>
        </div>
        <h1>
          <span>VIDEOS THAT</span>
          <span>
            HOLD <em>ATTENTION.</em>
          </span>
        </h1>
        <div className="hero-bottom">
          <div className="hero-summary">
            <p>
              Travel vlogs, YouTube videos and AI UGC ads, edited for
              retention.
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
  )
}
