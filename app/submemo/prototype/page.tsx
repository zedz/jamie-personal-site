import type { Metadata } from "next";
import SubMemoPrototype from "./SubMemoPrototype";

export const metadata: Metadata = {
  title: "SubMemo — Interactive Product Prototype",
  description:
    "Try an interactive browser prototype of SubMemo's local-first flow: select daily fragments, process a demo day, compose a report, and trace every insight back to evidence.",
};

export default function SubMemoPrototypePage() {
  return <SubMemoPrototype />;
}
