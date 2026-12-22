import { useState } from "react"

import { testimonials } from "../../data/portfolio"

import { SectionHeader } from "../ui/SectionHeader"

export function TestimonialsSection() {
  const [testimonial, setTestimonial] = useState(0)

  return (
    <section className="testimonials shell">
      <SectionHeader
        eyebrow="[ CLIENT NOTES ]"
        title="WORDS FROM THE PEOPLE I'VE WORKED WITH."
      />
      <div className="quote-card reveal">
        <span className="quote-mark">“</span>
        <blockquote>{testimonials[testimonial][0]}</blockquote>
        <div>
          <p>— {testimonials[testimonial][1]}</p>
          <span>{testimonials[testimonial][2]}</span>
        </div>
        <div className="quote-nav">
          {testimonials.map((_, index) => (
            <button
              aria-label={`View testimonial ${index + 1}`}
              className={testimonial === index ? "active" : ""}
              onClick={() => setTestimonial(index)}
              key={index}
            >
              {String(index + 1).padStart(2, "0")}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
