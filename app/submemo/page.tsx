import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Jamie Zhang — Building SubMemo",
  description: "SubMemo is Jamie Zhang's privacy-first software experiment for turning daily fragments into a traceable personal report.",
};

export default function SubMemoPage() {
  return (
    <main className="submemo-frame-shell">
      <nav className="frame-nav" aria-label="Switch perspective">
        <Link href="/">← TWO LENSES</Link>
        <span>JAMIE × SUBMEMO</span>
        <Link href="/jamie">MEET JAMIE ↗</Link>
      </nav>
      <iframe
        className="submemo-frame"
        src="/submemo-experience.html"
        title="Jamie Zhang and SubMemo — built with Claude Code"
      />
    </main>
  );
}
