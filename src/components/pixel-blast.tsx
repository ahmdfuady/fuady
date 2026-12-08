"use client"

import { useTheme } from "next-themes"
import { useEffect, useRef } from "react"

export interface PixelBlastProps {
  className?: string
  color?: string
  pixelSize?: number
  patternScale?: number
  patternDensity?: number
  speed?: number
  opacity?: number
  onReady?: () => void
}

const VERTEX_SHADER_SOURCE = `
attribute vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`

const FRAGMENT_SHADER_SOURCE = `
precision highp float;

uniform vec2 uResolution;
uniform vec3 uColor;
uniform float uTime;
uniform float uPixelSize;
uniform float uScale;
uniform float uDensity;
uniform float uOpacity;
uniform float uDotSize;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

void main() {
  vec2 cell = floor(gl_FragCoord.xy / uPixelSize);
  vec2 cellUv = fract(gl_FragCoord.xy / uPixelSize);
  vec2 uv = cell * uPixelSize / uResolution;

  float field = noise(uv * uScale * 10.0 + vec2(uTime * 0.06, -uTime * 0.04));
  float density = smoothstep(0.34, 0.72, field) * uDensity;
  float visible = step(1.0 - density, hash(cell));
  float dot = step(max(abs(cellUv.x - 0.5), abs(cellUv.y - 0.5)), uDotSize);
  float edge = smoothstep(0.0, 0.12, min(min(uv.x, uv.y), min(1.0 - uv.x, 1.0 - uv.y)));

  gl_FragColor = vec4(uColor, visible * dot * edge * uOpacity);
}
`

const WEBGL2_VERTEX_SHADER_SOURCE = `#version 300 es
precision highp float;
${VERTEX_SHADER_SOURCE.replace("attribute", "in")}`

const WEBGL2_FRAGMENT_SHADER_SOURCE = `#version 300 es
precision highp float;
out vec4 fragmentColor;
${FRAGMENT_SHADER_SOURCE.replace("gl_FragColor", "fragmentColor")}`

function parseHexOrCssColor(colorStr: string): [number, number, number] {
  const trimmed = colorStr.trim()
  if (trimmed.startsWith("#")) {
    let hex = trimmed.slice(1)
    if (hex.length === 3) {
      hex = hex
        .split("")
        .map((c) => c + c)
        .join("")
    }
    if (hex.length >= 6) {
      const num = parseInt(hex.slice(0, 6), 16)
      return [
        ((num >> 16) & 255) / 255,
        ((num >> 8) & 255) / 255,
        (num & 255) / 255,
      ]
    }
  }
  return [0.63, 0.63, 0.67]
}

export function PixelBlast({
  className = "",
  color,
  pixelSize = 7,
  patternScale = 2,
  patternDensity = 0.78,
  speed = 2.0,
  opacity,
  onReady,
}: PixelBlastProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const { resolvedTheme } = useTheme()

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    const getIsDark = () => {
      if (resolvedTheme === "dark") return true
      if (resolvedTheme === "light") return false
      return document.documentElement.classList.contains("dark")
    }

    const getColorRgb = (): [number, number, number] => {
      if (color) return parseHexOrCssColor(color)
      return getIsDark() ? [0.8, 0.8, 0.80] : [0.12, 0.15, 0.2]
    }

    const getOpacity = (): number => {
      if (opacity !== undefined) return opacity
      return getIsDark() ? 0.38 : 0.72
    }

    const webgl2 = canvas.getContext("webgl2", {
      alpha: true,
      antialias: false,
      powerPreference: "low-power",
    })
    const gl =
      webgl2 ||
      canvas.getContext("webgl", {
        alpha: true,
        antialias: false,
        powerPreference: "low-power",
      })

    if (!gl) {
      const context = canvas.getContext("2d")
      if (!context) {
        console.error(
          "PixelBlast could not create a WebGL or 2D canvas context."
        )
        return
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 1.25)
      const hash = (x: number, y: number) => {
        const value = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
        return value - Math.floor(value)
      }
      const smoothstep = (edge0: number, edge1: number, value: number) => {
        const t = Math.max(0, Math.min(1, (value - edge0) / (edge1 - edge0)))
        return t * t * (3 - 2 * t)
      }
      const noise = (x: number, y: number) => {
        const ix = Math.floor(x)
        const iy = Math.floor(y)
        const fx = x - ix
        const fy = y - iy
        const sx = fx * fx * (3 - 2 * fx)
        const sy = fy * fy * (3 - 2 * fy)
        const top = hash(ix, iy) * (1 - sx) + hash(ix + 1, iy) * sx
        const bottom = hash(ix, iy + 1) * (1 - sx) + hash(ix + 1, iy + 1) * sx
        return top * (1 - sy) + bottom * sy
      }

      const FRAME_DURATION = 1000 / 20
      const VSYNC_BUDGET_MS = 6
      let animationFrameId = 0
      let frameTimerId = 0
      let nextFrameAt = 0
      let lastTimestamp = 0
      let accumulatedTime = 0
      let isTransitioning =
        document.documentElement.hasAttribute("data-page-transitioning") ||
        document.documentElement.hasAttribute("data-theme-transition") ||
        document.documentElement.hasAttribute("data-modal-open")

      const drawFallback = (time = 0) => {
        const width = container.clientWidth || window.innerWidth || 1
        const height = container.clientHeight || window.innerHeight || 1
        const canvasWidth = Math.floor(width * dpr)
        const canvasHeight = Math.floor(height * dpr)
        if (canvas.width !== canvasWidth || canvas.height !== canvasHeight) {
          canvas.width = canvasWidth
          canvas.height = canvasHeight
        }
        canvas.style.width = `${width}px`
        canvas.style.height = `${height}px`
        context.setTransform(dpr, 0, 0, dpr, 0, 0)
        context.clearRect(0, 0, width, height)

        const cellSize = pixelSize / dpr
        const columns = Math.ceil(canvas.width / pixelSize)
        const rows = Math.ceil(canvas.height / pixelSize)
        const dotSize = getIsDark() ? 0.17 : 0.22
        const [r, g, b] = getColorRgb().map((value) => Math.round(value * 255))
        const fillOpacity = getOpacity()
        context.fillStyle = `rgb(${r}, ${g}, ${b})`

        for (let row = 0; row < rows; row += 1) {
          for (let column = 0; column < columns; column += 1) {
            const uvX = (column * pixelSize) / canvas.width
            const uvY = ((rows - row - 1) * pixelSize) / canvas.height
            const field = noise(
              uvX * patternScale * 10 + time * 0.06,
              uvY * patternScale * 10 - time * 0.04
            )
            const density = smoothstep(0.34, 0.72, field) * patternDensity
            if (hash(column, rows - row - 1) < 1 - density) continue

            const edge = smoothstep(
              0,
              0.12,
              Math.min(uvX, uvY, 1 - uvX, 1 - uvY)
            )
            context.globalAlpha = edge * fillOpacity
            context.fillRect(
              column * cellSize + cellSize * (0.5 - dotSize),
              row * cellSize + cellSize * (0.5 - dotSize),
              cellSize * dotSize * 2,
              cellSize * dotSize * 2
            )
          }
        }
        context.globalAlpha = 1
      }

      const stopAnimation = () => {
        if (animationFrameId) {
          cancelAnimationFrame(animationFrameId)
          animationFrameId = 0
        }
        if (frameTimerId) {
          window.clearTimeout(frameTimerId)
          frameTimerId = 0
        }
        lastTimestamp = 0
      }

      const scheduleFrame = () => {
        const delay = Math.max(
          0,
          nextFrameAt - performance.now() - VSYNC_BUDGET_MS
        )
        frameTimerId = window.setTimeout(() => {
          frameTimerId = 0
          animationFrameId = requestAnimationFrame(loop)
        }, delay)
      }

      const loop = (timestamp: number) => {
        animationFrameId = 0
        if (
          isTransitioning ||
          document.hidden ||
          document.documentElement.hasAttribute("data-modal-open")
        ) {
          return
        }

        if (lastTimestamp) {
          accumulatedTime += Math.min(timestamp - lastTimestamp, 50) / 1000
        }
        lastTimestamp = timestamp
        drawFallback(accumulatedTime * speed)
        nextFrameAt = Math.max(performance.now(), nextFrameAt) + FRAME_DURATION
        scheduleFrame()
      }

      const startAnimation = () => {
        if (
          !animationFrameId &&
          !frameTimerId &&
          !reducedMotion &&
          !isTransitioning &&
          !document.hidden &&
          !document.documentElement.hasAttribute("data-modal-open")
        ) {
          nextFrameAt = performance.now()
          scheduleFrame()
        }
      }

      const resize = () => {
        drawFallback(accumulatedTime * speed)
        startAnimation()
      }

      const handleTransitionState = () => {
        isTransitioning =
          document.documentElement.hasAttribute("data-page-transitioning") ||
          document.documentElement.hasAttribute("data-theme-transition") ||
          document.documentElement.hasAttribute("data-modal-open")
        if (isTransitioning) stopAnimation()
        else startAnimation()
      }

      const handleVisibility = () => {
        if (document.hidden) stopAnimation()
        else startAnimation()
      }

      const resizeObserver = new ResizeObserver(resize)
      const themeObserver = new MutationObserver(() =>
        drawFallback(accumulatedTime * speed)
      )
      const transitionObserver = new MutationObserver(handleTransitionState)
      resizeObserver.observe(container)
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"],
      })
      transitionObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: [
          "data-page-transitioning",
          "data-theme-transition",
          "data-modal-open",
        ],
      })
      document.addEventListener("visibilitychange", handleVisibility)
      window.addEventListener("resize", resize, { passive: true })
      drawFallback()
      startAnimation()
      onReady?.()

      return () => {
        stopAnimation()
        resizeObserver.disconnect()
        themeObserver.disconnect()
        transitionObserver.disconnect()
        document.removeEventListener("visibilitychange", handleVisibility)
        window.removeEventListener("resize", resize)
      }
    }

    const compileShader = (type: number, src: string) => {
      const shader = gl.createShader(type)
      if (!shader) return null
      gl.shaderSource(shader, src)
      gl.compileShader(shader)
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error(
          "PixelBlast shader compilation failed:",
          gl.getShaderInfoLog(shader)
        )
        gl.deleteShader(shader)
        return null
      }
      return shader
    }

    const vertShader = compileShader(
      gl.VERTEX_SHADER,
      webgl2 ? WEBGL2_VERTEX_SHADER_SOURCE : VERTEX_SHADER_SOURCE
    )
    const fragShader = compileShader(
      gl.FRAGMENT_SHADER,
      webgl2 ? WEBGL2_FRAGMENT_SHADER_SOURCE : FRAGMENT_SHADER_SOURCE
    )
    if (!vertShader || !fragShader) return

    const program = gl.createProgram()
    if (!program) return

    gl.attachShader(program, vertShader)
    gl.attachShader(program, fragShader)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error(
        "PixelBlast program linking failed:",
        gl.getProgramInfoLog(program)
      )
      gl.deleteProgram(program)
      return
    }

    gl.useProgram(program)

    const positionBuffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer)
    const positions = new Float32Array([
      -1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1,
    ])
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW)

    const posAttr = gl.getAttribLocation(program, "position")
    gl.enableVertexAttribArray(posAttr)
    gl.vertexAttribPointer(posAttr, 2, gl.FLOAT, false, 0, 0)

    const uResolutionLoc = gl.getUniformLocation(program, "uResolution")
    const uColorLoc = gl.getUniformLocation(program, "uColor")
    const uTimeLoc = gl.getUniformLocation(program, "uTime")
    const uPixelSizeLoc = gl.getUniformLocation(program, "uPixelSize")
    const uScaleLoc = gl.getUniformLocation(program, "uScale")
    const uDensityLoc = gl.getUniformLocation(program, "uDensity")
    const uOpacityLoc = gl.getUniformLocation(program, "uOpacity")
    const uDotSizeLoc = gl.getUniformLocation(program, "uDotSize")

    gl.enable(gl.BLEND)
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)

    const dpr = Math.min(window.devicePixelRatio || 1, 1.25)

    const getDotSize = (): number => {
      const isDark = getIsDark()
      return isDark ? 0.17 : 0.22
    }

    let colorRgb = getColorRgb()
    let currentOpacity = getOpacity()
    let currentDotSize = getDotSize()

    const refreshThemeUniforms = () => {
      colorRgb = getColorRgb()
      currentOpacity = getOpacity()
      currentDotSize = getDotSize()
    }

    const FRAME_DURATION = 1000 / 30
    const VSYNC_BUDGET_MS = 6

    let isIntersecting = true
    let isTransitioning = false
    let animFrameId = 0
    let frameTimerId = 0
    let nextFrameAt = 0
    let lastTimestamp = 0
    let accumulatedTime = 0
    let isPageLoaded =
      typeof document !== "undefined" && document.readyState === "complete"

    const render = (time?: number) => {
      if (
        !isIntersecting ||
        isTransitioning ||
        document.hidden ||
        document.documentElement.hasAttribute("data-modal-open")
      ) {
        return
      }

      if (time !== undefined) {
        if (lastTimestamp) {
          accumulatedTime += Math.min(time - lastTimestamp, 50) / 1000
        }
        lastTimestamp = time
      }

      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)

      const [r, g, b] = colorRgb

      gl.uniform2f(uResolutionLoc, canvas.width, canvas.height)
      gl.uniform3f(uColorLoc, r, g, b)
      gl.uniform1f(uTimeLoc, accumulatedTime * speed)
      gl.uniform1f(uPixelSizeLoc, pixelSize)
      gl.uniform1f(uScaleLoc, patternScale)
      gl.uniform1f(uDensityLoc, patternDensity)
      gl.uniform1f(uOpacityLoc, currentOpacity)
      gl.uniform1f(uDotSizeLoc, currentDotSize)

      gl.drawArrays(gl.TRIANGLES, 0, 6)
    }

    const stopAnimation = () => {
      if (animFrameId) {
        cancelAnimationFrame(animFrameId)
        animFrameId = 0
      }
      if (frameTimerId) {
        window.clearTimeout(frameTimerId)
        frameTimerId = 0
      }
      lastTimestamp = 0
    }

    const scheduleFrame = () => {
      const delay = Math.max(
        0,
        nextFrameAt - performance.now() - VSYNC_BUDGET_MS
      )
      frameTimerId = window.setTimeout(() => {
        frameTimerId = 0
        animFrameId = requestAnimationFrame(loop)
      }, delay)
    }

    const loop = (timestamp: number) => {
      animFrameId = 0
      if (
        !isIntersecting ||
        isTransitioning ||
        document.hidden ||
        document.documentElement.hasAttribute("data-modal-open")
      ) {
        return
      }

      render(timestamp)
      nextFrameAt = Math.max(performance.now(), nextFrameAt) + FRAME_DURATION
      scheduleFrame()
    }

    const startAnimation = () => {
      if (
        !animFrameId &&
        !frameTimerId &&
        !reducedMotion &&
        isIntersecting &&
        !isTransitioning &&
        !document.hidden &&
        isPageLoaded
      ) {
        nextFrameAt = performance.now()
        scheduleFrame()
      }
    }

    const resize = () => {
      const width = container.clientWidth || window.innerWidth || 1
      const height = container.clientHeight || window.innerHeight || 1
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      render()
      if (
        !reducedMotion &&
        isIntersecting &&
        !document.hidden &&
        isPageLoaded
      ) {
        startAnimation()
      }
    }

    const updateColor = () => {
      refreshThemeUniforms()
      render()
    }

    const resizeObserver = new ResizeObserver(resize)
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isIntersecting = entry?.isIntersecting ?? false
      if (isIntersecting && isPageLoaded) startAnimation()
      else stopAnimation()
    })

    const classObserver = new MutationObserver(updateColor)

    const handleTransitionState = () => {
      isTransitioning =
        document.documentElement.hasAttribute("data-page-transitioning") ||
        document.documentElement.hasAttribute("data-theme-transition") ||
        document.documentElement.hasAttribute("data-modal-open")
      if (isTransitioning) stopAnimation()
      else if (isPageLoaded) startAnimation()
    }

    const transitionObserver = new MutationObserver(handleTransitionState)

    const handleVisibility = () => {
      if (document.hidden) stopAnimation()
      else if (isPageLoaded) startAnimation()
    }

    resize()
    render()

    resizeObserver.observe(container)
    intersectionObserver.observe(container)
    classObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    })
    transitionObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: [
        "data-page-transitioning",
        "data-theme-transition",
        "data-modal-open",
      ],
    })

    document.addEventListener("visibilitychange", handleVisibility)
    document.addEventListener("modalstatechange", handleTransitionState)
    window.addEventListener("resize", resize, { passive: true })

    const handlePageLoad = () => {
      isPageLoaded = true
      if (!reducedMotion) {
        startAnimation()
      }
    }

    if (!isPageLoaded) {
      window.addEventListener("load", handlePageLoad, { once: true })
      const timer = window.setTimeout(handlePageLoad, 1500)
      onReady?.()

      return () => {
        window.clearTimeout(timer)
        stopAnimation()
        resizeObserver.disconnect()
        intersectionObserver.disconnect()
        classObserver.disconnect()
        transitionObserver.disconnect()
        document.removeEventListener("visibilitychange", handleVisibility)
        document.removeEventListener("modalstatechange", handleTransitionState)
        window.removeEventListener("resize", resize)
        window.removeEventListener("load", handlePageLoad)

        if (positionBuffer) gl.deleteBuffer(positionBuffer)
        if (vertShader) gl.deleteShader(vertShader)
        if (fragShader) gl.deleteShader(fragShader)
        if (program) gl.deleteProgram(program)
      }
    }

    handlePageLoad()
    onReady?.()

    return () => {
      stopAnimation()
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      classObserver.disconnect()
      transitionObserver.disconnect()
      document.removeEventListener("visibilitychange", handleVisibility)
      document.removeEventListener("modalstatechange", handleTransitionState)
      window.removeEventListener("resize", resize)

      if (positionBuffer) gl.deleteBuffer(positionBuffer)
      if (vertShader) gl.deleteShader(vertShader)
      if (fragShader) gl.deleteShader(fragShader)
      if (program) gl.deleteProgram(program)
    }
  }, [
    color,
    onReady,
    opacity,
    patternDensity,
    patternScale,
    pixelSize,
    speed,
    resolvedTheme,
  ])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden select-none ${className}`}
    >
      <canvas ref={canvasRef} className="block size-full" />
    </div>
  )
}
