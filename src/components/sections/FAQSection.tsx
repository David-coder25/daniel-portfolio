import { useState } from "react"

import { faq } from "../../data/portfolio"

import { SectionHeader } from "../ui/SectionHeader"

export function FAQSection() {
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <section className="faq shell" id="faq">
      <SectionHeader
        eyebrow="[ QUESTIONS / ANSWERS ]"
        title="BEFORE WE HIT PLAY."
      />
      <div className="faq-list">
        {faq.map(([question, answer], index) => (
          <article className={openFaq === index ? "open" : ""} key={question}>
            <button onClick={() => setOpenFaq(openFaq === index ? -1 : index)}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{question}</strong>
              <i>{openFaq === index ? "−" : "+"}</i>
            </button>
            <div>
              <p>{answer}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
