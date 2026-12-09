"use client"

import { ArrowUpRight } from "lucide-react"

import { useTranslation } from "@/lib/i18n/use-translation"
import { cn } from "@/lib/utils"

import { STACK_CATEGORIES, TECH_STACK } from "../data/tech-stack"
import type { TechStack as TechStackType } from "../types/tech-stack"
import { Panel, PanelHeader, PanelTitle } from "./panel"

const DARK_INVERT_ICONS = new Set(["nextdotjs", "github", "pandas"])

export function TechStack() {
  const { t } = useTranslation()
  const grouped = groupByCategory(TECH_STACK)

  return (
    <Panel id="stack">
      <PanelHeader>
        <PanelTitle>{t.techStack.title}</PanelTitle>
      </PanelHeader>

      <div className="relative [--badge-height:--spacing(6)] [--col-left-width:--spacing(48)]">
        <div
          className="pointer-events-none absolute inset-y-0 left-(--col-left-width) -z-1 w-px bg-[linear-gradient(to_bottom,var(--line)_4px,transparent_2px)] bg-size-[1px_6px] bg-repeat-y max-sm:hidden"
          aria-hidden
        />

        {STACK_CATEGORIES.map((category, index) => {
          const items = grouped[category]
          if (!items || items.length === 0) return null

          return (
            <div
              key={category}
              className="grid items-start gap-y-2 border-b border-line py-4 last:border-none sm:grid-cols-[var(--col-left-width)_1fr]"
            >
              <div className="pl-4 text-sm/[--badge-height] text-muted-foreground">
                <span className="mr-1.5 font-mono text-muted-foreground select-none">
                  {(index + 1).toString().padStart(2, "0")}
                </span>
                {category}
              </div>

              <ul className="flex flex-wrap gap-1.5 px-4">
                {items.map((tech) => (
                  <li
                    key={tech.key}
                    className={cn(
                      "group flex h-(--badge-height) items-center overflow-hidden rounded-lg bg-muted/60 font-mono text-xs text-foreground inset-ring-1 inset-ring-border",
                      "motion-safe:transition-[transform,background-color,box-shadow,color] motion-safe:duration-200",
                      "hover:-translate-y-0.5 hover:bg-muted/90 hover:shadow-[0_4px_14px_-6px_var(--color-foreground)]"
                    )}
                  >
                    {/* Bagian Kiri: Statis (tidak terjadi apa-apa saat diklik) */}
                    <div className="flex h-full items-center gap-1.5 pr-1.5 pl-1.75 select-none">
                      {tech.key === "chatgpt" ? (
                        <svg
                          viewBox="0 0 24 24"
                          aria-hidden
                          className="pointer-events-none size-3.5 shrink-0 fill-current"
                        >
                          <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
                        </svg>
                      ) : (
                        <img
                          src={`https://cdn.simpleicons.org/${tech.iconId}`}
                          alt=""
                          aria-hidden
                          className={`pointer-events-none size-3.5 shrink-0 ${
                            DARK_INVERT_ICONS.has(tech.iconId)
                              ? "dark:invert"
                              : ""
                          }`}
                        />
                      )}
                      <span>{tech.title}</span>
                    </div>

                    {/* Bagian Kanan: Klik untuk Buka Website Resmi */}
                    {tech.href && (
                      <a
                        href={tech.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${tech.title} official website`}
                        title={`Open ${tech.title} website`}
                        className="flex h-full items-center border-l border-border/60 px-1.25 text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground"
                      >
                        <ArrowUpRight className="size-3" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </Panel>
  )
}

function groupByCategory(
  items: TechStackType[]
): Record<string, TechStackType[]> {
  return items.reduce<Record<string, TechStackType[]>>((acc, item) => {
    for (const category of item.categories) {
      ;(acc[category] ??= []).push(item)
    }
    return acc
  }, {})
}