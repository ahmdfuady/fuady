import type { Metadata } from "next"
import dynamic from "next/dynamic"

import { AstronautWalker } from "@/components/astronaut-walker"
import { SectionSeparator } from "@/components/section-separator"
import { Experiences } from "@/features/portfolio/components/experiences"
import { Projects } from "@/features/portfolio/components/projects"
import { TechStack } from "@/features/portfolio/components/tech-stack"
import { USER } from "@/features/portfolio/data/user"
import { AstronautArcher } from "@/components/astronaut-archer"

const GitHubContributions = dynamic(
  () =>
    import("@/features/portfolio/components/github-contributions").then(
      (m) => m.GitHubContributions
    ),
  { ssr: true }
)

const Certifications = dynamic(
  () =>
    import("@/features/portfolio/components/certifications").then(
      (m) => m.Certifications
    ),
  { ssr: true }
)

export const metadata: Metadata = {
  title: {
    absolute: USER.seoTitle ?? USER.displayName,
  },
  description: USER.seoDescription,
  keywords: USER.keywords,
  authors: [{ name: USER.displayName, url: USER.website }],
  creator: USER.displayName,
  publisher: USER.displayName,
  alternates: {
    canonical: "/",
  },
}

export default function Page() {
  return (
    <>
      <SectionSeparator />

      <Experiences />
      <SectionSeparator />

      <Projects />
      <SectionSeparator />

      <AstronautArcher />
      <SectionSeparator />

      <TechStack />
      <SectionSeparator />

      <GitHubContributions />
      <SectionSeparator />

      <AstronautWalker />
      <SectionSeparator />

      <Certifications />
      <SectionSeparator />
    </>
  )
}