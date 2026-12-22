import { useState } from "react"

import type { FormEvent } from "react"

import { Arrow } from "../ui/Arrow"

import { SectionHeader } from "../ui/SectionHeader"

export function ContactSection() {
  const [sent, setSent] = useState(false)

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    setSent(true)
  }

  return (
    <section className="contact shell" id="contact">
      <div className="contact-details">
        <SectionHeader
          eyebrow="[ AVAILABLE FOR PROJECTS ]"
          title="LET'S MAKE IT MOVE."
        />
        <p>
          Tell me about your channel and your next video — I'll reply with a
          clear plan, price and timeline.
        </p>
        <a href="mailto:daney4019@gmail.com">daney4019@gmail.com</a>
        <a href="tel:+916374015672">+91 6374015672</a>
        <a
          href="https://contra.com/daniel_t_rn81d5b0"
          target="_blank"
          rel="noreferrer"
        >
          CONTRA · BOOK AND PAY SECURELY
        </a>
        <p className="contact-social">
          Instagram: @davinci_daney
          <br />
          <a href="#contact">LinkedIn: Daniel T</a>
          <a href="#contact">Upwork: Daniel T</a>
        </p>
        <div className="availability">
          <i />
          <span>
            AVAILABLE FOR FREELANCE
            <br />
            REMOTE COLLABORATION
            <br />
            CREATOR & BRAND PARTNERSHIPS
          </span>
        </div>
      </div>
      <form onSubmit={submit} className="contact-form">
        <label>
          NAME
          <input required name="name" placeholder="YOUR NAME" />
        </label>
        <label>
          EMAIL
          <input
            required
            type="email"
            name="email"
            placeholder="YOU@EMAIL.COM"
          />
        </label>
        <label>
          PROJECT TYPE
          <select name="type" defaultValue="">
            <option value="" disabled>
              SELECT TYPE
            </option>
            <option>VIDEO EDITING</option>
            <option>MOTION GRAPHICS</option>
            <option>THUMBNAIL DESIGN</option>
            <option>FULL CREATIVE PACKAGE</option>
          </select>
        </label>
        <label>
          BUDGET RANGE
          <select name="budget" defaultValue="">
            <option value="" disabled>
              SELECT RANGE
            </option>
            <option>₹10K — ₹25K</option>
            <option>₹25K — ₹50K</option>
            <option>₹50K+</option>
            <option>LET'S DISCUSS</option>
          </select>
        </label>
        <label className="full">
          TELL ME ABOUT YOUR PROJECT
          <textarea
            required
            name="message"
            placeholder="THE IDEA, TIMELINE, DELIVERABLES..."
          />
        </label>
        <button className="submit" type="submit">
          <span>{sent ? "PROJECT RECEIVED" : "SEND PROJECT"}</span>
          <Arrow />
        </button>
      </form>
    </section>
  )
}
