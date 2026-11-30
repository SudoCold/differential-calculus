"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight, ArrowUpRight, BookOpen, ChartNoAxesCombined, Check,
  CheckCheck, ChevronDown, Clock3, GraduationCap, Lightbulb, LoaderCircle,
  Search, Shuffle, Sparkles, Sprout, TrendingUp, X,
} from "lucide-react";
import { CurvePlot } from "@/components/curve-plot";
import { MathText } from "@/components/math";
import { difficulties, difficultyInfo, problems, rules, topics, type Difficulty, type Solution, type Topic } from "@/lib/content";

type Result = { solution: Solution; source: "ai" | "reference"; message?: string };
type Modal = "rules" | "progress" | null;
const storageKey = "calculus-lab-progress-v1";

function Brand({ small = false }: { small?: boolean }) {
  return <span className={"brand" + (small ? " brand-small" : "")}>
    <span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M6 24C12 24 9 8 17 8c5 0 6 7 10 9" /><path className="tangent-mark" d="m8 22 16-14" /><circle cx="16" cy="15" r="2.5" /></svg></span>
    Calculus<span className="brand-lab">lab<span className="brand-dot">.</span></span>
  </span>;
}

function HeroGraph() {
  return <div className="hero-graph" aria-label="Illustration of a tangent line touching a curve, showing the derivative as its slope" role="img">
    <div className="graph-caption"><span className="tiny-dot" /> A NEW WAY TO SEE CHANGE</div>
    <svg viewBox="0 0 520 330" aria-hidden="true">
      <defs><pattern id="grid" width="34" height="34" patternUnits="userSpaceOnUse"><path d="M 34 0 L 0 0 0 34" fill="none" stroke="#e4e1ef" strokeWidth=".7"/></pattern><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#a494ea" stopOpacity=".18"/><stop offset="1" stopColor="#a494ea" stopOpacity="0"/></linearGradient></defs>
      <rect x="40" y="5" width="445" height="290" fill="url(#grid)"/>
      <path d="M70 265H485m-5-4 5 4-5 4M105 290V18m-4 4 4-4 4 4" stroke="#b8b4c7" fill="none" strokeWidth="1.2"/>
      <text x="490" y="270" className="graph-axis">x</text><text x="100" y="12" className="graph-axis">y</text><text x="88" y="282" className="graph-axis">0</text>
      <path d="M75 235C150 260 173 228 215 189S282 135 316 150 362 209 404 125 437 56 465 47V265H75Z" fill="url(#area)" />
      <path d="M75 235C150 260 173 228 215 189S282 135 316 150 362 209 404 125 437 56 465 47" fill="none" stroke="#7864d8" strokeWidth="3.5" strokeLinecap="round" />
      <path d="m165 238 168-143" fill="none" stroke="#dd9b62" strokeWidth="1.7" strokeDasharray="7 6" />
      <path d="M259 150v115M105 150h154" stroke="#bcb2df" strokeDasharray="4 5" />
      <circle cx="259" cy="150" r="12" fill="#7961d9" fillOpacity=".12"/><circle cx="259" cy="150" r="5.2" fill="#7961d9" stroke="white" strokeWidth="2"/>
      <text x="440" y="35" className="graph-function">f(x)</text><text x="246" y="287" className="graph-point">a</text>
      <g transform="translate(299 58) rotate(-5)"><rect width="145" height="43" rx="10" fill="white" stroke="#e8e2f3"/><text x="17" y="28" className="graph-equation">f ′(a) = the slope</text></g>
    </svg>
    <div className="graph-note"><span className="note-line" /> Every curve has a story. Let’s find its slope.</div>
    <span className="graph-doodle" aria-hidden="true">✳</span>
  </div>;
}

export default function Home() {
  const [topic, setTopic] = useState<Topic>("differentiation");
  const [difficulty, setDifficulty] = useState<Difficulty>("easy");
  const [rule, setRule] = useState("all");
  const [index, setIndex] = useState(0);
  const [hintOpen, setHintOpen] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [completed, setCompleted] = useState<string[]>([]);
  const [storageReady, setStorageReady] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const [modal, setModal] = useState<Modal>(null);
  const [search, setSearch] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const controller = useRef<AbortController | null>(null);
  const cache = useRef(new Map<string, Result>());
  const candidates = useMemo(() => problems.filter(p => p.topic === topic && p.difficulty === difficulty && (topic !== "differentiation" || rule === "all" || p.rule === rule)), [topic, difficulty, rule]);
  const problem = candidates[index % candidates.length];
  const activeTopic = topics.find(t => t.id === topic)!;
  const activeRule = rules.find(r => r.id === problem.rule);
  const practiced = completed.filter(id => problems.some(p => p.id === id && p.topic === topic)).length;
  const topicTotal = problems.filter(p => p.topic === topic).length;
  const shownRules = rules.filter(r => (r.name + " " + r.description).toLowerCase().includes(search.toLowerCase()));

  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
      if (Array.isArray(data)) setCompleted([...new Set(data.filter((id): id is string => typeof id === "string" && problems.some(p => p.id === id)))]);
    } catch { setStorageError(true); }
    setStorageReady(true);
    return () => controller.current?.abort();
  }, []);
  useEffect(() => {
    if (!storageReady) return;
    try { localStorage.setItem(storageKey, JSON.stringify(completed)); }
    catch { setStorageError(true); }
  }, [completed, storageReady]);
  useEffect(() => {
    controller.current?.abort();
    setLoading(false); setVisible(false); setResult(null); setError(""); setHintOpen(false);
  }, [problem.id]);
  useEffect(() => {
    const el = dialog.current;
    if (modal && el && !el.open) el.showModal();
    if (!modal && el?.open) el.close();
  }, [modal]);

  function selectTopic(next: Topic) { setTopic(next); setIndex(0); setRule("all"); }
  function practiceScroll() { document.getElementById("practice")?.scrollIntoView({ behavior: "smooth", block: "start" }); }
  function record(id: string) { setCompleted(prev => prev.includes(id) ? prev : [...prev, id]); }
  async function showSolution() {
    if (result) { setVisible(v => !v); return; }
    const stored = cache.current.get(problem.id);
    if (stored) { setResult(stored); setVisible(true); record(problem.id); return; }
    controller.current?.abort();
    const abort = new AbortController();
    controller.current = abort;
    const timer = setTimeout(() => abort.abort("timeout"), 55000);
    setLoading(true); setError("");
    try {
      const response = await fetch("/api/solution", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ problemId: problem.id }), signal: abort.signal,
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "We couldn’t load this solution. Please try again.");
      if (controller.current !== abort || abort.signal.aborted) return;
      cache.current.set(problem.id, data);
      setResult(data); setVisible(true); record(problem.id);
    } catch (cause) {
      if (controller.current !== abort) return;
      if (!abort.signal.aborted || abort.signal.reason === "timeout") setError(cause instanceof Error && !abort.signal.aborted ? cause.message : "That took longer than expected. Please try again.");
    } finally {
      clearTimeout(timer);
      if (controller.current === abort) setLoading(false);
    }
  }
  function practiceRule(id: string) { setTopic("differentiation"); setRule(id); setIndex(0); setModal(null); setTimeout(practiceScroll, 30); }

  return <>
    <a className="skip-link" href="#practice">Skip to practice</a>
    <header className="header">
      <div className="header-inner">
        <a href="#" className="brand-link" aria-label="Calculus Lab home"><Brand /></a>
        <nav className="nav" aria-label="Main navigation">
          <a href="#practice" className="nav-link nav-current">Practice</a>
          <button className="nav-link" onClick={() => { setSearch(""); setModal("rules"); }}>Rulebook <span className="nav-new">18</span></button>
        </nav>
        <button className="progress-nav" aria-label="My progress" onClick={() => setModal("progress")}><ChartNoAxesCombined size={16} aria-hidden="true" /><span>My progress</span><span className="progress-count">{completed.length}</span></button>
      </div>
    </header>

    <main>
      <section className="hero section-width">
        <div className="hero-copy">
          <span className="eyebrow hero-eyebrow"><span className="tiny-dot" /> DIFFERENTIAL CALCULUS, MADE CLEAR</span>
          <h1>A little practice.<br />A lot of <em>understanding.</em></h1>
          <p>Big concepts start with small steps. Explore derivatives,<br className="desktop-break" /> work through problems, and make that <i>“aha”</i> moment yours.</p>
          <div className="hero-actions"><button className="button primary" onClick={practiceScroll}>Let’s practice <ArrowUpRight size={17} aria-hidden="true" /></button><span className="hero-aside"><Sparkles size={15} aria-hidden="true" /> A little help from AI. A lot of learning.</span></div>
        </div>
        <HeroGraph />
      </section>
      <div className="main-surface">
        <section className="topics-section section-width" aria-labelledby="topics-title">
          <div className="section-heading"><div><span className="eyebrow muted-eyebrow">YOUR NEXT AHA MOMENT STARTS HERE</span><h2 id="topics-title">What are we learning today?</h2></div><span className="quiet-label">Three topics. Endless possibility.</span></div>
          <div className="topic-grid">
            {topics.map(t => <button key={t.id} className={"topic-card " + t.color + (topic === t.id ? " selected" : "")} aria-pressed={topic === t.id} onClick={() => { selectTopic(t.id); practiceScroll(); }}>
              <div className="topic-card-top"><span className={"topic-icon " + t.color} aria-hidden="true">{t.id === "differentiation" ? <span className="derivative-icon">f′</span> : t.id === "related-rates" ? <Clock3 size={24} strokeWidth={1.5}/> : <TrendingUp size={25} strokeWidth={1.5}/>}</span><span className="topic-number">{t.number}</span></div>
              <h3>{t.title}</h3><p>{t.description}</p>
              <div className="topic-card-bottom"><span>{topic === t.id ? "Let’s work on this" : "Explore topic"}</span><span className="topic-arrow">{topic === t.id ? <Check size={16} aria-hidden="true"/> : <ArrowUpRight size={17} aria-hidden="true"/>}</span></div>
            </button>)}
          </div>
        </section>

        <section className="practice-section section-width" id="practice" aria-labelledby="practice-title">
          <div className="section-heading practice-heading"><div><span className="eyebrow muted-eyebrow">THE PRACTICE SPACE</span><h2 id="practice-title">Make yourself a little better.</h2></div><span className="practice-badge"><span className="tiny-dot"/> At your own pace</span></div>
          <div className="workspace">
            <div className="practice-main">
              <div className="difficulty-picker" role="group" aria-label="Choose a difficulty">
                {difficulties.map(d => <button key={d} aria-pressed={difficulty === d} className={"difficulty-option " + (difficulty === d ? "active " : "") + d} onClick={() => { setDifficulty(d); setIndex(0); }}>
                  <span className="difficulty-bars" aria-hidden="true">{[1, 2, 3].map(n => <i key={n} className={n <= difficultyInfo[d].bars ? "filled" : ""}/>)}</span>
                  <span><strong>{difficultyInfo[d].label}</strong><small>{difficultyInfo[d].description}</small></span>
                  {difficulty === d && <span className="difficulty-check"><Check size={12} aria-hidden="true"/></span>}
                </button>)}
              </div>

              <article className="problem-card">
                <div className="problem-toolbar"><div className={"topic-tag " + activeTopic.color}>{activeTopic.title}</div><span className="problem-position">Problem {index % candidates.length + 1}<span> / {candidates.length}</span></span></div>
                {topic === "differentiation" && <div className="rule-select-row"><label htmlFor="rule-select">Focus on</label><div className="select-wrap"><select id="rule-select" value={rule} onChange={e => { setRule(e.target.value); setIndex(0); }}><option value="all">All differentiation rules</option>{rules.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}</select><ChevronDown size={14} aria-hidden="true"/></div></div>}
                <div className="problem-body" key={problem.id}>
                  <div className="problem-title-row"><h3>{problem.title}</h3>{completed.includes(problem.id) && <span className="reviewed"><CheckCheck size={14} aria-hidden="true"/> Reviewed</span>}</div>
                  <p className="problem-prompt">{problem.prompt}</p>
                  <div className="problem-equation"><MathText value={problem.math} block /></div>
                  <div className="problem-meta"><span><Clock3 size={13} aria-hidden="true"/>{difficultyInfo[difficulty].time}</span><span className="meta-dot">·</span><span>{difficultyInfo[difficulty].label} difficulty</span><span className="problem-meta-note">Take a breath. You’ve got this.</span></div>
                </div>
                <div className="problem-actions"><button className="button primary solution-button" onClick={showSolution} disabled={loading} aria-expanded={visible} aria-controls="solution-panel">{loading ? <LoaderCircle className="spin" size={16} aria-hidden="true"/> : <Sparkles size={16} aria-hidden="true"/>}{loading ? "Working through the steps…" : visible ? "Hide solution" : "Show solution"}{!loading && <ArrowRight size={15} aria-hidden="true"/>}</button><button className="button text-button" onClick={() => setIndex(i => i + 1)} disabled={candidates.length < 2}><Shuffle size={15} aria-hidden="true"/> Next problem</button></div>
                {loading && <p className="loading-note" role="status">Your AI tutor is putting together a step-by-step explanation.</p>}
                {error && <p className="error-note" role="alert">{error}</p>}
              </article>

              {visible && result && <section className="solution-card" id="solution-panel" aria-labelledby="solution-title">
                <div className="solution-heading"><span className="solution-spark"><Sparkles size={18} aria-hidden="true"/></span><div><span className="eyebrow muted-eyebrow">LET’S CONNECT THE DOTS</span><h3 id="solution-title">The how, not just the answer.</h3></div><span className="source-badge">{result.source === "ai" ? "AI explanation" : "Worked solution"}</span></div>
                {result.message && <p className="reference-note">{result.message}</p>}
                <div className="solution-steps">{result.solution.steps.map((step, i) => <div className="solution-step" key={i}><span className="step-number">{String(i + 1).padStart(2, "0")}</span><div><h4>{step.title}</h4><p>{step.explanation}</p>{step.math && <MathText value={step.math} block />}</div></div>)}</div>
                <div className="final-answer"><span><Check size={14} aria-hidden="true"/> THE ANSWER</span><MathText value={result.solution.answer} block /></div>
                {topic === "curve-sketching" && <CurvePlot problemId={problem.id}/>}
                <div className="takeaway"><Lightbulb size={18} aria-hidden="true"/><p><strong>Take this with you.</strong> {result.solution.takeaway}</p></div>
                <p className="ai-footnote">{result.source === "ai" ? "AI can make mistakes. Compare each step with the rulebook." : "This explanation comes from the built-in practice library."}</p>
              </section>}
              <p className="practice-footnote"><GraduationCap size={15} aria-hidden="true"/> Understanding beats memorizing. Try it yourself before peeking.</p>
            </div>

            <aside className="practice-aside" aria-label="Practice tools">
              <section className="hint-card"><div className="aside-title"><span className="hint-icon"><Lightbulb size={19} strokeWidth={1.6} aria-hidden="true"/></span><span>A nudge in the right direction.</span></div><p>Not sure where to start? A small hint can make a big difference.</p><button className="hint-button" onClick={() => setHintOpen(v => !v)} aria-expanded={hintOpen} aria-controls="problem-hint">{hintOpen ? "Hide hint" : "Give me a hint"}<ArrowRight size={14} aria-hidden="true"/></button>{hintOpen && <div className="hint-content" id="problem-hint">{problem.hint}</div>}</section>
              <section className="progress-card"><div className="aside-title"><Sprout size={19} strokeWidth={1.6} aria-hidden="true"/><span>Small steps add up.</span></div><div className="progress-stat"><strong>{completed.length}</strong><span>problems explored</span><span className="progress-flower" aria-hidden="true">✳</span></div><div className="progress-track" role="progressbar" aria-label={activeTopic.title + " practice progress"} aria-valuenow={practiced} aria-valuemin={0} aria-valuemax={topicTotal}><span style={{ width: (practiced / topicTotal * 100) + "%" }}/></div><p>{practiced} of {topicTotal} in {activeTopic.title.toLowerCase()}</p><button className="progress-detail-link" onClick={() => setModal("progress")}>See your journey <ArrowUpRight size={14} aria-hidden="true"/></button></section>
              <section className="pocket-rule"><div className="pocket-title"><BookOpen size={15} aria-hidden="true"/><span>{activeRule ? "A RULE TO KEEP CLOSE" : "A METHOD TO KEEP CLOSE"}</span></div><h4>{activeRule?.name ?? (topic === "related-rates" ? "Connect. Differentiate. Substitute." : "Slope first. Shape second.")}</h4><MathText value={activeRule?.formula ?? (topic === "related-rates" ? "\\frac{d}{dt}f(x(t))=f'(x)\\frac{dx}{dt}" : "f'>0\\Rightarrow\\nearrow\\quad f''>0\\Rightarrow\\cup")} block /><button onClick={() => { setSearch(""); setModal("rules"); }}>Open the rulebook <ArrowUpRight size={13} aria-hidden="true"/></button></section>
            </aside>
          </div>
        </section>
        <section className="closing-note section-width"><span className="closing-star" aria-hidden="true">✳</span><p>You don’t have to get it all at once.<br/><em>Just take the next step.</em></p><span className="closing-math" aria-hidden="true">Δ understanding &gt; 0</span></section>
      </div>
    </main>
    <footer className="footer section-width"><a className="brand-link" href="#" aria-label="Calculus Lab home"><Brand small/></a><p>A little curiosity goes a long way.</p><span>Made for your aha moments.</span></footer>

    <dialog ref={dialog} className="app-dialog" onClose={() => setModal(null)} onClick={e => { if (e.target === e.currentTarget) setModal(null); }} aria-labelledby="dialog-title">
      <div className="dialog-content"><div className="dialog-header"><div><span className="eyebrow muted-eyebrow">{modal === "rules" ? "YOUR POCKET REFERENCE" : "EVERY STEP COUNTS"}</span><h2 id="dialog-title">{modal === "rules" ? "The differentiation rulebook." : "Look how far you’ve come."}</h2></div><button className="icon-button" onClick={() => setModal(null)} aria-label="Close dialog"><X size={20}/></button></div>
        {modal === "rules" ? <>
          <p className="dialog-intro">All the essentials, in one place. Pick a rule to put it into practice.</p>
          <label className="rule-search"><Search size={18} aria-hidden="true"/><input aria-label="Search derivative rules" placeholder="Find a rule, a function, an idea…" value={search} onChange={e => setSearch(e.target.value)} /></label>
          <p className="rules-count">{shownRules.length} rule families · includes all six trig, inverse trig, hyperbolic, and inverse hyperbolic derivatives</p>
          <div className="rulebook-grid">{shownRules.map((r, i) => <article key={r.id} className="rulebook-card"><span className="eyebrow muted-eyebrow">{String(i + 1).padStart(2, "0")}</span><h3>{r.name}</h3><MathText value={r.formula} block/><p>{r.description}</p><button onClick={() => practiceRule(r.id)}>Practice this rule <ArrowUpRight size={14} aria-hidden="true"/></button></article>)}</div>
          {!shownRules.length && <p className="empty-state">No matching rules. Try “chain”, “trig”, or “logarithmic”.</p>}
        </> : <>
          <p className="dialog-intro">You’ve explored <strong>{completed.length}</strong> of {problems.length} problems. Progress means showing up, one problem at a time.</p>
          <div className="journey-topics">{topics.map(t => { const count = completed.filter(id => problems.some(p => p.id === id && p.topic === t.id)).length; const total = problems.filter(p => p.topic === t.id).length; return <div key={t.id}><span>{t.title}</span><strong>{count}<small> / {total}</small></strong><div className="progress-track"><span style={{ width: count / total * 100 + "%" }}/></div></div>; })}</div>
          <h3 className="journey-title">Your recently explored problems</h3>
          {completed.length ? <div className="journey-list">{[...completed].reverse().slice(0, 12).map(id => { const p = problems.find(p => p.id === id)!; return <button key={id} onClick={() => { setTopic(p.topic); setDifficulty(p.difficulty); setRule(p.topic === "differentiation" ? p.rule : "all"); setIndex(p.topic === "differentiation" ? 0 : problems.filter(q => q.topic === p.topic && q.difficulty === p.difficulty).findIndex(q => q.id === id)); setModal(null); setTimeout(practiceScroll, 30); }}><CheckCheck size={18} aria-hidden="true"/><span>{p.title}<small>{topics.find(t => t.id === p.topic)!.title} · {difficultyInfo[p.difficulty].label}</small></span><ArrowUpRight size={16} aria-hidden="true"/></button>; })}</div> : <div className="empty-state"><Sprout size={30} aria-hidden="true"/><p>A fresh page, full of possibility.<br/>Explore a solution to take your first step.</p><button className="button primary" onClick={() => { setModal(null); practiceScroll(); }}>Start practicing <ArrowRight size={15} aria-hidden="true"/></button></div>}
          <p className="storage-note">{storageError ? "Your browser blocked local storage. Progress is available for this visit only." : "Saved on this browser. No account needed."}</p>
        </>}
      </div>
    </dialog>
  </>;
}
