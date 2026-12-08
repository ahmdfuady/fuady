import { unstable_cache } from "next/cache"

import { GITHUB_USERNAME } from "@/config/site"

export type Activity = {
  date: string
  count: number
  level: number
}

const LEVEL_MAP: Record<string, number> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
}

async function fetchFromGitHubGraphQL(
  username: string,
  token: string
): Promise<Activity[] | null> {
  try {
    const query = `
      query($userName:String!) {
        user(login: $userName) {
          contributionsCollection {
            contributionCalendar {
              weeks {
                contributionDays {
                  contributionCount
                  date
                  contributionLevel
                }
              }
            }
          }
        }
      }
    `

    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query,
        variables: { userName: username },
      }),
      signal: AbortSignal.timeout(5000),
    })

    if (!res.ok) return null

    const json = await res.json()
    const weeks =
      json?.data?.user?.contributionsCollection?.contributionCalendar?.weeks

    if (!Array.isArray(weeks)) return null

    const days: Activity[] = []
    for (const week of weeks) {
      for (const day of week.contributionDays) {
        days.push({
          date: day.date,
          count: day.contributionCount,
          level: LEVEL_MAP[day.contributionLevel] ?? 0,
        })
      }
    }

    return days.length > 0 ? days : null
  } catch {
    return null
  }
}

async function fetchFromGitHubDirect(
  username: string
): Promise<Activity[] | null> {
  try {
    const res = await fetch(
      `https://github.com/users/${username}/contributions`,
      {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
          Accept: "text/html",
        },
        signal: AbortSignal.timeout(5000),
      }
    )
    if (!res.ok) return null
    const html = await res.text()

    const tooltips = new Map<string, number>()
    const tooltipRegex =
      /<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]+)<\/tool-tip>/g
    let match: RegExpExecArray | null

    while ((match = tooltipRegex.exec(html)) !== null) {
      const forId = match[1]
      const text = match[2].trim()
      const countMatch = text.match(/^(\d+)\s+contribution/i)
      const count = countMatch ? parseInt(countMatch[1], 10) : 0
      tooltips.set(forId, count)
    }

    const days: Activity[] = []
    const dayRegex =
      /<td[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*id="([^"]+)"[^>]*data-level="(\d+)"[^>]*>/g

    while ((match = dayRegex.exec(html)) !== null) {
      const date = match[1]
      const id = match[2]
      const level = parseInt(match[3], 10)
      const count = tooltips.get(id) ?? (level > 0 ? 1 : 0)
      days.push({ date, count, level })
    }

    return days.length > 0 ? days : null
  } catch {
    return null
  }
}

export const getGitHubContributions = unstable_cache(
  async () => {
    const token = process.env.GITHUB_TOKEN

    if (token) {
      const graphqlResult = await fetchFromGitHubGraphQL(
        GITHUB_USERNAME,
        token
      )
      if (graphqlResult) {
        return graphqlResult
      }
    }

    const directGitHubResult = await fetchFromGitHubDirect(GITHUB_USERNAME)
    if (directGitHubResult) {
      return directGitHubResult
    }

    throw new Error("Failed to fetch GitHub contributions from all sources")
  },
  ["github-contributions-graphql-v1"],
  { revalidate: 3600 }
)