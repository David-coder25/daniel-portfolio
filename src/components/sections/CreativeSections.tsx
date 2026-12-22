import {
  media,
  socialMetrics,
  thumbnailItems,
  tools,
} from "../../data/portfolio"

import { SectionHeader } from "../ui/SectionHeader"

import { Tag } from "../ui/Tag"

export function ThumbnailsSection() {
  return (
    <section className="thumbnails shell">
      <SectionHeader
        eyebrow="[ CLICK-WORTHY DESIGN ]"
        title="STOP THE SCROLL."
        copy="A great video can still be ignored if nobody clicks. I design around curiosity, clarity, emotion and visual hierarchy."
      />
      <div className="thumb-gallery">
        {thumbnailItems.map(([title, image], index) => (
          <article className="thumb-card" key={image}>
            <img src={image} alt={`Thumbnail design concept ${index + 1}`} />
            <div>
              <span>0{index + 1} / THUMBNAIL</span>
              <h3>{title}</h3>
              <a href="#contact">VIEW DESIGN →</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export function SocialSection() {
  return (
    <section className="social shell">
      <div className="social-copy">
        <SectionHeader
          eyebrow="[ SOCIAL-FIRST CONTENT ]"
          title="BUILT FOR THE FEED."
          copy="Short-form lives in a different world. The first few seconds matter. The pacing matters. The visual hook matters."
        />
        <div className="metric-labels">
          {socialMetrics.map((metric) => (
            <Tag key={metric}>{metric}</Tag>
          ))}
        </div>
      </div>
      <div className="phone-stage reveal">
        <div className="phone phone-back">
          <img src={media.abstract} alt="Vertical motion design preview" />
        </div>
        <div className="phone">
          <div className="phone-top" />
          <img src={media.car} alt="Vertical automotive reel preview" />
          <div className="phone-ui">
            <span>DANIEL / EDIT</span>
            <strong>
              THE FIRST 3 SECONDS
              <br />
              CHANGE EVERYTHING.
            </strong>
            <span>▶ 00:08</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export function AboutSection() {
  return (
    <section className="about shell" id="about">
      <div className="about-visual reveal">
        <img src={media.camera} alt="Cinema camera in a dark studio" />
        <span>
          TIRUNELVELI, INDIA
          <br />
          REMOTE WORLDWIDE
        </span>
      </div>
      <div className="about-copy">
        <SectionHeader
          eyebrow="[ 06 / ABOUT ]"
          title="DANIEL T. / VIDEO EDITOR"
        />
        <p className="lead">
          Freelance Video Editor. Available for remote projects, worldwide.
        </p>
        <p>
          4+ years of professional video editing focused on retention, with
          travel vlogs as my specialty. Based in Tirunelveli, India, working
          with clients worldwide.
        </p>
        <div className="tag-row">
          {["DAVINCI RESOLVE", "PREMIERE PRO", "AFTER EFFECTS"].map((tool) => (
            <Tag key={tool}>{tool}</Tag>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ToolsSection() {
  return (
    <section className="tools">
      <div className="shell">
        <span className="eyebrow">TOOLS OF THE TRADE</span>
      </div>
      <div className="tools-marquee">
        <div>
          {tools.map((tool) => (
            <span key={tool}>
              {tool} <i>✦</i>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
