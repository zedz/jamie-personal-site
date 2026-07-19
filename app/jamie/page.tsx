import type { Metadata } from "next";
import Link from "next/link";
import JamieExperience from "./JamieExperience";

export const metadata: Metadata = {
  title: "Jamie Zhang — Independent Builder in Changsha",
  description: "Meet Jamie: an independent builder, operator, and host working across SubMemo, meaningful rooms, and human connection.",
};

export default function JamiePage() {
  return (
    <div className="lens-page">
      <div className="lens-switcher" aria-label="Switch perspective">
        <Link href="/">← TWO LENSES</Link>
        <span>JAMIE</span>
        <Link href="/submemo">SUBMEMO ↗</Link>
      </div>
      <JamieExperience />
    </div>
  );
}
