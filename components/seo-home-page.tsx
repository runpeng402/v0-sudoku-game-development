import Link from "next/link"
import { BookOpen, Brain, CalendarDays, CheckCircle, Clock, FileText, Play, Printer, Target, Wand2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DailySudokuGame } from "@/components/daily-sudoku-game"
import { dailyDateKey, dailyDifficulties, dailyPuzzle } from "@/lib/daily-sudoku"
import { homeCopy, htmlLangByLocale, localizedPath, localizedUrl, pageCopy, siteUrl, type SeoLocale } from "@/lib/seo-locales"

interface SeoHomePageProps {
  locale: SeoLocale
}

export function SeoHomePage({ locale }: SeoHomePageProps) {
  const copy = homeCopy[locale]
  const todayKey = dailyDateKey()
  const homePuzzles = dailyDifficulties.map((difficulty) => dailyPuzzle(todayKey, difficulty))
  const learning = [
    { href: localizedPath(locale, pageCopy.howToPlay.path), title: copy.learn, icon: BookOpen },
    { href: localizedPath(locale, pageCopy.rules.path), title: copy.rules, icon: FileText },
    { href: localizedPath(locale, pageCopy.printable.path), title: copy.printable, icon: Printer },
    { href: localizedPath(locale, "/strategies"), title: locale === "zh" ? "数独策略" : locale === "es" ? "Estrategias" : "Sudoku Strategies", icon: Target },
    ...(locale === "en"
      ? [
          { href: "/sudoku-practice", title: "Technique Practice", icon: Brain },
          { href: "/daily-sudoku", title: "Daily Sudoku", icon: CalendarDays },
          { href: "/sudoku-solver", title: "Sudoku Solver", icon: Wand2 },
          { href: "/articles", title: "Sudoku Articles", icon: BookOpen },
        ]
      : []),
  ]
  const playHref = localizedPath(locale, "/play")
  const stats = [
    ["Free", locale === "zh" ? "无需注册" : locale === "es" ? "Sin registro" : "No sign-up"],
    ["3", locale === "zh" ? "难度等级" : locale === "es" ? "Niveles" : "Difficulty levels"],
    ["Hints", locale === "zh" ? "智能提示" : locale === "es" ? "Pistas útiles" : "With explanations"],
    ["PDF", locale === "zh" ? "可打印题目" : locale === "es" ? "Imprimibles" : "Printable puzzles"],
  ]
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "SudokuStudio",
      url: localizedUrl(locale, "/"),
      inLanguage: htmlLangByLocale[locale],
      description: copy.description,
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "SudokuStudio",
      url: siteUrl,
      logo: `${siteUrl}/apple-icon.png`,
    },
  ]

  return (
    <div className="min-h-screen bg-white" lang={htmlLangByLocale[locale]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <main>
        <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-4 py-16 md:py-20">
          <div className="mx-auto max-w-5xl text-center">
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-gray-950 md:text-6xl">{copy.h1}</h1>
              <p className="mx-auto mt-6 max-w-3xl text-xl leading-8 text-gray-700">{copy.subtitle}</p>
              <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-gray-600">{copy.intro}</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button asChild size="lg">
                  <Link href={playHref}>
                    <Play className="mr-2 h-5 w-5" />
                    {copy.play}
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href={localizedPath(locale, pageCopy.howToPlay.path)}>
                    <BookOpen className="mr-2 h-5 w-5" />
                    {copy.learn}
                  </Link>
                </Button>
              </div>
            </div>

            <div className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-6 md:grid-cols-4">
              {stats.map(([value, label]) => (
                <div key={label} className="text-center">
                  <div className="text-2xl font-bold text-gray-950">{value}</div>
                  <div className="mt-1 text-sm text-gray-600">{label}</div>
                </div>
              ))}
            </div>

            <div className="mx-auto mt-10 w-full max-w-5xl rounded-xl border bg-white p-4 text-left shadow-sm sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b pb-3">
                <div>
                  <p className="text-sm font-semibold text-gray-950">
                    {locale === "zh" ? "立即在线畅玩 9×9 数独（无需跳转）" : locale === "es" ? "Juega Sudoku 9×9 aquí mismo" : "Play Instant 9×9 Sudoku (Easy, Medium & Hard)"}
                  </p>
                  <p className="text-xs text-gray-500">
                    {locale === "zh" ? "点击任意空格即可填数、记候选笔记或获取提示" : locale === "es" ? "Haz clic en cualquier casilla para escribir números o notas" : "Click any empty square to type 1–9, toggle pencil notes, or reveal a hint"}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 text-xs">
                  <Link href="/sudoku-solver" className="rounded bg-blue-50 px-2.5 py-1 font-medium text-blue-700 hover:bg-blue-100">
                    {locale === "zh" ? "卡关？单步推理解析器 →" : locale === "es" ? "Solucionador paso a paso →" : "Stuck? Step-by-Step Solver →"}
                  </Link>
                  <Link href={playHref} className="rounded bg-slate-100 px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-200">
                    {locale === "zh" ? "无限题库模式 →" : locale === "es" ? "Modo ilimitado →" : "Unlimited Mode →"}
                  </Link>
                </div>
              </div>
              <DailySudokuGame puzzles={homePuzzles} />
            </div>
          </div>
        </section>

        <section className="px-4 py-16">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-3xl font-bold text-gray-950">{copy.featuresTitle}</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {copy.features.map(([title, text]) => (
                <Card key={title}>
                  <CardHeader>
                    <CheckCircle className="mb-2 h-6 w-6 text-blue-600" />
                    <CardTitle className="text-lg">{title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm leading-6 text-gray-600">{text}</CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-slate-50 px-4 py-16">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <h2 className="text-3xl font-bold text-gray-950">{copy.learningTitle}</h2>
              <p className="mt-3 text-gray-600">{copy.learningDescription}</p>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {learning.map((item) => (
                <Link key={item.href} href={item.href} className="rounded-lg border bg-white p-6 shadow-sm transition hover:border-blue-300">
                  <item.icon className="h-7 w-7 text-blue-600" />
                  <h3 className="mt-4 font-semibold text-gray-950">{item.title}</h3>
                </Link>
              ))}
            </div>
            {locale === "en" && (
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                <li><Link className="text-blue-700 underline" href="/word-sudoku">Play Word Sudoku</Link></li>
                <li><Link className="text-blue-700 underline" href="/159-sudoku-rule">Practice the 159 Sudoku rule</Link></li>
                <li><Link className="text-blue-700 underline" href="/sudoku-rules-pdf">Sudoku rules PDF</Link></li>
                <li><Link className="text-blue-700 underline" href="/sudoku-rules-bangla"><span lang="bn">বাংলায় সুডোকুর নিয়ম</span></Link></li>
                <li><Link className="text-blue-700 underline" href="/es/sudoku-facil"><span lang="es">Sudoku fácil gratis</span></Link></li>
              </ul>
            )}
            {locale === "es" && (
              <p className="mt-5 text-sm"><Link className="text-blue-700 underline" href="/es/sudoku-facil">Sudoku fácil gratis con pistas</Link></p>
            )}
          </div>
        </section>

        <section className="px-4 py-16">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-3xl font-bold text-gray-950">{copy.benefitsTitle}</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {copy.benefits.map(([title, text], index) => {
                const Icon = index === 0 ? Brain : index === 1 ? Clock : Target
                return (
                  <div key={title} className="rounded-lg border p-6">
                    <Icon className="h-7 w-7 text-blue-600" />
                    <h3 className="mt-4 font-semibold text-gray-950">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t px-4 py-8 text-center text-sm text-gray-500">
        {locale === "en" && (
          <nav aria-label="Footer" className="mb-4 flex flex-wrap justify-center gap-x-6 gap-y-2">
            <Link href="/play" className="hover:text-blue-700">Play Sudoku</Link>
            <Link href="/daily-sudoku" className="hover:text-blue-700">Daily Sudoku</Link>
            <Link href="/sudoku-solver" className="hover:text-blue-700">Solver</Link>
            <Link href="/how-to-play-sudoku" className="hover:text-blue-700">How to Play</Link>
            <Link href="/sudoku-rules" className="hover:text-blue-700">Rules</Link>
            <Link href="/strategies" className="hover:text-blue-700">Strategies</Link>
            <Link href="/sudoku-practice" className="hover:text-blue-700">Practice</Link>
            <Link href="/printable-sudoku" className="hover:text-blue-700">Printable</Link>
            <Link href="/variants" className="hover:text-blue-700">Variants</Link>
            <Link href="/articles" className="hover:text-blue-700">Articles</Link>
            <Link href="/sitemap" className="hover:text-blue-700">Sitemap</Link>
          </nav>
        )}
        © {new Date().getFullYear()} SudokuStudio
      </footer>
    </div>
  )
}
