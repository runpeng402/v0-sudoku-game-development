"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Brain, BookOpen, CalendarDays, Grid, HelpCircle, Home, Printer, Target, UserCircle, Wand2 } from "lucide-react"
import { homeCopy, localizedPath, pageCopy, type SeoLocale } from "@/lib/seo-locales"
import { SeoLanguageLinks } from "@/components/seo-language-links"

const translatedPages = new Set(["/", pageCopy.howToPlay.path, pageCopy.rules.path, pageCopy.printable.path,
  "/strategies", "/play", "/login", "/user-center"])

export function SeoNavigation() {
  const pathname = usePathname()
  const prefix = pathname.match(/^\/(zh|es)(?=\/|$)/)?.[1]
  const locale: SeoLocale = prefix === "zh" || prefix === "es" ? prefix : "en"
  const path = prefix ? pathname.slice(prefix.length + 1) || "/" : pathname
  const copy = homeCopy[locale]
  const items = [
    { href: localizedPath(locale, "/"), label: locale === "en" ? "Home" : locale === "zh" ? "首页" : "Inicio", icon: Home },
    { href: localizedPath(locale, "/play"), label: locale === "zh" ? "游戏" : locale === "es" ? "Jugar" : "Play", icon: Grid },
    ...(locale === "en"
      ? [
          { href: "/sudoku-solver", label: "Solver", icon: Wand2 },
          { href: "/sudoku-practice", label: "Practice", icon: Brain },
          { href: "/daily-sudoku", label: "Daily", icon: CalendarDays },
        ]
      : [{ href: localizedPath(locale, "/strategies"), label: locale === "zh" ? "策略" : "Estrategias", icon: Target }]),
    { href: localizedPath(locale, pageCopy.printable.path), label: locale === "en" ? "Printable" : copy.printable, icon: Printer },
    { href: localizedPath(locale, pageCopy.howToPlay.path), label: copy.learn, icon: BookOpen },
    { href: localizedPath(locale, pageCopy.rules.path), label: locale === "en" ? "Rules" : copy.rules, icon: HelpCircle },
  ]
  const accountLabel = locale === "zh" ? "账号" : locale === "es" ? "Cuenta" : "Account"

  return (
    <nav aria-label={locale === "zh" ? "主导航" : locale === "es" ? "Navegación principal" : "Main navigation"} className="border-b bg-white/95 print:hidden">
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-2 px-3 py-2 md:px-6">
        <Link href={localizedPath(locale, "/")} className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded bg-blue-600 text-xs font-bold text-white">S</span>
          <span className="text-sm font-bold text-gray-950 sm:text-base">SudokuStudio</span>
        </Link>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          {items.map((item) => (
            <Link key={item.href} href={item.href} aria-current={item.href === pathname ? "page" : undefined} className="flex items-center gap-1 whitespace-nowrap text-xs font-medium text-gray-600 hover:text-blue-700 aria-[current=page]:font-semibold aria-[current=page]:text-blue-700 aria-[current=page]:underline aria-[current=page]:underline-offset-4">
              <item.icon aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <Link
            href={localizedPath(locale, "/user-center")}
            className="flex items-center gap-1 rounded border border-gray-200 px-2 py-0.5 text-xs font-medium text-gray-600 hover:border-blue-200 hover:text-blue-700"
          >
            <UserCircle className="h-3.5 w-3.5" />
            {accountLabel}
          </Link>
          <SeoLanguageLinks locale={locale} path={translatedPages.has(path) ? path : "/"} />
        </div>
      </div>
    </nav>
  )
}
