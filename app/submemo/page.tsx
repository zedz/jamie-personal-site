import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "SubMemo — Product Walkthrough by Jamie Zhang",
  description:
    "A guided walkthrough of SubMemo: how a privacy-first, local-first system turns daily fragments into a traceable personal report.",
};

export default function SubMemoPage() {
  return (
    <main className="submemo-frame-shell">
      <nav className="frame-nav" aria-label="Switch perspective">
        <Link href="/">← TWO LENSES</Link>
        <Link href="/submemo/prototype">OPEN PROTOTYPE ↗</Link>
        <Link href="/jamie">MEET JAMIE ↗</Link>
      </nav>
      <iframe
        className="submemo-frame"
        src="/submemo-experience.html"
        title="SubMemo product walkthrough — built by Jamie Zhang"
      />
    </main>
  );
}
