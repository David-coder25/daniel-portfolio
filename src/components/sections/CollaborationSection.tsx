import { collaborations } from "../../data/portfolio"

import { SectionHeader } from "../ui/SectionHeader"

export function CollaborationSection() {
  return (
    <section className="collab shell">
      <SectionHeader
        eyebrow="[ COLLABORATION ]"
        title="BUILT FOR CREATORS, BRANDS & BUSINESSES."
        copy="Whether you're launching a product, growing a channel or building a campaign, the goal stays the same — make people stop, watch and remember."
      />
      <div className="collab-grid">
        {collaborations.map(([title, copy], index) => (
          <article key={title}>
            <span>0{index + 1}</span>
            <h3>{title}</h3>
            <p>{copy}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
