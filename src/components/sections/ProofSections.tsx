import { editingSteps, processSteps, whyHighlights } from "../../data/portfolio"

import { SectionHeader } from "../ui/SectionHeader"

export function WhySection() {
  return (
    <section className="why">
      {/* <div className="shell">
        <SectionHeader
          eyebrow="[ RETENTION / PRACTICE ]"
          title="MADE TO KEEP THEM WATCHING"
          copy="Strong hooks, tight pacing and upload-ready delivery — from the first frame to the end screen."
        />
      </div> */}
      <div className="why-track">
        {whyHighlights.map((item, index) => (
          <div className="why-card" key={item}>
            <span>0{index + 1}</span>
            <h3>{item}</h3>
          </div>
        ))}
      </div>
    </section>
  )
}

export function ProcessSection() {
  return (
    <section className="process shell" id="process">
      <SectionHeader
        eyebrow="[ 04 / PROCESS ]"
        title="RAW FOOTAGE TO UPLOAD-READY"
      />
      <div className="timeline reveal">
        <div className="timeline-ruler">
          {Array.from({ length: 20 }).map((_, index) => (
            <i key={index} />
          ))}
        </div>
        {processSteps.map(([n, title, copy], index) => (
          <article className={`timeline-step step-${index + 1}`} key={title}>
            <span>{n}</span>
            <div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
          </article>
        ))}
        <div className="timeline-playhead">
          <span>00:34</span>
        </div>
      </div>
    </section>
  )
}

export function EditingApproachSection() {
  return (
    <section className="philosophy editing-approach">
      <div className="philosophy-noise" />
      <span className="eyebrow">HOW I EDIT / 05</span>
      <blockquote className="reveal">
        “EVERY CUT EARNS <em>THE NEXT SECOND.</em>”
      </blockquote>
      <div className="editing-steps">
        {editingSteps.map((step, index) => (
          <p key={step}>
            <span>0{index + 1}</span>
            {step}
          </p>
        ))}
      </div>
    </section>
  )
}
