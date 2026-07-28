"use client";

import Link from "next/link";
import {
  type ChangeEvent,
  type DragEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import { useSiteLanguage } from "../../useSiteLanguage";
import styles from "./prototype.module.css";

type DualText = { en: string; zh: string };
type DemoSourceId = "audio" | "screenshot" | "photo" | "note";
type ModuleId = "overview" | "actions" | "ideas" | "body" | "moments";
type ViewId = "input" | "process" | "report";
type RunState = "ready" | "processing" | "complete";

type DemoSource = {
  id: DemoSourceId;
  kind: DualText;
  title: DualText;
  detail: DualText;
  time: string;
  size: string;
  icon: string;
};

type ReportInsight = {
  id: string;
  module: ModuleId;
  label: DualText;
  title: DualText;
  body: DualText;
  sourceId: DemoSourceId;
};

const demoSources: DemoSource[] = [
  {
    id: "audio",
    kind: { en: "AUDIO", zh: "录音" },
    title: { en: "Morning voice memo", zh: "晨间语音备忘" },
    detail: {
      en: "A product thought recorded while walking.",
      zh: "散步时随口记下的一条产品想法。",
    },
    time: "08:42",
    size: "04:18",
    icon: "◒",
  },
  {
    id: "screenshot",
    kind: { en: "SCREENSHOT", zh: "截图" },
    title: { en: "Chat with Lin", zh: "与林的聊天" },
    detail: {
      en: "A promise to send the prototype before Friday.",
      zh: "答应周五前发送产品原型。",
    },
    time: "14:06",
    size: "1.2 MB",
    icon: "▣",
  },
  {
    id: "photo",
    kind: { en: "PHOTO", zh: "照片" },
    title: { en: "English corner", zh: "英语角" },
    detail: {
      en: "A small room, nine people, one honest question.",
      zh: "一间小房间、九个人和一个真问题。",
    },
    time: "19:30",
    size: "3.8 MB",
    icon: "◇",
  },
  {
    id: "note",
    kind: { en: "NOTE", zh: "笔记" },
    title: { en: "End-of-day note", zh: "睡前笔记" },
    detail: {
      en: "A quick reflection on energy, focus, and next steps.",
      zh: "关于精力、专注与下一步的简短复盘。",
    },
    time: "23:18",
    size: "0.8 KB",
    icon: "⌁",
  },
];

const processSteps: { title: DualText; detail: DualText; route: string }[] = [
  {
    title: { en: "Index source files", zh: "索引素材文件" },
    detail: {
      en: "Read metadata and create a private manifest.",
      zh: "读取元数据并创建私有素材清单。",
    },
    route: "LOCAL",
  },
  {
    title: { en: "Transcribe and claim voice", zh: "转写并认领本人声音" },
    detail: {
      en: "Turn speech into timestamped text and identify your voice.",
      zh: "把语音变成带时间戳的文本，并识别本人发言。",
    },
    route: "LOCAL",
  },
  {
    title: { en: "Understand scenes and sounds", zh: "理解画面与声音事件" },
    detail: {
      en: "Detect context, objects, and non-speech events.",
      zh: "识别场景、物体与非人声事件。",
    },
    route: "LOCAL / ROUTED",
  },
  {
    title: { en: "Build a traceable timeline", zh: "构建可追溯时间线" },
    detail: {
      en: "Connect fragments without losing their original moments.",
      zh: "连接碎片，同时保留它们的原始时刻。",
    },
    route: "LOCAL",
  },
  {
    title: { en: "Compose selected modules", zh: "生成已选择的日报模块" },
    detail: {
      en: "Send only the minimum derived context needed for synthesis.",
      zh: "只发送生成报告所需的最少派生信息。",
    },
    route: "MINIMAL CONTEXT",
  },
];

const modules: { id: ModuleId; label: DualText; number: string }[] = [
  { id: "overview", label: { en: "Day overview", zh: "今日概览" }, number: "01" },
  { id: "actions", label: { en: "Actions", zh: "行动清单" }, number: "02" },
  { id: "ideas", label: { en: "Ideas", zh: "灵感与观点" }, number: "03" },
  { id: "body", label: { en: "Body signals", zh: "身体信号" }, number: "04" },
  { id: "moments", label: { en: "Moments", zh: "金句与感恩" }, number: "05" },
];

const reportInsights: ReportInsight[] = [
  {
    id: "arc",
    module: "overview",
    label: { en: "THE DAY IN ONE LINE", zh: "一句话概览" },
    title: {
      en: "A day that moved from solitary building to a room full of people.",
      zh: "这是从独自创造走向一屋子真实连接的一天。",
    },
    body: {
      en: "The morning opened with product thinking, the afternoon created a concrete commitment, and the evening returned that work to real human conversation.",
      zh: "早晨从产品思考开始，下午形成了具体承诺，晚上又把这份创造带回真实的人际交流。",
    },
    sourceId: "note",
  },
  {
    id: "followup",
    module: "actions",
    label: { en: "OPEN LOOP", zh: "待完成事项" },
    title: {
      en: "Send Lin the interactive prototype before Friday.",
      zh: "周五前把互动原型发给林。",
    },
    body: {
      en: "This was stated as a clear commitment in the afternoon chat. Add it to tomorrow's first focus block.",
      zh: "下午的聊天中已经形成明确承诺，建议放入明天的第一个专注时段。",
    },
    sourceId: "screenshot",
  },
  {
    id: "idea",
    module: "ideas",
    label: { en: "IDEA WORTH KEEPING", zh: "值得留下的想法" },
    title: {
      en: "The product should ask for less attention than the life it helps you understand.",
      zh: "产品向你索取的注意力，应该少于它帮你理解的生活。",
    },
    body: {
      en: "The voice memo reframes the product principle: passive inputs, deliberate review, and no pressure to document the present perfectly.",
      zh: "晨间录音重新定义了产品原则：被动输入、主动回看，不要求用户完美记录当下。",
    },
    sourceId: "audio",
  },
  {
    id: "body",
    module: "body",
    label: { en: "BODY SIGNAL", zh: "身体信号" },
    title: {
      en: "Energy dipped after two long seated blocks.",
      zh: "两段久坐之后，精力出现明显下降。",
    },
    body: {
      en: "Treat this as an observation, not a diagnosis. Tomorrow, place a short walk between the build and communication blocks.",
      zh: "这只是生活观察，不是医疗诊断。明天可以在开发与沟通时段之间安排一次短走。",
    },
    sourceId: "note",
  },
  {
    id: "room",
    module: "moments",
    label: { en: "MOMENT TO KEEP", zh: "值得收藏的时刻" },
    title: {
      en: "“Silence felt like participation, not absence.”",
      zh: "“沉默也像一种参与，而不是缺席。”",
    },
    body: {
      en: "The English-corner photo and end-of-day note both point to the same thing: the room felt safe enough that nobody had to perform.",
      zh: "英语角照片与睡前笔记指向同一件事：这个房间足够安全，因此没有人必须表演。",
    },
    sourceId: "photo",
  },
];

const evidenceCopy: Record<
  DemoSourceId,
  { excerpt: DualText; handling: DualText }
> = {
  audio: {
    excerpt: {
      en: "“If SubMemo needs constant input, it becomes another task. The right interaction is probably almost invisible.”",
      zh: "“如果 SubMemo 需要不断输入，它就会变成另一项任务。正确的交互也许应该几乎看不见。”",
    },
    handling: {
      en: "Audio stayed local. Only timestamped transcript excerpts entered report synthesis.",
      zh: "录音保留在本地，只有带时间戳的转写片段进入报告生成。",
    },
  },
  screenshot: {
    excerpt: {
      en: "Lin: Can I see the interactive version? / Jamie: Yes — I’ll send it before Friday.",
      zh: "林：可以看看互动版本吗？/ Jamie：可以，我会在周五前发给你。",
    },
    handling: {
      en: "The original screenshot stayed local. A de-identified text extraction was used.",
      zh: "原始截图留在本地，仅使用经过脱敏的文字提取结果。",
    },
  },
  photo: {
    excerpt: {
      en: "Scene: nine people around one table. Whiteboard prompt: “What are you building alone?”",
      zh: "场景：九个人围坐一桌。白板问题：“你正在独自完成什么？”",
    },
    handling: {
      en: "The report received a compact scene description, not the original image.",
      zh: "报告只接收精简的场景描述，不接收原始照片。",
    },
  },
  note: {
    excerpt: {
      en: "“Good energy in the room. Low energy after sitting all afternoon. Tomorrow: ship first, message later.”",
      zh: "“房间里的能量很好。下午坐太久之后精力很低。明天：先交付，再处理消息。”",
    },
    handling: {
      en: "Plain text was indexed locally and quoted with its original time.",
      zh: "纯文本在本地建立索引，并保留原始时间引用。",
    },
  },
};

const viewLabels: Record<ViewId, DualText> = {
  input: { en: "Input", zh: "素材" },
  process: { en: "Process", zh: "处理" },
  report: { en: "Report", zh: "日报" },
};

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export default function SubMemoPrototype() {
  const { language, setLanguage } = useSiteLanguage();
  const [activeView, setActiveView] = useState<ViewId>("input");
  const [selectedSources, setSelectedSources] = useState<DemoSourceId[]>(
    demoSources.map((source) => source.id),
  );
  const [customFiles, setCustomFiles] = useState<
    { id: string; name: string; size: string }[]
  >([]);
  const [selectedModules, setSelectedModules] = useState<ModuleId[]>(
    modules.map((module) => module.id),
  );
  const [runState, setRunState] = useState<RunState>("ready");
  const [activeStep, setActiveStep] = useState(-1);
  const [progress, setProgress] = useState(0);
  const [activeInsightId, setActiveInsightId] = useState("arc");
  const [memoryDecision, setMemoryDecision] = useState<
    "pending" | "kept" | "dismissed"
  >("pending");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<number | null>(null);
  const runTokenRef = useRef(0);

  const text = (value: DualText) => value[language];
  const selectedCount = selectedSources.length + customFiles.length;
  const visibleInsights = reportInsights.filter((insight) =>
    selectedModules.includes(insight.module),
  );
  const activeInsight =
    visibleInsights.find((insight) => insight.id === activeInsightId) ??
    visibleInsights[0] ??
    null;

  useEffect(
    () => () => {
      runTokenRef.current += 1;
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const toggleSource = (id: DemoSourceId) => {
    setSelectedSources((current) =>
      current.includes(id)
        ? current.filter((sourceId) => sourceId !== id)
        : [...current, id],
    );
    if (runState === "complete") setRunState("ready");
  };

  const toggleModule = (id: ModuleId) => {
    setSelectedModules((current) =>
      current.includes(id)
        ? current.filter((moduleId) => moduleId !== id)
        : [...current, id],
    );
  };

  const addFiles = (files: FileList | File[]) => {
    const additions = Array.from(files)
      .slice(0, 8)
      .map((file, index) => ({
        id: `${file.name}-${file.lastModified}-${index}`,
        name: file.name,
        size: formatBytes(file.size),
      }));
    setCustomFiles((current) => [...current, ...additions].slice(0, 8));
    if (additions.length > 0 && runState === "complete") setRunState("ready");
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) addFiles(event.target.files);
    event.target.value = "";
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (event.dataTransfer.files.length > 0) addFiles(event.dataTransfer.files);
  };

  const resetPrototype = () => {
    runTokenRef.current += 1;
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setSelectedSources(demoSources.map((source) => source.id));
    setCustomFiles([]);
    setSelectedModules(modules.map((module) => module.id));
    setRunState("ready");
    setActiveStep(-1);
    setProgress(0);
    setActiveView("input");
    setActiveInsightId("arc");
    setMemoryDecision("pending");
  };

  const runPrototype = () => {
    if (selectedCount === 0 || runState === "processing") return;

    runTokenRef.current += 1;
    const token = runTokenRef.current;
    setRunState("processing");
    setActiveView("process");
    setActiveStep(0);
    setProgress(8);

    const advance = (step: number) => {
      if (runTokenRef.current !== token) return;
      setActiveStep(step);
      setProgress(Math.round(((step + 0.7) / processSteps.length) * 100));

      timerRef.current = window.setTimeout(() => {
        if (runTokenRef.current !== token) return;
        if (step < processSteps.length - 1) {
          advance(step + 1);
          return;
        }
        setProgress(100);
        setRunState("complete");
        timerRef.current = window.setTimeout(() => {
          if (runTokenRef.current === token) setActiveView("report");
        }, 500);
      }, 620);
    };

    timerRef.current = window.setTimeout(() => advance(0), 180);
  };

  return (
    <main className={styles.prototype}>
      <header className={styles.topbar}>
        <Link className={styles.brand} href="/submemo">
          <span aria-hidden="true">记</span>
          <strong>SubMemo</strong>
        </Link>
        <div className={styles.topbarCenter}>
          <i />
          <span>{text({ en: "INTERACTIVE PRODUCT PROTOTYPE", zh: "互动产品原型" })}</span>
        </div>
        <div className={styles.topbarActions}>
          <Link href="/submemo">
            {text({ en: "Walkthrough", zh: "产品导览" })} ↗
          </Link>
          <div className={styles.languageSwitch} aria-label="Language">
            <button
              className={language === "zh" ? styles.active : ""}
              onClick={() => setLanguage("zh")}
            >
              中
            </button>
            <span>/</span>
            <button
              className={language === "en" ? styles.active : ""}
              onClick={() => setLanguage("en")}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>
            <span>LIVE DEMO</span>
            {text({ en: "A DAY, MADE LEGIBLE", zh: "让一天重新变得可读" })}
          </p>
          <h1>
            {text({
              en: "See how fragments become a day you can understand.",
              zh: "看看生活碎片，怎样变成可以理解的一天。",
            })}
          </h1>
          <p>
            {text({
              en: "Use demonstration data—or add local file names—to walk through SubMemo’s privacy-first loop. This browser prototype never uploads or reads your file contents.",
              zh: "使用演示数据，或加入本地文件名，体验 SubMemo 隐私优先的完整闭环。这个浏览器原型不会上传或读取你的文件内容。",
            })}
          </p>
        </div>
        <div className={styles.heroStatus}>
          <div>
            <span>{text({ en: "PROTOTYPE MODE", zh: "原型模式" })}</span>
            <strong>{text({ en: "DEMO DATA", zh: "演示数据" })}</strong>
          </div>
          <div>
            <span>{text({ en: "NETWORK", zh: "网络" })}</span>
            <strong>{text({ en: "NOT REQUIRED", zh: "无需联网" })}</strong>
          </div>
          <div>
            <span>{text({ en: "FILES", zh: "文件" })}</span>
            <strong>{text({ en: "STAY IN BROWSER", zh: "仅留在浏览器" })}</strong>
          </div>
        </div>
      </section>

      <section className={styles.workspace} aria-label="SubMemo prototype workspace">
        <div className={styles.workspaceBar}>
          <div className={styles.viewTabs} role="tablist" aria-label="Prototype stages">
            {(Object.keys(viewLabels) as ViewId[]).map((view, index) => (
              <button
                key={view}
                role="tab"
                aria-selected={activeView === view}
                disabled={view === "report" && runState !== "complete"}
                className={activeView === view ? styles.selectedTab : ""}
                onClick={() => setActiveView(view)}
              >
                <span>0{index + 1}</span>
                {text(viewLabels[view])}
                {view === "report" && runState === "complete" ? <i>✓</i> : null}
              </button>
            ))}
          </div>
          <div className={styles.workspaceMeta}>
            <span>
              {selectedCount} {text({ en: "sources", zh: "项素材" })}
            </span>
            <span>2026.07.18</span>
            <button onClick={resetPrototype}>
              {text({ en: "Reset", zh: "重置" })}
            </button>
          </div>
        </div>

        {activeView === "input" ? (
          <div className={styles.inputView}>
            <div className={styles.sectionIntro}>
              <p>01 · {text({ en: "INPUT", zh: "素材" })}</p>
              <div>
                <h2>{text({ en: "Start with a real day.", zh: "从真实的一天开始。" })}</h2>
                <span>
                  {text({
                    en: "Select the fragments SubMemo should include. Nothing is organized yet—and that is the point.",
                    zh: "选择要纳入处理的生活碎片。它们现在还没有被整理——这正是产品的起点。",
                  })}
                </span>
              </div>
            </div>

            <div className={styles.sourceGrid}>
              {demoSources.map((source) => {
                const selected = selectedSources.includes(source.id);
                return (
                  <button
                    key={source.id}
                    className={`${styles.sourceCard} ${selected ? styles.sourceSelected : ""}`}
                    aria-pressed={selected}
                    onClick={() => toggleSource(source.id)}
                  >
                    <div className={styles.sourceTop}>
                      <span className={styles.sourceIcon}>{source.icon}</span>
                      <span>{text(source.kind)}</span>
                      <i>{selected ? "✓" : "+"}</i>
                    </div>
                    <strong>{text(source.title)}</strong>
                    <p>{text(source.detail)}</p>
                    <div className={styles.sourceFooter}>
                      <span>{source.time}</span>
                      <span>{source.size}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div
              className={styles.dropzone}
              onDragOver={(event) => event.preventDefault()}
              onDrop={handleDrop}
            >
              <div>
                <span aria-hidden="true">＋</span>
                <div>
                  <strong>
                    {text({ en: "Add your own file names", zh: "加入你的本地文件名" })}
                  </strong>
                  <p>
                    {text({
                      en: "Files are not uploaded or read. The prototype only displays name, type, and size.",
                      zh: "文件不会被上传或读取，原型只显示名称、类型与大小。",
                    })}
                  </p>
                </div>
              </div>
              <button onClick={() => fileInputRef.current?.click()}>
                {text({ en: "Choose files", zh: "选择文件" })}
              </button>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                onChange={handleFileChange}
                aria-label={text({ en: "Choose local files", zh: "选择本地文件" })}
              />
            </div>

            {customFiles.length > 0 ? (
              <div className={styles.customFiles}>
                {customFiles.map((file) => (
                  <div key={file.id}>
                    <span>LOCAL</span>
                    <strong>{file.name}</strong>
                    <small>{file.size}</small>
                    <button
                      aria-label={`${text({ en: "Remove", zh: "移除" })} ${file.name}`}
                      onClick={() =>
                        setCustomFiles((current) =>
                          current.filter((item) => item.id !== file.id),
                        )
                      }
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            ) : null}

            <div className={styles.inputActions}>
              <div>
                <span className={styles.privacyDot} />
                <p>
                  <strong>{text({ en: "Local-first by design", zh: "本地优先，不是口号" })}</strong>
                  {text({
                    en: " Raw files remain yours. Processing routes are visible before the run.",
                    zh: " 原始文件始终属于你，处理路径在运行前清晰可见。",
                  })}
                </p>
              </div>
              <button
                className={styles.primaryAction}
                disabled={selectedCount === 0}
                onClick={runPrototype}
              >
                {text({ en: "Process this demo day", zh: "处理这个演示日" })}
                <span>→</span>
              </button>
            </div>
          </div>
        ) : null}

        {activeView === "process" ? (
          <div className={styles.processView}>
            <div className={styles.sectionIntro}>
              <p>02 · {text({ en: "PROCESS", zh: "处理" })}</p>
              <div>
                <h2>
                  {runState === "complete"
                    ? text({ en: "The day is ready.", zh: "这一天已经整理完成。" })
                    : text({ en: "Watch the privacy boundary.", zh: "看清每一步的隐私边界。" })}
                </h2>
                <span>
                  {text({
                    en: "Every stage declares where it runs and what moves forward.",
                    zh: "每个阶段都会说明在哪里运行，以及哪些信息会进入下一步。",
                  })}
                </span>
              </div>
            </div>

            <div className={styles.processGrid}>
              <div className={styles.pipelinePanel}>
                <div className={styles.progressHeader}>
                  <span>{text({ en: "PIPELINE STATUS", zh: "流水线状态" })}</span>
                  <strong>{progress}%</strong>
                </div>
                <div className={styles.progressTrack}>
                  <i style={{ width: `${progress}%` }} />
                </div>
                <ol className={styles.pipeline}>
                  {processSteps.map((step, index) => {
                    const done =
                      runState === "complete" || (activeStep >= 0 && index < activeStep);
                    const active = runState === "processing" && index === activeStep;
                    return (
                      <li
                        key={step.title.en}
                        className={`${done ? styles.doneStep : ""} ${active ? styles.activeStep : ""}`}
                      >
                        <span>{done ? "✓" : `0${index + 1}`}</span>
                        <div>
                          <strong>{text(step.title)}</strong>
                          <p>{text(step.detail)}</p>
                        </div>
                        <small>{step.route}</small>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <div className={styles.signalPanel}>
                <div className={styles.signalHeader}>
                  <span>{text({ en: "DAY SIGNAL", zh: "一天的信号" })}</span>
                  <i>{runState === "processing" ? "LIVE" : runState.toUpperCase()}</i>
                </div>
                <div className={styles.signalGraph} aria-hidden="true">
                  {[18, 29, 22, 48, 31, 67, 45, 74, 38, 54, 26, 63, 34, 82, 42, 58, 23, 46, 30, 68, 36, 52, 25, 41].map(
                    (height, index) => (
                      <span
                        key={`${height}-${index}`}
                        className={index <= activeStep * 5 ? styles.signalActive : ""}
                        style={{ height: `${height}%` }}
                      />
                    ),
                  )}
                </div>
                <div className={styles.console}>
                  <div>
                    <span />
                    <span />
                    <span />
                    <b>submemo / 2026-07-18</b>
                  </div>
                  <pre aria-live="polite">
                    {processSteps
                      .slice(0, Math.max(activeStep + 1, runState === "complete" ? 5 : 0))
                      .map(
                        (step, index) =>
                          `[${String(index + 1).padStart(2, "0")}] ${text(step.title)}  ·  ${step.route}`,
                      )
                      .join("\n") ||
                      text({
                        en: "Ready. Start the run when your sources look right.",
                        zh: "已就绪。确认素材后即可开始处理。",
                      })}
                  </pre>
                </div>
                <div className={styles.routeLegend}>
                  <div><i className={styles.local} /><span>LOCAL</span><p>{text({ en: "Raw material stays here", zh: "原始素材留在本地" })}</p></div>
                  <div><i className={styles.derived} /><span>DERIVED</span><p>{text({ en: "Minimal context only", zh: "仅最少派生信息" })}</p></div>
                  <div><i className={styles.memory} /><span>MEMORY</span><p>{text({ en: "Never auto-written", zh: "永不自动写入" })}</p></div>
                </div>
              </div>
            </div>

            <div className={styles.processActions}>
              {runState === "ready" ? (
                <button className={styles.primaryAction} onClick={runPrototype}>
                  {text({ en: "Run the pipeline", zh: "运行流水线" })} <span>→</span>
                </button>
              ) : null}
              {runState === "processing" ? (
                <p><span className={styles.processingDot} />{text({ en: "Processing the demonstration day…", zh: "正在处理演示日……" })}</p>
              ) : null}
              {runState === "complete" ? (
                <>
                  <p><span className={styles.completeDot}>✓</span>{text({ en: "5 modules composed · 4 sources indexed · 5 evidence links", zh: "已生成 5 个模块 · 索引 4 项素材 · 建立 5 条证据链接" })}</p>
                  <button className={styles.primaryAction} onClick={() => setActiveView("report")}>
                    {text({ en: "Open my report", zh: "打开我的日报" })} <span>→</span>
                  </button>
                </>
              ) : null}
            </div>
          </div>
        ) : null}

        {activeView === "report" && runState === "complete" ? (
          <div className={styles.reportView}>
            <div className={styles.reportTopline}>
              <div>
                <p>03 · {text({ en: "REPORT", zh: "日报" })}</p>
                <h2>{text({ en: "Your day, with receipts.", zh: "你的一天，每条都有出处。" })}</h2>
              </div>
              <span>{text({ en: "Generated locally · 23:21", zh: "本地生成 · 23:21" })}</span>
            </div>

            <div className={styles.reportLayout}>
              <aside className={styles.modulePicker}>
                <div>
                  <span>{text({ en: "REPORT MODULES", zh: "日报模块" })}</span>
                  <strong>{selectedModules.length} / {modules.length}</strong>
                </div>
                {modules.map((module) => {
                  const selected = selectedModules.includes(module.id);
                  return (
                    <button
                      key={module.id}
                      aria-pressed={selected}
                      className={selected ? styles.moduleSelected : ""}
                      onClick={() => toggleModule(module.id)}
                    >
                      <span>{module.number}</span>
                      <p>{text(module.label)}</p>
                      <i>{selected ? "✓" : "+"}</i>
                    </button>
                  );
                })}
                <p className={styles.moduleNote}>
                  {text({
                    en: "Choose what deserves attention. The report changes with you.",
                    zh: "选择真正值得关注的内容，日报会随你而改变。",
                  })}
                </p>
              </aside>

              <article className={styles.reportDocument}>
                <header>
                  <div>
                    <span>{text({ en: "FRIDAY", zh: "星期五" })}</span>
                    <strong>18</strong>
                  </div>
                  <div>
                    <p>{text({ en: "A DAY OF JAMIE", zh: "紫珺的一天" })}</p>
                    <span>2026 · 07 · 18</span>
                  </div>
                  <i>{text({ en: "PRIVATE", zh: "私密" })}</i>
                </header>
                <div className={styles.reportSummary}>
                  <span>{text({ en: "TODAY IN THREE SIGNALS", zh: "今天的三个信号" })}</span>
                  <div>
                    <p><b>04</b>{text({ en: "source types", zh: "类素材" })}</p>
                    <p><b>01</b>{text({ en: "open loop", zh: "个待完成事项" })}</p>
                    <p><b>05</b>{text({ en: "traceable insights", zh: "条可追溯洞察" })}</p>
                  </div>
                </div>
                <div className={styles.insightList}>
                  {visibleInsights.length > 0 ? (
                    visibleInsights.map((insight) => (
                      <button
                        key={insight.id}
                        className={activeInsight?.id === insight.id ? styles.insightActive : ""}
                        onClick={() => {
                          setActiveInsightId(insight.id);
                          setMemoryDecision("pending");
                        }}
                      >
                        <span>{text(insight.label)}</span>
                        <h3>{text(insight.title)}</h3>
                        <p>{text(insight.body)}</p>
                        <small>
                          <i />
                          {demoSources.find((source) => source.id === insight.sourceId)?.time}
                          {" · "}
                          {text({ en: "VIEW EVIDENCE", zh: "查看证据" })}
                          <b>↗</b>
                        </small>
                      </button>
                    ))
                  ) : (
                    <div className={styles.emptyReport}>
                      <span>○</span>
                      <p>{text({ en: "Select at least one module to shape your report.", zh: "至少选择一个模块来组成你的日报。" })}</p>
                    </div>
                  )}
                </div>
              </article>

              <aside className={styles.evidencePanel}>
                <div className={styles.evidenceHeading}>
                  <span>{text({ en: "SOURCE EVIDENCE", zh: "来源证据" })}</span>
                  <i>TRACEABLE</i>
                </div>
                {activeInsight ? (
                  <>
                    <div className={styles.evidenceSource}>
                      <span>{demoSources.find((source) => source.id === activeInsight.sourceId)?.icon}</span>
                      <div>
                        <small>
                          {text(demoSources.find((source) => source.id === activeInsight.sourceId)?.kind ?? { en: "", zh: "" })}
                        </small>
                        <strong>
                          {text(demoSources.find((source) => source.id === activeInsight.sourceId)?.title ?? { en: "", zh: "" })}
                        </strong>
                      </div>
                      <b>{demoSources.find((source) => source.id === activeInsight.sourceId)?.time}</b>
                    </div>
                    <blockquote>{text(evidenceCopy[activeInsight.sourceId].excerpt)}</blockquote>
                    <div className={styles.evidenceHandling}>
                      <span>{text({ en: "PRIVACY ROUTE", zh: "隐私路径" })}</span>
                      <p>{text(evidenceCopy[activeInsight.sourceId].handling)}</p>
                    </div>
                    <div className={styles.memoryDecision}>
                      <span>{text({ en: "MEMORY CANDIDATE", zh: "长期记忆候选" })}</span>
                      <strong>
                        {memoryDecision === "kept"
                          ? text({ en: "Saved by you", zh: "已由你保存" })
                          : memoryDecision === "dismissed"
                            ? text({ en: "Dismissed", zh: "已忽略" })
                            : text({ en: "Not saved", zh: "尚未保存" })}
                      </strong>
                      <p>
                        {memoryDecision === "pending"
                          ? text({ en: "SubMemo can suggest. Only you decide what becomes memory.", zh: "SubMemo 可以提出建议，只有你能决定什么成为记忆。" })
                          : text({ en: "This decision stays reversible and under your control.", zh: "这个决定始终可以撤回，并由你掌控。" })}
                      </p>
                      <div>
                        <button
                          className={memoryDecision === "kept" ? styles.decisionActive : ""}
                          aria-pressed={memoryDecision === "kept"}
                          onClick={() => setMemoryDecision("kept")}
                        >
                          {text({ en: "Keep", zh: "保留" })}
                        </button>
                        <button
                          className={memoryDecision === "dismissed" ? styles.decisionActive : ""}
                          aria-pressed={memoryDecision === "dismissed"}
                          onClick={() => setMemoryDecision("dismissed")}
                        >
                          {text({ en: "Dismiss", zh: "忽略" })}
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  <p>{text({ en: "Select an insight to inspect its source.", zh: "选择一条洞察以查看来源。" })}</p>
                )}
              </aside>
            </div>
          </div>
        ) : null}
      </section>

      <footer className={styles.footer}>
        <p>
          <span>SUBMEMO PROTOTYPE · 2026</span>
          {text({
            en: "This is a simulated product experience using demonstration data. No AI calls or uploads occur on this page.",
            zh: "这是使用演示数据模拟的产品体验。本页面不会发起 AI 调用，也不会上传文件。",
          })}
        </p>
        <div>
          <Link href="/submemo">{text({ en: "Read the product story", zh: "阅读产品故事" })} ↗</Link>
          <Link href="/jamie">{text({ en: "Meet Jamie", zh: "认识 Jamie" })} ↗</Link>
        </div>
      </footer>
    </main>
  );
}
