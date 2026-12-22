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
          <span>DANIEL T.</span>
          <span>FREELANCE VIDEO EDITOR</span>
          <span>AVAILABLE FOR REMOTE PROJECTS, WORLDWIDE</span>
        </div>
        <h1>
          <span>I EDIT TRAVEL VLOGS</span>
          <span>VIEWERS ACTUALLY FINISH</span>
          <span>
            & VIDEOS + <em>AI UGC ADS.</em>
          </span>
        </h1>
        <div className="hero-bottom">
          <div className="hero-summary">
            <p>
              I edit travel vlogs viewers actually finish — and YouTube videos &
              AI UGC ads built to hold attention. Four years of editing focused
              on retention, with strong hooks, tight pacing, captions, sound and
              color that keep people watching to the end. Upload-ready delivery
              — edit, captions, color & sound in one package.
            </p>
            <div className="hero-highlights">
              <span>
                <strong>4+ years</strong> professional video editing
              </span>
              <span>
                <strong>Remote:</strong> Tirunelveli, India, clients worldwide
              </span>
              <span>
                <strong>3 tools:</strong> DaVinci Resolve, Premiere Pro, After
                Effects
              </span>
            </div>
          </div>
          <div className="hero-actions">
            <ButtonLink href="#work">WATCH MY WORK</ButtonLink>
            <ButtonLink href="#contact" secondary>
              HIRE ME
            </ButtonLink>
          </div>
        </div>
      </div>
      <div className="hero-rail">
        <span>4+ YEARS PROFESSIONAL VIDEO EDITING</span>
        <span>REMOTE: TIRUNELVELI, INDIA · WORLDWIDE</span>
        <a href="#intro">SCROLL TO EXPLORE ↓</a>
      </div>
    </section>
  )
}
