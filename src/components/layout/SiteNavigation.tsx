import { useEffect, useState } from "react"

const navigationItems = [
  ["WORK", "#work"],

  ["SERVICES", "#services"],

  ["PRICING", "#pricing"],

  ["PROCESS", "#process"],

  ["FAQ", "#faq"],

  ["LET'S TALK", "#contact"],
]

export function SiteNavigation() {
  const [scrolled, setScrolled] = useState(false)

  const [menu, setMenu] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)

    window.addEventListener("scroll", onScroll, { passive: true })

    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <nav className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
      <a className="wordmark" href="#top">
        DANIEL T<span>.</span>
      </a>
      <div className={`nav-links ${menu ? "nav-open" : ""}`}>
        {navigationItems.map(([item, href]) => (
          <a key={item} onClick={() => setMenu(false)} href={href}>
            {item}
          </a>
        ))}
      </div>
      <button
        className="menu-button"
        onClick={() => setMenu(!menu)}
        aria-label="Toggle menu"
      >
        <span />
        <span />
      </button>
    </nav>
  )
}
