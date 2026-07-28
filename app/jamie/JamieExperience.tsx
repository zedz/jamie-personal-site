"use client";

import { useEffect, useRef, useState } from "react";
import { useSiteLanguage } from "../useSiteLanguage";

type MemoryKey = "thought" | "sound" | "room" | "prototype";
type SubMemoStage = "capture" | "process" | "reflect";
type SpaceTopic = "ai" | "english" | "investing" | "life";

const memories: Record<
  MemoryKey,
  { label: string; title: string; detail: string; x: string; y: string }
> = {
  thought: {
    label: "NOTE · 08:42",
    title: "A thought worth keeping",
    detail: "The quiet sentence hiding inside a crowded day.",
    x: "16%",
    y: "17%",
  },
  sound: {
    label: "SOUND · 14:06",
    title: "Life between the words",
    detail: "A laugh, a keyboard, rain arriving at the window.",
    x: "52%",
    y: "31%",
  },
  room: {
    label: "ROOM · 19:30",
    title: "A meaningful room",
    detail: "Eight people, one honest question, no need to perform.",
    x: "83%",
    y: "23%",
  },
  prototype: {
    label: "BUILD · 23:18",
    title: "A prototype becomes real",
    detail: "Small enough to test. Personal enough to matter.",
    x: "70%",
    y: "70%",
  },
};

const copy = {
  zh: {
    nav: ["关于我", "SubMemo", "欢寓SPACE", "近况"],
    eyebrow: "中国长沙 · 独立创造者 · 期待连接",
    title: "我从真实生活出发，做产品、创造空间，也让人与人相遇。",
    subtitle:
      "我是 Jamie。我在创造 SubMemo，经营有意义的空间，也在探索：技术可以怎样帮助一个人记住、理解并重新看见自己的人生。",
    primary: "进入 SubMemo",
    secondary: "认识 Jamie",
    now: "此刻正在发生",
    nowOne: "推进 SubMemo 软件优先的 MVP",
    nowTwo: "寻找早期体验者与技术共创者",
    tags: "AI 原生产品 · 人的连接 · 个人记忆 · 一人公司",
    hint: "点击一颗记忆节点",
    openMenu: "打开导航",
    closeMenu: "关闭导航",
  },
  en: {
    nav: ["About", "SubMemo", "Space", "Field Notes"],
    eyebrow: "CHANGSHA · INDEPENDENT BUILDER · OPEN TO COLLABORATION",
    title: "I build from real life—products, spaces, and ways for people to meet.",
    subtitle:
      "I’m Jamie — building SubMemo, hosting meaningful rooms, and exploring how technology can help us remember, understand, and see a life anew.",
    primary: "Explore SubMemo",
    secondary: "Meet Jamie",
    now: "Now",
    nowOne: "Shipping SubMemo’s software-first MVP",
    nowTwo: "Looking for early users & technical co-builders",
    tags: "AI-native products · human connection · personal memory · one-person company",
    hint: "Select a memory node",
    openMenu: "Open navigation",
    closeMenu: "Close navigation",
  },
};

const submemoStages: Record<SubMemoStage, {
  number: string;
  zh: { title: string; desc: string; output: string[] };
  en: { title: string; desc: string; output: string[] };
}> = {
  capture: {
    number: "01",
    zh: { title: "采集真实的一天", desc: "录音、照片、截图与散落的生活片段，不要求你在当下整理人生。", output: ["08:42 · 一段语音想法", "14:06 · 一张聊天截图", "19:30 · 一次重要谈话"] },
    en: { title: "Capture a real day", desc: "Audio, photos, screenshots, and ordinary fragments — without asking you to organize life while living it.", output: ["08:42 · voice thought", "14:06 · saved screenshot", "19:30 · meaningful conversation"] },
  },
  process: {
    number: "02",
    zh: { title: "让碎片彼此认识", desc: "通过 ASR、视觉理解与语言模型，把零散素材连接成事件、人物、主题和变化。", output: ["转写声音", "理解图像", "连接上下文", "隐私优先"] },
    en: { title: "Let fragments recognize each other", desc: "ASR, visual understanding, and language models connect raw material into events, people, themes, and change.", output: ["transcribe", "understand", "connect", "privacy first"] },
  },
  reflect: {
    number: "03",
    zh: { title: "把一天重新交还给你", desc: "不是堆积更多数据，而是生成值得回看的记忆、表达素材与对自身状态的理解。", output: ["5 个今日亮点", "3 条值得分享", "1 篇内容草稿", "1 份状态复盘"] },
    en: { title: "Return the day to you", desc: "Not more data to manage, but memories worth revisiting, ideas worth expressing, and a clearer sense of self.", output: ["5 daily highlights", "3 shareable ideas", "1 content draft", "1 state review"] },
  },
};

const spaceTopics: Record<SpaceTopic, {
  label: string;
  zh: { title: string; question: string; scene: string };
  en: { title: string; question: string; scene: string };
}> = {
  ai: {
    label: "AI × OPC",
    zh: { title: "一个人创造，也不必一个人困住", question: "你正在独立完成什么？哪一部分最需要真正的同行者？", scene: "10 人 · 轻演示 · 深度讨论 · 自由连接" },
    en: { title: "Building alone should not mean being stuck alone", question: "What are you building independently — and where would a real peer make a difference?", scene: "10 people · demos · deep discussion · open connection" },
  },
  english: {
    label: "ENGLISH",
    zh: { title: "用另一种语言，进入另一种自己", question: "当表达不再追求完美，我们会更诚实，还是更自由？", scene: "8 人 · 选题对谈 · 双语友好 · 不像课堂" },
    en: { title: "Another language, another version of self", question: "When expression no longer needs to be perfect, do we become more honest — or more free?", scene: "8 people · selected topic · bilingual-friendly · not a class" },
  },
  investing: {
    label: "INVESTING",
    zh: { title: "谈判断，不交换口号", question: "最近一次真正改变你交易或投资判断的证据是什么？", scene: "8 人 · 真实复盘 · 屏幕共享 · 无喊单" },
    en: { title: "Share judgment, not slogans", question: "What evidence most recently changed the way you invest or trade?", scene: "8 people · honest review · screen sharing · no signals" },
  },
  life: {
    label: "LIFE DESIGN",
    zh: { title: "把难以回答的人生问题放到桌面上", question: "如果不用证明自己，你真正想过怎样的普通一天？", scene: "9 人 · 一张长桌 · 一道真问题 · 安静也被允许" },
    en: { title: "Put the hard life questions on the table", question: "If you had nothing to prove, what ordinary day would you actually choose?", scene: "9 people · one table · one real question · silence is welcome" },
  },
};

export default function Home() {
  const { language, setLanguage } = useSiteLanguage();
  const [activeMemory, setActiveMemory] = useState<MemoryKey>("thought");
  const [activeStage, setActiveStage] = useState<SubMemoStage>("capture");
  const [activeTopic, setActiveTopic] = useState<SpaceTopic>("ai");
  const [openNote, setOpenNote] = useState(0);
  const [contactIntent, setContactIntent] = useState(0);
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const constellationRef = useRef<HTMLDivElement>(null);
  const t = copy[language];

  useEffect(() => {
    const target = constellationRef.current;
    if (!target) return;

    const move = (event: PointerEvent) => {
      const bounds = target.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      target.style.setProperty("--mx", `${x * 12}px`);
      target.style.setProperty("--my", `${y * 12}px`);
    };
    const reset = () => {
      target.style.setProperty("--mx", "0px");
      target.style.setProperty("--my", "0px");
    };

    target.addEventListener("pointermove", move);
    target.addEventListener("pointerleave", reset);
    return () => {
      target.removeEventListener("pointermove", move);
      target.removeEventListener("pointerleave", reset);
    };
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
      }),
      { threshold: 0.12 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText("ooojamieooo");
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const lang = <T,>(zh: T, en: T) => language === "zh" ? zh : en;
  const selectedStage = submemoStages[activeStage][language];
  const selectedTopic = spaceTopics[activeTopic][language];

  return (
    <main>
      <section className="hero" id="top">
        <header className="site-header">
          <button className="wordmark" onClick={() => scrollTo("top")}>
            JAMIE ZHANG
          </button>

          <nav className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="Main navigation">
            {["about", "submemo", "space", "notes"].map((id, index) => (
              <button key={id} onClick={() => scrollTo(id)}>
                {t.nav[index]}
              </button>
            ))}
          </nav>

          <div className="header-actions">
            <div className="language-switch" aria-label="Language">
              <button className={language === "zh" ? "active" : ""} onClick={() => setLanguage("zh")}>
                中
              </button>
              <span>/</span>
              <button className={language === "en" ? "active" : ""} onClick={() => setLanguage("en")}>
                EN
              </button>
            </div>
            <button
              className="menu-button"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? t.closeMenu : t.openMenu}
              onClick={() => setMenuOpen((value) => !value)}
            >
              <span />
              <span />
            </button>
          </div>
        </header>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span />{t.eyebrow}</p>
            <h1 className={language === "zh" ? "zh-title" : ""}>
              {language === "zh" ? (
                <>我从真实生活出发，<br />做产品、创造空间，<br />也让人与人相遇。</>
              ) : t.title}
            </h1>
            <p className="hero-intro">{t.subtitle}</p>
            <div className="hero-actions">
              <button className="button primary" onClick={() => scrollTo("submemo")}>
                <span>{t.primary}</span><span aria-hidden="true">↗</span>
              </button>
              <button className="button secondary" onClick={() => scrollTo("about")}>
                <span>{t.secondary}</span><span aria-hidden="true">→</span>
              </button>
            </div>
          </div>

          <div className="constellation" ref={constellationRef} aria-label="Interactive memory constellation">
            <div className="ambient ambient-one" />
            <div className="ambient ambient-two" />
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit orbit-three" />
            <div className="memory-core"><span /><span /><span /></div>
            <div className="waveform" aria-hidden="true">
              {[8, 14, 25, 16, 32, 20, 37, 17, 28, 12, 22, 9, 15].map((height, index) => (
                <i key={index} style={{ height }} />
              ))}
            </div>
            {(Object.keys(memories) as MemoryKey[]).map((key) => {
              const item = memories[key];
              return (
                <button
                  key={key}
                  className={activeMemory === key ? "memory-node active" : "memory-node"}
                  style={{ left: item.x, top: item.y }}
                  aria-label={item.title}
                  onClick={() => setActiveMemory(key)}
                >
                  <span />
                </button>
              );
            })}
            <article className="memory-card" key={activeMemory}>
              <p>{memories[activeMemory].label}</p>
              <h2>{memories[activeMemory].title}</h2>
              <span>{memories[activeMemory].detail}</span>
            </article>
            <p className="constellation-hint">↳ {t.hint}</p>
          </div>

          <aside className="now-panel">
            <div className="now-title"><span>{t.now}</span><i>✦</i></div>
            <div className="now-row"><b>01</b><p>{t.nowOne}</p></div>
            <div className="now-row"><b>02</b><p>{t.nowTwo}</p></div>
            <div className="now-tags"><span>03</span><p>{t.tags}</p></div>
          </aside>
        </div>

        <div className="scroll-cue"><span />SCROLL TO EXPLORE</div>
      </section>

      <section className="section about-section" id="about">
        <div className="section-heading reveal">
          <p><span>01</span> {lang("关于 Jamie", "ABOUT JAMIE")}</p>
          <h2>{lang("一段不肯被单一标签解释的人生。", "A life that refuses one label.")}</h2>
        </div>

        <div className="about-grid">
          <div className="about-story reveal">
            <p className="large-copy">
              {lang(
                "我不是沿着一条笔直的职业路径长出来的。我在温哥华学习和生活过，回到长沙做过线下空间、运营、Web3，也在借助 AI 把模糊的想法做成可以被看见、测试和加入的东西。",
                "I did not grow through a neat, linear career. I studied and lived in Vancouver, returned to Changsha, built a physical space, worked across operations and Web3, and now use AI to turn ambiguous ideas into things people can see, test, and join.",
              )}
            </p>
            <p>
              {lang(
                "我的优势不是一个特别整齐的头衔，而是能同时看见人、商业、工具与真实生活之间的关系。好奇心让我走得很散，执行力开始让这些散点连成一张图。",
                "My edge is not a tidy title. It is seeing the relationships between people, business, tools, and real life. Curiosity took me in many directions; building is finally turning those dots into a map.",
              )}
            </p>
          </div>

          <div className="identity-grid reveal">
            {[
              ["01", lang("经营者", "OPERATOR"), lang("经营一间 24 小时无人空间，懂得让系统在我不在场时继续运转。", "I run a 24/7 self-service space and care about systems that keep working without constant presence.")],
              ["02", lang("创造者", "BUILDER"), lang("用 AI 与代码快速原型化，把“也许可以”推进到“现在能试”。", "I prototype with AI and code, moving ideas from “maybe” to “testable now.”")],
              ["03", lang("空间发起人", "HOST"), lang("喜欢把陌生人带进有真实问题、可以深度连接的房间。", "I like bringing strangers into rooms built around real questions and meaningful connection.")],
              ["04", lang("生活观察者", "OBSERVER"), lang("持续记录、复盘与写作，把个人经验转化成可以共享的理解。", "I record, reflect, and write — translating lived experience into shared understanding.")],
            ].map(([number, title, description]) => (
              <article className="identity-card" key={number as string}>
                <span>{number}</span><h3>{title}</h3><p>{description}</p><i>↗</i>
              </article>
            ))}
          </div>
        </div>

        <div className="timeline reveal" aria-label="Personal timeline">
          {[
            ["VANCOUVER", lang("在语言、文化与不同生活方式之间长出自己的尺度。", "Found my own scale between languages, cultures, and ways of living.")],
            ["CHANGSHA", lang("把一间空间经营成无需时刻在场也能工作的系统。", "Turned a physical space into a system that works without constant presence.")],
            ["AI × WEB3", lang("从内容与运营，走向可以亲手验证的产品原型。", "Moved from content and operations toward product prototypes I can test myself.")],
            ["NOW", lang("SubMemo、欢寓SPACE，以及一种可持续的一人公司生活。", "SubMemo, Huanyu SPACE, and a sustainable one-person-company life.")],
          ].map(([title, detail], index) => (
            <div className="timeline-point" key={title as string}>
              <b>0{index + 1}</b><span /><h3>{title}</h3><p>{detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section submemo-section" id="submemo">
        <div className="section-heading section-heading-light reveal">
          <p><span>02</span> SUBMEMO · {lang("核心项目", "CORE PROJECT")}</p>
          <h2>{lang("一个可以听见，也可以看见的第二大脑。", "A second brain that can hear and see.")}</h2>
          <div className="heading-side">
            {lang(
              "SubMemo 从一个很私人的问题开始：如果人生每天都在发生，我们为什么只能记得其中那么少？",
              "SubMemo began with a personal question: if life happens every day, why do we get to keep so little of it?",
            )}
          </div>
        </div>

        <div className="submemo-demo reveal">
          <div className="stage-tabs" role="tablist" aria-label="SubMemo process">
            {(Object.keys(submemoStages) as SubMemoStage[]).map((key) => (
              <button
                key={key}
                role="tab"
                aria-selected={activeStage === key}
                className={activeStage === key ? "active" : ""}
                onClick={() => setActiveStage(key)}
              >
                <span>{submemoStages[key].number}</span>
                <b>{submemoStages[key][language].title}</b>
                <i>↗</i>
              </button>
            ))}
          </div>

          <div className="stage-visual" key={activeStage}>
            <div className="stage-visual-top">
              <span>SUBMEMO / {submemoStages[activeStage].number}</span>
              <i>{lang("本地时间 23:18", "LOCAL TIME 23:18")}</i>
            </div>
            <div className="stage-signal" aria-hidden="true">
              {[22, 46, 31, 62, 38, 73, 48, 88, 43, 68, 33, 57, 24, 46, 20].map((height, index) => <span key={index} style={{height}} />)}
            </div>
            <div className="stage-content">
              <p>{selectedStage.desc}</p>
              <div className="stage-output">
                {selectedStage.output.map((item, index) => <span key={item}><b>0{index + 1}</b>{item}</span>)}
              </div>
            </div>
            <div className="stage-orb"><span /><span /><span /></div>
          </div>
        </div>

        <div className="principle-row reveal">
          {[
            ["SOFTWARE FIRST", lang("先证明价值闭环，再决定硬件形态。", "Prove the value loop before deciding the hardware form.")],
            ["PRIVATE BY DESIGN", lang("从第一天起，把个人数据的控制权当作产品本身。", "Treat control of personal data as part of the product from day one.")],
            ["LIFE, NOT LOGS", lang("目标不是留下更多记录，而是理解更多生活。", "The goal is not more logs. It is more understanding of a life.")],
          ].map(([title, desc]) => <article key={title as string}><p>{title}</p><h3>{desc}</h3></article>)}
        </div>
      </section>

      <section className="section space-section" id="space">
        <div className="section-heading reveal">
          <p><span>03</span> {lang("欢寓SPACE · 真实世界", "HUANYU SPACE · PHYSICAL WORLD")}</p>
          <h2>{lang("给那些真的在做事的人，一间可以认真相遇的房间。", "A room where people who are doing the work can actually meet.")}</h2>
        </div>

        <div className="space-intro reveal">
          <p>{lang("它从一间 24 小时无人自助空间开始。现在，我想让它在不失去低负担运营的前提下，偶尔成为 8–12 人的小型深度沙龙。", "It began as a 24/7 self-service space. Now I’m evolving it — without losing its low-presence model — into an occasional 8–12 person salon for deeper exchange.")}</p>
          <span>{lang("选择一个房间主题 ↓", "CHOOSE A ROOM THEME ↓")}</span>
        </div>

        <div className="room-builder reveal">
          <div className="topic-list">
            {(Object.keys(spaceTopics) as SpaceTopic[]).map((key, index) => (
              <button key={key} className={activeTopic === key ? "active" : ""} onClick={() => setActiveTopic(key)}>
                <span>0{index + 1}</span><b>{spaceTopics[key].label}</b><i>＋</i>
              </button>
            ))}
          </div>
          <article className="room-scene" key={activeTopic}>
            <div className="room-lights"><i /><i /><i /></div>
            <p>{spaceTopics[activeTopic].label} / CHANGSHA</p>
            <h3>{selectedTopic.title}</h3>
            <blockquote>“{selectedTopic.question}”</blockquote>
            <span>{selectedTopic.scene}</span>
            <div className="table-shape"><i /><i /><i /><i /><i /><i /><i /><i /></div>
          </article>
        </div>
      </section>

      <section className="section notes-section" id="notes">
        <div className="section-heading section-heading-light reveal">
          <p><span>04</span> FIELD NOTES · {lang("我现在关心的问题", "QUESTIONS I’M LIVING WITH")}</p>
          <h2>{lang("我更愿意公开尚未完成的思考。", "I would rather share thinking that is still alive.")}</h2>
        </div>

        <div className="notes-list reveal">
          {[
            [lang("主权记忆", "SOVEREIGN MEMORY"), lang("当 AI 比我们更了解自己的生活时，数据权、解释权与遗忘权应该属于谁？", "When AI knows our lives better than we do, who owns the data, the interpretation, and the right to forget?")],
            [lang("一人公司的边界", "THE ONE-PERSON COMPANY"), lang("一个人的事业怎样足够有野心，又不重新制造一份必须时刻在场的工作？", "How can a one-person business be ambitious without becoming another job that demands constant presence?")],
            [lang("空间作为社会基础设施", "SPACE AS SOCIAL INFRASTRUCTURE"), lang("在算法替我们筛选关系的时代，一间真实的房间还能创造什么？", "When algorithms pre-select our relationships, what can a real room still make possible?")],
          ].map(([title, detail], index) => (
            <article className={openNote === index ? "note-row open" : "note-row"} key={title as string}>
              <button onClick={() => setOpenNote(index)} aria-expanded={openNote === index}>
                <span>0{index + 1}</span><h3>{title}</h3><i>{openNote === index ? "−" : "+"}</i>
              </button>
              <div><p>{detail}</p><span>{lang("持续探索中 · 欢迎和我讨论", "ONGOING · OPEN FOR CONVERSATION")}</span></div>
            </article>
          ))}
        </div>

        <div className="working-style reveal">
          <div>
            <p>{lang("我适合怎样的连接", "HOW I LIKE TO CONNECT")}</p>
            <h3>{lang("带着具体的问题来，也允许答案暂时不存在。", "Bring a concrete question. Let the answer remain unfinished.")}</h3>
          </div>
          <ul>
            <li><span>01</span>{lang("真诚，但不假装专业无所不知", "Honest, without performing certainty")}</li>
            <li><span>02</span>{lang("快速做出可讨论的东西", "Make something discussable quickly")}</li>
            <li><span>03</span>{lang("长期关系大于一次交换", "Prefer long-term relationships over one-off exchange")}</li>
          </ul>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-orbit" aria-hidden="true"><span /><span /><span /><i>✦</i></div>
        <div className="contact-inner reveal">
          <p className="contact-kicker">05 · {lang("打开一段有用的对话", "OPEN A USEFUL CONVERSATION")}</p>
          <h2>{lang("如果这里有一个点让你停下来，我们大概已经有话可聊。", "If something here made you pause, we probably have something to talk about.")}</h2>
          <div className="intent-list" role="list" aria-label="Conversation intent">
            {[
              lang("我想体验 SubMemo", "I want to test SubMemo"),
              lang("我可能是技术共创者", "I may be a technical co-builder"),
              lang("我想参加或共创一场沙龙", "I want to join or co-host a salon"),
              lang("只是被你的想法吸引", "I’m simply curious about your ideas"),
            ].map((item, index) => (
              <button key={item} className={contactIntent === index ? "active" : ""} onClick={() => setContactIntent(index)}>{item}<span>↗</span></button>
            ))}
          </div>
          <div className="contact-card">
            <div><span>WECHAT</span><strong>ooojamieooo</strong><p>{lang(`添加时请备注：${["SubMemo 体验", "技术共创", "欢寓沙龙", "你好 Jamie"][contactIntent]}`, `Please mention: ${["SubMemo test", "technical collaboration", "Huanyu salon", "Hello Jamie"][contactIntent]}`)}</p></div>
            <button onClick={handleCopy}>{copied ? lang("已复制 ✓", "COPIED ✓") : lang("复制微信号", "COPY WECHAT")}</button>
          </div>
        </div>
        <footer><span>JAMIE ZHANG · CHANGSHA</span><span>BUILDING A LIFE THAT CAN REMEMBER ITSELF.</span><button onClick={() => scrollTo("top")}>BACK TO TOP ↑</button></footer>
      </section>

      <div className={copied ? "toast show" : "toast"} role="status">{lang("微信号已复制", "WeChat ID copied")}</div>
    </main>
  );
}
