"use client"

import { ArrowUpRightIcon, FolderBookmarkIcon } from "lucide-react"
import Link from "next/link"

import type { Project } from "@/features/portfolio/types/projects"
import { useIntentPrefetch } from "@/hooks/use-intent-prefetch"
import { cn } from "@/lib/utils"

export function ProjectItem({
  className,
  project,
  isHighlighted = false,
  isDimmed = false,
}: {
  className?: string
  project: Project
  isHighlighted?: boolean
  isDimmed?: boolean
}) {
  const href = `/projects/${project.id}`
  const intentPrefetch = useIntentPrefetch(href)

  return (
    <Link
      className={cn(
        "group/project-item flex items-center pr-2 transition-colors duration-200 ease-out hover:bg-accent-muted",
        "motion-safe:transition-[transform,opacity,background-color,box-shadow]",
        "hover:-translate-y-px hover:shadow-[inset_3px_0_0_var(--color-foreground)]",
        isHighlighted &&
          "-translate-y-px bg-accent-muted/70 shadow-[inset_3px_0_0_var(--color-foreground)]",
        isDimmed && "opacity-45 saturate-50",
        className
      )}
      href={href}
      prefetch={false}
      {...intentPrefetch}
    >
      <div className="flex w-15 shrink-0 items-center justify-center">
        <div className="flex size-6 items-center justify-center rounded-lg border border-muted-foreground/15 bg-muted text-muted-foreground ring-1 ring-line ring-offset-1 ring-offset-background transition-[transform,background-color] duration-200 group-hover/project-item:scale-105 group-hover/project-item:bg-accent select-none">
          <FolderBookmarkIcon className="size-4 transition-transform duration-200 group-hover/project-item:-rotate-6" aria-hidden />
        </div>
      </div>

      <div className="flex-1 border-l border-dashed border-line p-4 pr-2">
        <p className="mb-1 leading-snug font-medium text-balance">
          {project.title}
        </p>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-sm text-muted-foreground">{project.year}</span>
        </div>
      </div>

      <ArrowUpRightIcon className="size-4 text-muted-foreground" />
    </Link>
  )
}
