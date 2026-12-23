"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import Script from "next/script"
import { useEffect, useState } from "react"
import { infoPages, infoTitles } from "@/lib/site-information"
import { htmlLangByLocale, localizedPath, type SeoLocale } from "@/lib/seo-locales"

const messages = {
  en: {
    settings: "Cookie settings", off: "Analytics off", on: "Analytics on",
    body: "We save daily progress on this device. May we use optional Google Analytics cookies to see which puzzles and lessons people use?",
    allow: "Allow analytics", decline: "Essential only", temporary: "Your browser could not save this choice for future visits.",
  },
  zh: {
    settings: "Cookie 设置", off: "统计已关闭", on: "统计已开启",
    body: "每日进度保存在本机。是否允许使用可选的 Google Analytics Cookie，帮助我们了解哪些题目和教程有人使用？",
    allow: "允许统计", decline: "仅限必要功能", temporary: "浏览器无法为下次访问保存此选择。",
  },
  es: {
    settings: "Configurar cookies", off: "Estadísticas desactivadas", on: "Estadísticas activadas",
    body: "Guardamos tu progreso diario en este dispositivo. ¿Permites las cookies opcionales de Google Analytics para saber qué ejercicios y guías se usan?",
    allow: "Permitir estadísticas", decline: "Solo esenciales", temporary: "El navegador no pudo guardar tu elección para futuras visitas.",
  },
}

const storageKey = "sudokustudio:analytics:v1"
const measurementId = "G-R4JL9PF838"
type Choice = "allow" | "deny" | null
type AnalyticsWindow = Window & {
  dataLayer?: unknown[]
  gtag?: (...args: unknown[]) => void
  "ga-disable-G-R4JL9PF838"?: boolean
}

const productLinks: Record<SeoLocale, { href: string; label: string }[]> = {
  en: [
    { href: "/play", label: "Play Sudoku" },
    { href: "/daily-sudoku", label: "Daily Sudoku" },
    { href: "/sudoku-solver", label: "Sudoku Solver" },
    { href: "/sudoku-practice", label: "Practice" },
    { href: "/printable-sudoku", label: "Printable PDF" },
    { href: "/how-to-play-sudoku", label: "How to Play" },
    { href: "/sudoku-rules", label: "Rules" },
    { href: "/strategies", label: "Strategies" },
    { href: "/variants", label: "Variants" },
    { href: "/articles", label: "Articles" },
    { href: "/sitemap", label: "Sitemap" },
  ],
  es: [
    { href: "/es/play", label: "Jugar Sudoku" },
    { href: "/es/sudoku-facil", label: "Sudoku fácil" },
    { href: "/es/printable-sudoku", label: "Sudoku imprimible" },
    { href: "/es/how-to-play-sudoku", label: "Cómo jugar" },
    { href: "/es/sudoku-rules", label: "Reglas" },
    { href: "/es/strategies", label: "Estrategias" },
  ],
  zh: [
    { href: "/zh/play", label: "开始数独" },
    { href: "/zh/printable-sudoku", label: "可打印数独" },
    { href: "/zh/how-to-play-sudoku", label: "数独怎么玩" },
    { href: "/zh/sudoku-rules", label: "数独规则" },
    { href: "/zh/strategies", label: "数独策略" },
  ],
}

const productNavLabel: Record<SeoLocale, string> = {
  en: "Sudoku tools and guides",
  es: "Herramientas y guías de Sudoku",
  zh: "数独工具与教程",
}

function removeAnalyticsCookies() {
  try {
    for (const entry of document.cookie.split(";")) {
      const name = entry.trim().split("=")[0]
      if (name !== "_ga" && name !== "_ga_R4JL9PF838") continue
      for (const scope of ["", "; Domain=" + location.hostname, "; Domain=sudokustudio.app"]) {
        document.cookie = name + "=; Path=/; Max-Age=0" + scope
      }
    }
  } catch {
    // Cookies may be unavailable in a restricted browser.
  }
}

function configureAnalytics(enabled: boolean) {
  const browser = window as AnalyticsWindow
  browser["ga-disable-G-R4JL9PF838"] = !enabled
  if (!enabled || browser.gtag) return
  browser.dataLayer = browser.dataLayer || []
  browser.gtag = function () { browser.dataLayer!.push(arguments) }
  browser.gtag("consent", "default", {
    analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
  })
  browser.gtag("js", new Date())
  browser.gtag("config", measurementId, { allow_google_signals: false, allow_ad_personalization_signals: false })
}

export function SiteFooter() {
  const path = usePathname()
  const locale: SeoLocale = path.startsWith("/zh/") || path === "/zh" ? "zh"
    : path.startsWith("/es/") || path === "/es" ? "es" : "en"
  const copy = messages[locale]
  const [choice, setChoice] = useState<Choice>(null)
  const [editing, setEditing] = useState<boolean | null>(null)
  const [temporary, setTemporary] = useState(false)
  const excluded = path.includes("kids") || path.startsWith("/admin/")
  const analytics = choice === "allow" && !excluded
  const expanded = editing ?? (choice === null && !excluded)

  useEffect(() => {
    function readChoice() {
      try {
        const saved = localStorage.getItem(storageKey)
        const next = saved === "allow" || saved === "deny" ? saved : null
        if (next !== "allow") removeAnalyticsCookies()
        setChoice(next)
      } catch {
        setChoice(null)
      }
    }
    try {
      // The retired profile could contain a password in the email field.
      // Never read or migrate its value. Preserve unrelated game progress.
      localStorage.removeItem("sudoku_user")
    } catch { /* Storage may be disabled. */ }
    readChoice()
    function sync(event: StorageEvent) {
      if (event.key === storageKey || event.key === null) readChoice()
    }
    window.addEventListener("storage", sync)
    return () => window.removeEventListener("storage", sync)
  }, [])

  useEffect(() => {
    configureAnalytics(analytics)
  }, [analytics])

  function save(next: Exclude<Choice, null>) {
    if (next === "deny") {
      configureAnalytics(false)
      removeAnalyticsCookies()
    }
    try {
      localStorage.setItem(storageKey, next)
      setTemporary(false)
    } catch {
      setTemporary(true)
    }
    setChoice(next)
    setEditing(false)
  }

  const button = "rounded-md border border-slate-400 bg-white px-3 py-2 font-medium text-slate-900 hover:border-blue-700 hover:text-blue-700"
  return (
    <footer lang={htmlLangByLocale[locale]} className="border-t border-slate-200 bg-white px-4 py-6 text-center text-sm text-slate-600 print:hidden">
      <nav className="mx-auto flex max-w-5xl flex-wrap justify-center gap-x-5 gap-y-2" aria-label={productNavLabel[locale]}>
        {productLinks[locale].map((link) => (
          <Link key={link.href} href={link.href} className="hover:text-blue-700 hover:underline">
            {link.label}
          </Link>
        ))}
      </nav>
      <nav className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-3" aria-label="SudokuStudio">
        {infoPages.map((page) => (
          <Link key={page} href={localizedPath(locale, "/" + page)} className="hover:text-blue-700 hover:underline">
            {infoTitles[locale][page]}
          </Link>
        ))}
        <button type="button" aria-expanded={expanded} aria-controls="cookie-options" className="text-blue-700 underline underline-offset-4" onClick={() => setEditing(!expanded)}>
          {copy.settings}
        </button>
      </nav>
      <div id="cookie-options" hidden={!expanded} className="mx-auto mt-5 max-w-xl rounded-lg bg-slate-50 p-4">
        <p className="leading-6">{copy.body}</p>
        <div className="mt-3 flex flex-wrap justify-center gap-3">
          <button type="button" className={button} onClick={() => save("deny")}>{copy.decline}</button>
          <button type="button" className={button} onClick={() => save("allow")}>{copy.allow}</button>
        </div>
      </div>
      <p role="status" className="mt-4 text-xs">
        {choice && (choice === "allow" ? copy.on : copy.off)} {temporary && copy.temporary}
      </p>
      <p className="mt-2 text-xs">© {new Date().getFullYear()} SudokuStudio</p>
      {analytics && <Script src={"https://www.googletagmanager.com/gtag/js?id=" + measurementId} strategy="afterInteractive" />}
    </footer>
  )
}
