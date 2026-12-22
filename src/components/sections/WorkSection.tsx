import { useRef, useState } from "react"

import type { MouseEvent } from "react"

import {
  projectFilters,
  projects,
  type Project,
  type ProjectFilter,
} from "../../data/portfolio"

import { Arrow } from "../ui/Arrow"

import { SectionHeader } from "../ui/SectionHeader"

interface WorkSectionProps {
  filter: ProjectFilter

  onFilterChange: (filter: ProjectFilter) => void
}

function ProjectCard({
  project,

  index,
}: {
  project: Project

  index: number
}) {
  const card = useRef<HTMLElement>(null)

  const [playing, setPlaying] = useState(false)

  const tilt = (event: MouseEvent<HTMLElement>) => {
    if (!card.current || window.innerWidth < 768) return

    const rect = card.current.getBoundingClientRect()

    const x = (event.clientX - rect.left) / rect.width - 0.5

    const y = (event.clientY - rect.top) / rect.height - 0.5

    card.current.style.setProperty("--rx", `${y * -4}deg`)

    card.current.style.setProperty("--ry", `${x * 5}deg`)
  }

  return (
    <article
      ref={card}
      className={`project-card reveal project-${index + 1}`}
      onMouseMove={tilt}
      onMouseLeave={() => {
        card.current?.style.setProperty("--rx", "0deg")

        card.current?.style.setProperty("--ry", "0deg")
      }}
    >
      <div className="project-visual">
        {playing ? (
          <iframe
            title={`${project.title} video`}
            src={`https://www.youtube-nocookie.com/embed/${project.videoId}?autoplay=1&rel=0`}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <img
            src={project.image}
            alt={`${project.title} video preview`}
            onError={(event) => {
              if (!event.currentTarget.src.endsWith("/mqdefault.jpg")) {
                event.currentTarget.src = `https://i.ytimg.com/vi/${project.videoId}/mqdefault.jpg`
              }
            }}
          />
        )}
        {!playing && <div className="project-overlay" />}
        <span className="project-number">{project.n}</span>
        {!playing && (
          <button
            className="project-play"
            onClick={() => setPlaying(true)}
            aria-label={`Play ${project.title}`}
          >
            <span>PLAY</span>
          </button>
        )}
        <span className="timecode">00:00:{index + 2}:18</span>
      </div>
      <div className="project-info">
        <div>
          <span className="eyebrow">{project.meta}</span>
          <h3>{project.title}</h3>
        </div>
        <p>{project.description}</p>
        {!playing && (
          <button className="text-link" onClick={() => setPlaying(true)}>
            WATCH PROJECT <Arrow />
          </button>
        )}
      </div>
    </article>
  )
}

export function WorkSection({ filter, onFilterChange }: WorkSectionProps) {
  const visibleProjects = projects.filter(
    (project) => filter === "ALL" || project.category === filter,
  )

  return (
    <section className="work shell" id="work">
      <SectionHeader
        eyebrow="[ 02 / SELECTED WORK ]"
        title="EDITS THAT HOLD ATTENTION"
        copy="AI commercial work and real client travel vlogs — press play and watch right here on this page."
      />
      <div className="filters" role="group" aria-label="Filter projects">
        {projectFilters.map((item) => (
          <button
            key={item}
            className={filter === item ? "active" : ""}
            onClick={() => onFilterChange(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="projects">
        {visibleProjects.map((project, index) => (
          <ProjectCard project={project} index={index} key={project.title} />
        ))}
        {filter !== "ALL" && visibleProjects.length === 0 && (
          <div className="empty-state">
            <span>NEW CUTS IN PROGRESS</span>
            <p>
              This category is being updated. Explore all work for the latest
              selection.
            </p>
            <button onClick={() => onFilterChange("ALL")}>VIEW ALL →</button>
          </div>
        )}
      </div>
    </section>
  )
}
