import type { ReactNode } from "react"

import { Arrow } from "./Arrow"

interface ButtonLinkProps {
  href: string

  children: ReactNode

  secondary?: boolean
}

export function ButtonLink({
  href,

  children,

  secondary = false,
}: ButtonLinkProps) {
  return (
    <a href={href} className={`button ${secondary ? "button-secondary" : ""}`}>
      <span>{children}</span>
      <Arrow />
    </a>
  )
}
