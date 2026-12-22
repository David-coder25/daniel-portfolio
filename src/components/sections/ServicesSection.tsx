import { services } from "../../data/portfolio"

import { Arrow } from "../ui/Arrow"

import { SectionHeader } from "../ui/SectionHeader"

import { Tag } from "../ui/Tag"

export function ServicesSection() {
  return (
    <section className="services shell" id="services">
      <SectionHeader
        eyebrow="[ 03 / SERVICES ]"
        title="WHAT I CAN EDIT FOR YOU"
      />
      <div className="service-list">
        {services.map(({ n, title, description, tags }) => (
          <article className="service reveal" key={title}>
            <span>{n}</span>
            <h3>{title}</h3>
            <div className="service-detail">
              <p>{description}</p>
              <div className="service-tags">
                {tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </div>
            </div>
            <i>
              <Arrow />
            </i>
          </article>
        ))}
      </div>
    </section>
  )
}
