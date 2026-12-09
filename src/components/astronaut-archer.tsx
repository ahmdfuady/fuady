"use client"

import Lottie, { type LottieRefCurrentProps } from "lottie-react"
import {
  motion,
  useAnimationControls,
  useReducedMotion,
} from "motion/react"
import { useEffect, useRef } from "react"

import astronautWalk from "@/assets/astronaut-walk.json"

export function AstronautArcher() {
  const lottieRef = useRef<LottieRefCurrentProps>(null)
  const prefersReducedMotion = useReducedMotion()
  const stringControls = useAnimationControls()
  const arrowControls = useAnimationControls()
  const targetControls = useAnimationControls()
  const sparkControls = useAnimationControls()

  useEffect(() => {
    if (prefersReducedMotion !== false) {
      if (prefersReducedMotion) lottieRef.current?.pause()
      return
    }

    lottieRef.current?.play()
    let isMounted = true

    const runSequence = async () => {
      while (isMounted) {
        // 1. Reset posisi awal
        stringControls.set({ d: "M 32 14 Q 32 28 32 42" })
        arrowControls.set({ left: "34px", opacity: 1, rotate: 0 })
        sparkControls.set({ scale: 0, opacity: 0 })

        await new Promise((r) => setTimeout(r, 500))
        if (!isMounted) break

        // 2. Fase Tarik Busur (Draw)
        await Promise.all([
          stringControls.start({
            d: "M 32 14 Q 20 28 32 42",
            transition: { duration: 0.7, ease: "easeOut" },
          }),
          arrowControls.start({
            left: "22px",
            transition: { duration: 0.7, ease: "easeOut" },
          }),
        ])

        await new Promise((r) => setTimeout(r, 250))
        if (!isMounted) break

        // 3. Fase Lepas & Anak Panah Melesat ke Kanan
        await Promise.all([
          stringControls.start({
            d: "M 32 14 Q 35 28 32 42",
            transition: { duration: 0.12, ease: "easeOut" },
          }),
          arrowControls.start({
            left: "calc(100% - 68px)",
            transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
          }),
        ])

        if (!isMounted) break

        // 4. Fase Impact pada Target & Percikan Bintang
        stringControls.start({
          d: "M 32 14 Q 32 28 32 42",
          transition: { duration: 0.2 },
        })

        await Promise.all([
          targetControls.start({
            rotate: [0, 12, -8, 4, 0],
            transition: { duration: 0.45, ease: "easeOut" },
          }),
          sparkControls.start({
            scale: [0.3, 1.3, 0],
            opacity: [1, 1, 0],
            transition: { duration: 0.45, ease: "easeOut" },
          }),
        ])

        // Jeda sebelum menembak lagi
        await new Promise((r) => setTimeout(r, 1800))
      }
    }

    runSequence()
    return () => {
      isMounted = false
    }
  }, [
    arrowControls,
    prefersReducedMotion,
    sparkControls,
    stringControls,
    targetControls,
  ])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative h-20 w-full overflow-hidden border-x border-line bg-card/40 select-none"
    >
      {/* SISI KIRI: Astronot & Busur */}
      <div className="absolute bottom-1 left-4 h-20 w-12">
        <Lottie
          lottieRef={lottieRef}
          animationData={astronautWalk}
          loop
          autoplay={prefersReducedMotion !== true}
          className="absolute bottom-0 left-[-8px] size-20"
        />
        <svg
          width="48"
          height="52"
          viewBox="0 0 48 52"
          fill="none"
          className="absolute bottom-0 left-0 overflow-visible"
        >
          {/* Tangan Penahan Busur */}
          <line
            x1="23"
            y1="26"
            x2="34"
            y2="28"
            className="stroke-foreground"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Lengkungan Busur */}
          <path
            d="M 32 14 C 39 20, 39 36, 32 42"
            className="stroke-foreground"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          {/* Tali Busur Dinamis */}
          <motion.path
            d="M 32 14 Q 32 28 32 42"
            animate={stringControls}
            className="stroke-emerald-400"
            strokeWidth="1.2"
            fill="none"
          />
        </svg>
      </div>

      {/* ANAK PANAH MELESAT */}
      <motion.div
        animate={arrowControls}
        initial={{ left: "34px" }}
        className="absolute bottom-[23px] z-10 flex items-center"
      >
        {/* Ekor Panah */}
        <div className="h-1.5 w-1.5 bg-emerald-400" />
        {/* Batang Panah */}
        <div className="h-[2px] w-6 bg-foreground" />
        {/* Mata Panah */}
        <div className="h-0 w-0 border-y-[3.5px] border-l-[6px] border-y-transparent border-l-emerald-400" />
      </motion.div>

      {/* SISI KANAN: Papan Target (Bullseye) */}
      <div className="absolute right-5 bottom-1 flex items-end">
        <motion.div
          animate={targetControls}
          style={{ transformOrigin: "bottom center" }}
          className="relative flex flex-col items-center"
        >
          {/* Efek Percikan saat Tertancap */}
          <motion.div
            animate={sparkControls}
            initial={{ scale: 0, opacity: 0 }}
            className="absolute top-3 -left-2 size-4 rounded-full border border-emerald-400"
          />

          <svg width="28" height="48" viewBox="0 0 28 48" fill="none">
            {/* Tiang Penyangga Target */}
            <line
              x1="16"
              y1="26"
              x2="11"
              y2="47"
              className="stroke-muted-foreground"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="18"
              y1="26"
              x2="23"
              y2="47"
              className="stroke-muted-foreground"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Lingkaran Target (Tampak Samping / Perspektif) */}
            <ellipse
              cx="16"
              cy="17"
              rx="7"
              ry="13"
              className="fill-background stroke-foreground"
              strokeWidth="2"
            />
            <ellipse
              cx="15"
              cy="17"
              rx="4.5"
              ry="8.5"
              className="fill-foreground/20 stroke-foreground"
              strokeWidth="1.2"
            />
            {/* Titik Tengah Bullseye */}
            <ellipse
              cx="14"
              cy="17"
              rx="2"
              ry="4"
              className="fill-emerald-400"
            />
          </svg>
        </motion.div>
      </div>
    </div>
  )
}