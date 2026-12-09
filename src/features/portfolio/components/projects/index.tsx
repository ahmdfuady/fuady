"use client"

import { ArrowUpRightIcon } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"

import { CollapsibleList } from "@/components/collapsible-list"
import { SectionCallout } from "@/components/section-callout"
import { useIntentPrefetch } from "@/hooks/use-intent-prefetch"
import { useTranslation } from "@/lib/i18n/use-translation"

import { PROJECTS } from "../../data/projects"
import { Panel, PanelHeader, PanelTitle, PanelTitleSup } from "../panel"
import { ProjectItem } from "./project-item"

export function Projects() {
  const { t } = useTranslation()
  const intentPrefetch = useIntentPrefetch("/projects")
  const [selectedTech, setSelectedTech] = useState<string | null>(null)

  useEffect(() => {
    function handleTechFilter(event: Event) {
      const detail = (event as CustomEvent<{ tech: string | null }>).detail
      setSelectedTech(detail.tech)

      if (detail.tech) {
        document
          .getElementById("projects")
          ?.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    }

    window.addEventListener("portfolio:tech-filter", handleTechFilter)
    return () =>
      window.removeEventListener("portfolio:tech-filter", handleTechFilter)
  }, [])

  const visibleProjectCount = selectedTech
    ? PROJECTS.filter((project) => projectMatchesTech(project, selectedTech))
        .length
    : PROJECTS.length

  return (
    <Panel id="projects">
      <SectionCallout side="left" className="top-14">
        {t.projects.callout}
      </SectionCallout>

      <PanelHeader>
        <div className="flex items-center justify-between gap-3">
          <PanelTitle>
            {t.projects.title}
            <PanelTitleSup>
              ({selectedTech ? visibleProjectCount : PROJECTS.length})
            </PanelTitleSup>
          </PanelTitle>

          <Link
            href="/projects"
            prefetch={false}
            {...intentPrefetch}
            className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            {t.projects.viewAll}
            <ArrowUpRightIcon className="size-4" />
          </Link>
        </div>
      </PanelHeader>

      <CollapsibleList
        items={PROJECTS}
        max={4}
        renderItem={(item) => (
          <ProjectItem
            project={item}
            isHighlighted={
              !!selectedTech && projectMatchesTech(item, selectedTech)
            }
            isDimmed={
              !!selectedTech && !projectMatchesTech(item, selectedTech)
            }
          />
        )}
      />
    </Panel>
  )
}

function projectMatchesTech(
  project: (typeof PROJECTS)[number],
  tech: string
) {
  const normalizedTech = normalizeTech(tech)
  if (!normalizedTech) return false

  return [...project.skills, ...(project.coverSkills ?? [])].some((skill) => {
    const normalizedSkill = normalizeTech(skill)
    return (
      normalizedSkill === normalizedTech ||
      normalizedSkill.includes(normalizedTech) ||
      normalizedTech.includes(normalizedSkill)
    )
  })
}

function normalizeTech(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "")
}
