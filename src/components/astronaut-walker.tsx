"use client"

import Lottie, { type LottieRefCurrentProps } from "lottie-react"
import {
  motion,
  useAnimationControls,
  useReducedMotion,
} from "motion/react"
import { useEffect, useRef } from "react"

import astronautWalk from "@/assets/astronaut-walk.json"

const ASTRONAUTS = [
  {
    id: "coral",
    start: 10,
    tint: "sepia(1) saturate(3) hue-rotate(300deg)",
    glow: "rgba(251, 113, 133, 0.3)",
    flagClass: "bg-rose-400 text-rose-950",
  },
  {
    id: "cyan",
    start: 50,
    tint: "sepia(1) saturate(3) hue-rotate(155deg)",
    glow: "rgba(34, 211, 238, 0.3)",
    flagClass: "bg-cyan-300 text-cyan-950",
  },
  {
    id: "lime",
    start: 90,
    tint: "sepia(1) saturate(3) hue-rotate(75deg)",
    glow: "rgba(163, 230, 53, 0.3)",
    flagClass: "bg-lime-300 text-lime-950",
  },
] as const

export function AstronautWalker() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative h-24 w-full select-none overflow-hidden border-x border-line bg-card"
    >
      <div className="absolute inset-x-0 bottom-0 h-px bg-line" />

      {ASTRONAUTS.map((astronaut) => (
        <Astronaut
          key={astronaut.id}
          astronaut={astronaut}
          prefersReducedMotion={prefersReducedMotion}
        />
      ))}
    </div>
  )
}

function Astronaut({
  astronaut,
  prefersReducedMotion,
}: {
  astronaut: (typeof ASTRONAUTS)[number]
  prefersReducedMotion: boolean | null
}) {
  const lottieRef = useRef<LottieRefCurrentProps>(null)
  const positionControls = useAnimationControls()
  const facingControls = useAnimationControls()
  const isReduced = prefersReducedMotion !== false

  useEffect(() => {
    if (prefersReducedMotion === null) return

    if (isReduced) {
      lottieRef.current?.pause()
      positionControls.set({ left: `${astronaut.start}%` })
      facingControls.set({ scaleX: 1 })
      return
    }

    lottieRef.current?.play()
    let cancelled = false
    let current = astronaut.start
    let facing = 1

    async function wander() {
      while (!cancelled) {
        let target = current
        while (Math.abs(target - current) < 20) {
          target = 8 + Math.random() * 84
        }

        const nextFacing = target > current ? 1 : -1
        if (nextFacing !== facing) {
          facingControls.set({ scaleX: nextFacing })
          facing = nextFacing
        }

        const duration = 8 + Math.random() * 10
        await positionControls.start({
          left: `${target}%`,
          transition: { duration, ease: "easeInOut" },
        })
        current = target
      }
    }

    void wander()

    return () => {
      cancelled = true
      positionControls.stop()
    }
  }, [
    astronaut.start,
    facingControls,
    isReduced,
    positionControls,
    prefersReducedMotion,
  ])

  return (
    <motion.div
      initial={{ left: `${astronaut.start}%` }}
      animate={positionControls}
      className="absolute bottom-0 z-10 size-35 -translate-x-1/2 translate-y-6"
    >
      <motion.div
        animate={isReduced ? { y: 0 } : { y: [0, -5, 0, 3, 0] }}
        transition={{
          duration: isReduced ? 0 : 4,
          ease: "easeInOut",
          repeat: isReduced ? 0 : Infinity,
        }}
        className="relative size-full"
      >
        <div
          className="absolute inset-[30%] rounded-full blur-xl"
          style={{ backgroundColor: astronaut.glow }}
        />
        <motion.div
          animate={facingControls}
          className="relative z-10"
        >
          <Lottie
            lottieRef={lottieRef}
            animationData={astronautWalk}
            loop
            autoplay={!isReduced}
            className="size-35"
            style={{ filter: astronaut.tint }}
          />
        </motion.div>

        <div className="absolute top-[20%] left-[65%] h-10 origin-bottom-left -rotate-20">
          <div className="absolute inset-y-0 left-0 w-px bg-foreground" />
          <motion.div
            animate={isReduced ? { rotate: 0 } : { rotate: [0, -3, 1, 0] }}
            transition={{
              duration: isReduced ? 0 : 3.2,
              ease: "easeInOut",
              repeat: isReduced ? 0 : Infinity,
            }}
            className={`absolute top-0 left-px flex h-3.5 w-8 origin-left items-center justify-center rounded-r-sm font-mono text-[8px] font-bold tracking-tight ${astronaut.flagClass}`}
          >
            AF
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}
