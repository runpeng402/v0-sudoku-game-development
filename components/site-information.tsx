import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { infoCopy, infoTitles, type InfoPage } from "@/lib/site-information"
import { htmlLangByLocale, localizedAlternates, localizedPath, type SeoLocale } from "@/lib/seo-locales"

export function informationMetadata(locale: SeoLocale, page: InfoPage): Metadata {
  const title = infoTitles[locale][page]
  return {
    title: page === "about" ? title : title + " | SudokuStudio",
    description: infoCopy[locale][page].intro,
    alternates: localizedAlternates(locale, "/" + page),
  }
}

const labels = {
  en: ["Site information", "Open GitHub Issues", "How Google uses data", "Google ad settings", "Play Sudoku", "Updated 22 December 2026"],
  zh: ["网站信息", "打开 GitHub Issues", "Google 如何使用数据", "Google 广告设置", "开始游戏", "更新于 2026 年 12 月 22 日"],
  es: ["Información del sitio", "Abrir incidencias en GitHub", "Cómo usa Google los datos", "Ajustes de anuncios de Google", "Jugar al sudoku", "Actualizado el 22 de diciembre de 2026"],
}

export function SiteInformation({ locale, page }: { locale: SeoLocale; page: InfoPage }) {
  const { intro, sections } = infoCopy[locale][page]
  const [section, report, google, settings, play, updated] = labels[locale]
  const link = "font-medium text-blue-700 underline underline-offset-4 hover:text-blue-900"
  return (
    <main lang={htmlLangByLocale[locale]} className="mx-auto max-w-3xl px-5 py-10 text-slate-700 sm:py-16">
      <header className="border-b border-slate-200 pb-7">
        <div aria-hidden="true" className="float-right ml-3 grid h-16 w-16 grid-cols-3 gap-px border-2 border-slate-800 bg-slate-300 font-mono text-xs font-semibold sm:h-20 sm:w-20 sm:text-sm">
          {Array.from("528619374").map((digit) => (
            <span key={digit} className={"grid place-items-center " + (digit === "9" ? "bg-blue-700 text-white" : "bg-white text-slate-700")}>{digit}</span>
          ))}
        </div>
        <p className="text-sm font-semibold text-blue-700">{section}</p>
        <h1 className="mt-2 text-balance text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">{infoTitles[locale][page]}</h1>
        <p className="mt-5 text-lg leading-8">{intro}</p>
        {(page === "privacy" || page === "terms") && <time dateTime="2026-12-22" className="mt-4 block text-sm text-slate-600">{updated}</time>}
      </header>
      {sections.map(([title, body]) => (
        <section key={title} className="mt-7">
          <h2 className="text-xl font-semibold text-slate-950">{title}</h2>
          <p className="mt-2 leading-7">{body}</p>
        </section>
      ))}
      <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-slate-200 pt-6">
        {page === "contact" ? (
          <a className="inline-flex items-center gap-2 rounded-md bg-blue-700 px-4 py-3 font-semibold text-white hover:bg-blue-800" href="https://github.com/runpeng402/v0-sudoku-game-development/issues" rel="noreferrer">
            {report} <ArrowUpRight aria-hidden="true" size={18} />
          </a>
        ) : (
          <Link className={link} href={localizedPath(locale, "/contact")}>{infoTitles[locale].contact}</Link>
        )}
        {page === "privacy" ? <>
          <a className={link} href="https://policies.google.com/technologies/partner-sites">{google}</a>
          <a className={link} href="https://myadcenter.google.com/">{settings}</a>
        </> : (
          <Link className={link} href={localizedPath(locale, "/play")}>{play}</Link>
        )}
      </div>
    </main>
  )
}
