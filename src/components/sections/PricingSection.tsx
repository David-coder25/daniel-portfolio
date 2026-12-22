import { ButtonLink } from "../ui/ButtonLink"

import { SectionHeader } from "../ui/SectionHeader"

export function PricingSection() {
  return (
    <section className="pricing shell" id="pricing">
      <SectionHeader eyebrow="[ 04 / PRICING ]" title="SIMPLE, HONEST RATES" />
      <div className="pricing-grid">
        <article className="price-card">
          <span className="eyebrow">HOURLY</span>
          <h3>
            $15<span>/hour</span>
          </h3>
          <p>Fixes, revisions and one-off help.</p>
          <ul>
            <li>Any editing task</li>
            <li>Captions, color, sound or full cuts</li>
            <li>Time estimate before starting</li>
          </ul>
          <ButtonLink href="#contact" secondary>
            START HOURLY
          </ButtonLink>
        </article>
        <article className="price-card popular">
          <span className="eyebrow">
            PER PROJECT <i>MOST POPULAR</i>
          </span>
          <h3>
            $150<span>/video</span>
          </h3>
          <p>One upload-ready YouTube video.</p>
          <ul>
            <li>Retention structure, captions, sound design and color</li>
            <li>Final export</li>
            <li>Feedback rounds agreed upfront</li>
          </ul>
          <ButtonLink href="#contact">EDIT MY VIDEO</ButtonLink>
        </article>
        <article className="price-card">
          <span className="eyebrow">MONTHLY</span>
          <h3>
            $1,500<span>/month</span>
          </h3>
          <p>A dedicated editor for ongoing videos.</p>
          <ul>
            <li>Priority turnaround</li>
            <li>Long-form + Shorts from the same footage</li>
            <li>Consistent channel style</li>
          </ul>
          <ButtonLink href="#contact" secondary>
            GO MONTHLY
          </ButtonLink>
        </article>
      </div>
    </section>
  )
}
