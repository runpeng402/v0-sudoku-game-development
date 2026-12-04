import type { Metadata } from "next"
import Link from "next/link"
import { SudokuRuleQuiz } from "@/components/sudoku-rule-quiz"

export const metadata: Metadata = {
  title: "সুডোকুর নিয়ম ও অনুশীলন | Sudoku Rules in Bangla",
  description: "বাংলায় সুডোকুর সারি, কলাম ও ৩×৩ ঘরের নিয়ম শিখুন। ছোট অনুশীলনে উত্তর দিয়ে নিয়মগুলো যাচাই করুন।",
  alternates: { canonical: "/sudoku-rules-bangla" },
  robots: { index: false, follow: true },
}

export default function SudokuRulesBanglaPage() {
  return (
    <main lang="bn" className="mx-auto max-w-3xl space-y-8 px-4 py-10">
      <header className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">বাংলায় সুডোকুর নিয়ম</h1>
        <p className="leading-7 text-slate-700">সুডোকুর ছকে ৯টি সারি, ৯টি কলাম ও ৯টি ছোট ৩×৩ বর্গ আছে। দেওয়া সংখ্যাগুলো বদলানো যাবে না। ফাঁকা ঘরগুলোতে ১ থেকে ৯ পর্যন্ত সংখ্যা বসাতে হবে।</p>
      </header>
      <ol className="list-decimal space-y-2 rounded-xl border py-4 pl-10 pr-4 text-slate-700">
        <li>প্রতিটি সারিতে ১ থেকে ৯ পর্যন্ত প্রতিটি সংখ্যা একবার করে থাকবে।</li>
        <li>প্রতিটি কলামেও প্রতিটি সংখ্যা একবার করে থাকবে।</li>
        <li>প্রতিটি ৩×৩ বর্গেও একই সংখ্যা দুবার বসানো যাবে না।</li>
      </ol>
      <section className="space-y-5">
        <h2 className="text-xl font-semibold">উত্তর দিয়ে অনুশীলন করুন</h2>
        <SudokuRuleQuiz question="এই সারিতে কোন সংখ্যাটি নেই?" choices={["৫", "৭", "৮"]} correct={1}
          explanation="ঠিক! সারিতে ১ থেকে ৯ পর্যন্ত সব সংখ্যা থাকার কথা। শুধু ৭ নেই।"
          retry="সারিটিতে কোন সংখ্যাটি একবারও দেখা যাচ্ছে না, খেয়াল করুন।">
          <p className="mb-4 rounded-lg border bg-white px-3 py-3 text-lg font-semibold">২ ৯ ১ ৫ ৩ ৮ ৪ ৬ □</p>
        </SudokuRuleQuiz>
        <SudokuRuleQuiz question="একটি কলামে আগে থেকেই ৪ আছে। একই কলামের অন্য ঘরে কি ৪ বসানো যাবে?"
          choices={["হ্যাঁ", "না"]} correct={1}
          explanation="ঠিক! একই কলামে কোনো সংখ্যা দুবার বসানো যায় না।"
          retry="সারি ছাড়াও কলামের নিয়মটি খেয়াল করুন।" />
        <SudokuRuleQuiz question="সারি ও কলামে ৬ নেই, কিন্তু একই ৩×৩ বর্গে ৬ আছে। ফাঁকা ঘরটিতে কি ৬ বসবে?"
          choices={["হ্যাঁ", "না"]} correct={1}
          explanation="ঠিক! সংখ্যা বসানোর আগে সারি, কলাম ও ৩×৩ বর্গ তিনটিই দেখতে হবে।"
          retry="একই ৩×৩ বর্গে একটি সংখ্যা কতবার থাকতে পারে, ভাবুন।" />
      </section>
      <Link href="/play" className="font-medium text-blue-700 underline">অনলাইনে সুডোকু খেলুন (ইংরেজি)</Link>
    </main>
  )
}
