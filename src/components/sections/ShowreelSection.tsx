import { media } from "../../data/portfolio"

import { SectionHeader } from "../ui/SectionHeader"

export function ShowreelSection() {
  return (
    <section className="showreel shell">
      <SectionHeader
        eyebrow="[ FEATURE PRESENTATION ]"
        title="THE SHOWREEL"
        copy="One minute. A collection of cuts, transitions, motion graphics and visual moments that represent how I think behind the timeline."
      />
      <div className="showreel-player reveal">
        <img src={media.editor} alt="Dark professional editing suite" />
        <div className="player-ui">
          <span>
            REC <i />
          </span>
          <span>00:00:01:24</span>
        </div>
        <button aria-label="Play showreel" className="showreel-play">
          <span>PLAY</span>
          <small>SHOWREEL</small>
        </button>
        <div className="player-timeline">
          <span />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
    </section>
  )
}
