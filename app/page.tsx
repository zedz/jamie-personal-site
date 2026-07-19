"use client";

import Link from "next/link";
import { useState } from "react";

type Language = "zh" | "en";

export default function PortalPage() {
  const [language, setLanguage] = useState<Language>("zh");
  const zh = language === "zh";

  return (
    <main className="portal-page">
      <div className="portal-noise" />
      <div className="portal-orbit portal-orbit-one" />
      <div className="portal-orbit portal-orbit-two" />

      <header className="portal-header">
        <span>JAMIE ZHANG</span>
        <div className="portal-language" aria-label="Language">
          <button className={zh ? "active" : ""} onClick={() => setLanguage("zh")}>中</button>
          <i>/</i>
          <button className={!zh ? "active" : ""} onClick={() => setLanguage("en")}>EN</button>
        </div>
      </header>

      <section className="portal-intro">
        <p className="portal-kicker">ONE PERSON · TWO LENSES</p>
        <h1>{zh ? "同一个人，\n两种观察方式。" : "One person,\ntwo ways of seeing."}</h1>
        <p>{zh ? "我在产品、空间与真实生活之间工作。选择一个入口认识我。" : "I work between products, spaces, and real life. Choose a lens to meet me."}</p>
      </section>

      <section className="portal-choices" aria-label={zh ? "选择观察角度" : "Choose a lens"}>
        <Link href="/jamie" className="portal-card portal-card-jamie">
          <div className="portal-card-top"><span>01</span><i>↗</i></div>
          <div className="portal-card-symbol constellation-symbol"><b /><b /><b /><i /></div>
          <div className="portal-card-copy">
            <p>{zh ? "认识完整的 JAMIE" : "MEET JAMIE"}</p>
            <h2>{zh ? "一个非线性的创造者、经营者与空间发起人。" : "A non-linear builder, operator, and host of meaningful rooms."}</h2>
            <span>{zh ? "进入全景个人站" : "Enter the full personal portrait"}</span>
          </div>
          <small>CO-CREATED WITH CHATGPT</small>
        </Link>

        <Link href="/submemo" className="portal-card portal-card-submemo">
          <div className="portal-card-top"><span>02</span><i>↗</i></div>
          <div className="portal-card-symbol seal-symbol"><b>珺</b></div>
          <div className="portal-card-copy">
            <p>{zh ? "进入 SUBMEMO" : "EXPLORE SUBMEMO"}</p>
            <h2>{zh ? "一个人怎样把日常碎片，变成可以重新理解的生活。" : "How daily fragments become a life you can understand again."}</h2>
            <span>{zh ? "进入产品创造者特写" : "Enter the product-builder portrait"}</span>
          </div>
          <small>BUILT WITH CLAUDE CODE</small>
        </Link>
      </section>

      <footer className="portal-footer">
        <span>CHANGSHA · 2026</span>
        <span>{zh ? "正在创造 SUBMEMO，也在创造人与人相遇的空间。" : "BUILDING SUBMEMO AND ROOMS WHERE PEOPLE CAN MEET."}</span>
      </footer>
    </main>
  );
}
