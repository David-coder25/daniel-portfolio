import { useState } from "react"

import type { FormEvent } from "react"

import { Arrow } from "../ui/Arrow"

import { SectionHeader } from "../ui/SectionHeader"

export function ContactSection() {
  const [submissionStatus, setSubmissionStatus] = useState<
    "idle" | "sending" | "sent" | "error"
  >("idle")
  const [submissionMessage, setSubmissionMessage] = useState("")

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const form = event.currentTarget
    const scriptUrl = import.meta.env.VITE_GOOGLE_SCRIPT_URL
    if (!scriptUrl) {
      setSubmissionStatus("error")
      setSubmissionMessage(
        "The contact form is not configured yet. Please email me directly.",
      )
      return
    }

    const formData = new FormData(form)
    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      type: String(formData.get("type") ?? ""),
      budget: String(formData.get("budget") ?? ""),
      message: String(formData.get("message") ?? "").trim(),
    }

    setSubmissionStatus("sending")
    setSubmissionMessage("")

    try {
      const response = await fetch(scriptUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
      })

      if (response.status !== 200) {
        throw new Error(`The request failed with status ${response.status}.`)
      }

      const result: unknown = await response.json()
      if (
        typeof result !== "object" ||
        result === null ||
        !("ok" in result) ||
        result.ok !== true
      ) {
        const errorMessage =
          typeof result === "object" &&
          result !== null &&
          "error" in result &&
          typeof result.error === "string"
            ? result.error
            : "The request was not accepted."
        throw new Error(errorMessage)
      }

      form.reset()
      setSubmissionStatus("sent")
      setSubmissionMessage("Your request was sent successfully.")
    } catch (error) {
      setSubmissionStatus("error")
      setSubmissionMessage(
        error instanceof Error
          ? `${error.message} Please try again or email me directly.`
          : "Unable to send your request. Please try again or email me directly.",
      )
    }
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
        <div className="contact-social" role="group" aria-label="Social media">
          <a
            href="https://www.instagram.com/davinci_daney/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle className="social-icon-dot" cx="17.5" cy="6.5" r="1" />
            </svg>
          </a>
          <a
            href="https://www.linkedin.com/in/daniel-t-25622a232"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 8.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM4 10h2v9H4zM9 10h2v1.2c.6-.9 1.5-1.4 2.8-1.4 2.4 0 3.2 1.5 3.2 3.8V19h-2v-5c0-1.5-.3-2.4-1.8-2.4-1.6 0-2.2 1.1-2.2 2.7V19H9z" />
            </svg>
          </a>
          <a
            href="https://www.upwork.com/freelancers/~013461dcc68a910482?p=2133886325087895552"
            target="_blank"
            rel="noreferrer"
            aria-label="Upwork"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M17.5 7.5c-1.8 0-3.1 1.2-3.8 3.2-.8-1.2-1.4-2.6-1.8-4.1H9.4v5c0 1.5-.7 2.3-1.8 2.3-1 0-1.7-.8-1.7-2.3v-5H3.5v5c0 2.9 1.6 4.7 4.1 4.7 2.1 0 3.6-1.4 3.9-3.7.6 1.1 1.3 2 2.1 2.6-.3 1.5-1 2.4-2.1 3.2l1.3 1.7c1.3-.9 2.2-2.2 2.7-4.1.6.2 1.2.3 1.9.3 2.3 0 4.1-1.8 4.1-4.4 0-2.5-1.7-4.4-4-4.4Zm0 6.7c-.5 0-1-.1-1.4-.3.3-1.9.9-3 1.8-3 .8 0 1.4.7 1.4 1.7 0 1-.7 1.6-1.8 1.6Z" />
            </svg>
          </a>
        </div>
        {/* <div className="availability">
          <i />
          <span>
            AVAILABLE FOR FREELANCE
            <br />
            REMOTE COLLABORATION
            <br />
            CREATOR & BRAND PARTNERSHIPS
          </span>
        </div> */}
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
        <button
          className="submit"
          type="submit"
          disabled={submissionStatus === "sending"}
        >
          <span>
            {submissionStatus === "sending" ? "SENDING..." : "SEND PROJECT"}
          </span>
          <Arrow />
        </button>
        {submissionMessage && (
          <p
            className={`form-status form-status-${submissionStatus}`}
            role={submissionStatus === "error" ? "alert" : "status"}
            aria-live="polite"
          >
            {submissionMessage}
          </p>
        )}
      </form>
    </section>
  )
}
