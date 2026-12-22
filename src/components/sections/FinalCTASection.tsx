import { media } from "../../data/portfolio"

import { ButtonLink } from "../ui/ButtonLink"

export function FinalCTASection() {
  return (
    <section className="final-cta">
      <div className="cta-frame cta-frame-one">
        <img src={media.carWide} alt="" />
      </div>
      <div className="cta-frame cta-frame-two">
        <img src={media.abstract} alt="" />
      </div>
      <span className="eyebrow">YOUR NEXT PROJECT / 07</span>
      <h2>
        HAVE FOOTAGE?
        <br />
        <em>LET'S MAKE SOMETHING</em>
        <br />
        WORTH WATCHING.
      </h2>
      <p>
        Got a project, campaign, channel or idea that needs a better visual
        story?
      </p>
      <div>
        <ButtonLink href="#contact">START A PROJECT</ButtonLink>
        <ButtonLink href="#work" secondary>
          VIEW MY WORK
        </ButtonLink>
      </div>
    </section>
  )
}
