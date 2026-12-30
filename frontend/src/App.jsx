import { useEffect, useState } from "react";
 
const API_BASE = import.meta.env.VITE_API_URL || "/api";
const API_URL = `${API_BASE}/analyze`;
const authHeaders = () => ({ Authorization: `Bearer ${sessionStorage.getItem("claritysync-access-token") || ""}` });
const getLocalDate = (date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};
 
const GITHUB = "https://github.com/antarahpardessi24-stack";
const LINKEDIN = "https://www.linkedin.com/in/antarah-pardessi-652a24456/";
 
const modules = [
  { number: "01", name: "Requirement intelligence", type: "CORE FEATURE", description: "Extract project goals, scope, constraints and expectations from the client's original request." },
  { number: "02", name: "Ambiguity detection", type: "CORE FEATURE", description: "Spot vague wording and identify what needs to be defined before work begins." },
  { number: "03", name: "Contradiction & support checking", type: "CORE FEATURE", description: "Check whether requirements are supported by the source and flag conflicting statements." },
  { number: "04", name: "Clarification questions", type: "CORE FEATURE", description: "Generate practical, prioritised questions that help freelancers close expectation gaps." },
  { number: "05", name: "Editable briefs & deliverables", type: "CORE FEATURE", description: "Turn the analysis into an editable project brief and a trackable deliverables checklist." },
  { number: "06", name: "Calendar & reminders", type: "CORE FEATURE", description: "Keep deadlines, milestones, meetings and freelancer-created reminders in one place." },
];

const steps = [
  ["01", "Paste the request", "Add the client's original project message exactly as you received it."],
  ["02", "Analyse the details", "ClaritySync identifies confirmed, unclear and missing requirements, with supporting evidence."],
  ["03", "Build a clear plan", "Review clarification questions, edit the project brief, organise deliverables and track dates."],
];

function Brand() {
  return (
    <a className="brand" href="#home" aria-label="ClaritySync home">
      <span className="brand-mark">C</span>
      <span>ClaritySync</span>
    </a>
  );
}
 
function Header({ page, setPage, user, onLogout, onLogin, onSignup }) {
  return (
    <header className="site-header">
      <Brand />
      <nav className="main-nav" aria-label="Main navigation">
        <button className={page === "dashboard" || page === "home" ? "active" : ""} onClick={() => setPage(user ? "dashboard" : "home")}>{user ? "Dashboard" : "Home"}</button>
        {user && <button className={page === "brief" ? "active" : ""} onClick={() => setPage("brief")}>Create a Brief</button>}
        {user && <button className={page === "calendar" ? "active" : ""} onClick={() => setPage("calendar")}>Calendar</button>}
        <button className={page === "about" ? "active" : ""} onClick={() => setPage("about")}>About Us</button>
      </nav>
      <div className="header-account">
        {user ? (
          <>
            <span className="header-user">{user.full_name} · {user.role}</span>
            <button className="nav-cta" onClick={onLogout}>Log out</button>
          </>
        ) : (
          <>
            <button className="header-login-button" onClick={onLogin}>Log in</button>
            <button className="nav-cta" onClick={onSignup}>Create account ↗</button>
          </>
        )}
      </div>
    </header>
  );
}
 
function Footer({ setPage, user }) {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <Brand />
          <p>Better conversations. Clearer projects.</p>
        </div>
 
        <div className="footer-links">
          <button onClick={() => setPage(user ? "dashboard" : "home")}>{user ? "Dashboard" : "Home"}</button>
          {user && <button onClick={() => setPage("brief")}>Create a Brief</button>}
          {user && <button onClick={() => setPage("calendar")}>Calendar</button>}
          <button onClick={() => setPage("about")}>About Us</button>
          <a href={GITHUB} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a href={LINKEDIN} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
        </div>
      </div>
 
      <div className="footer-bottom">
        <span>© 2026 ClaritySync · CodePulse Hackathon</span>
        <span>Every project begins with clarity.</span>
      </div>
    </footer>
  );
}
 
function HeroVisual() {
  return (
    <div
      className="hero-visual"
      aria-label="Illustration of a project request becoming an organised brief"
    >
      <div className="visual-orbit orbit-one" />
      <div className="visual-orbit orbit-two" />
      <span className="visual-spark">✳</span>
 
      <article className="visual-card request-card">
        <span className="card-kicker">THE CLIENT'S REQUEST</span>
        <h3>“I need a modern website for my business...”</h3>
        <div className="card-divider" />
        <span className="card-foot">REQUEST RECEIVED</span>
      </article>
 
      <article className="visual-card deliverable-card">
        <span className="mini-icon">▤</span>
        <h3>Deliverables</h3>
        <p>Scope · Timeline · Goals</p>
      </article>
 
      <article className="visual-card clarity-card">
        <span className="check-icon">✓</span>
        <h3>Project clarity</h3>
        <p>Requirements organised</p>
        <div className="progress-track">
          <span />
        </div>
      </article>
 
      <p className="visual-caption">
        Less confusion.
        <br />
        More creation.
      </p>
    </div>
  );
}
 
function HomePage({ setPage }) {
  return (
    <>
      <section className="hero section-wrap">
        <div className="hero-copy">
          <span className="eyebrow"><i /> PROJECT COMMUNICATION, MADE CLEARER</span>
          <h1>Every project begins with <em>clarity.</em></h1>
          <p className="hero-description">Turn unclear client requests into structured requirements, thoughtful clarification questions and an editable project brief — before the work begins.</p>
          <div className="hero-actions">
            <button className="primary-button" onClick={() => setPage("brief")}>Get started <span>↗</span></button>
            <button className="text-button" onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}>See how it works →</button>
          </div>
          <p className="hero-note"><span>✳</span> A clearer starting point for independent freelancers.</p>
        </div>
        <HeroVisual />
      </section>
      <section className="mission-band">
        <div><span className="eyebrow">THE PROBLEM WE SOLVE</span><h2>Vague requests lead to avoidable project confusion.</h2></div>
        <p>Important details can get lost in emails and chats: what needs to be delivered, what “done” means, when work is due and which decisions are still open. ClaritySync helps freelancers identify those gaps before committing to the work.</p>
      </section>
      <section className="content-section section-wrap" id="how-it-works">
        <div className="section-heading"><span className="eyebrow">HOW CLARITYSYNC WORKS</span><h2>From a first message to a clearer plan.</h2><p>A simple workflow that keeps the original client request at the centre.</p></div>
        <div className="steps-grid">{steps.map(([number,title,description]) => <article className="step-card" key={number}><span className="step-number">{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>
      <section className="features-section"><div className="section-wrap">
        <div className="section-heading"><span className="eyebrow">THE CLARITY WORKSPACE</span><h2>Six tools. One clearer project.</h2><p>Everything is designed to help freelancers understand expectations and organise the next steps.</p></div>
        <div className="feature-grid">{modules.map(item => <article className="feature-card" key={item.number}><span className="feature-number">{item.number} / {item.type}</span><h3>{item.name}</h3><p>{item.description}</p><span className="feature-arrow">↗</span></article>)}</div>
      </div></section>
      <section className="content-section section-wrap">
        <div className="section-heading"><span className="eyebrow">A SAMPLE ANALYSIS</span><h2>See the expectation gaps before they become problems.</h2><p>A sample of the structured insight ClaritySync prepares from a client request.</p></div>
        <div className="sample-analysis-grid">
          <article className="sample-analysis-card"><span className="sample-label">CONFIRMED</span><strong>Homepage requested</strong><p>Supported by the client's original wording.</p><small>Evidence-linked requirement</small></article>
          <article className="sample-analysis-card"><span className="sample-label sample-unclear">UNCLEAR</span><strong>“Modern and user-friendly”</strong><p>The visual direction and usability expectations need clarification.</p><small>Needs a client decision</small></article>
          <article className="sample-analysis-card"><span className="sample-label sample-missing">MISSING</span><strong>Content and assets</strong><p>Text, images and brand assets have not been specified.</p><small>To be confirmed</small></article>
        </div>
        <p className="sample-disclaimer">Illustrative preview only — sample content, not a real client analysis.</p>
      </section>
      <section className="content-section section-wrap freelancer-benefits">
        <div className="section-heading"><span className="eyebrow">BUILT FOR FREELANCERS</span><h2>Spend less time guessing. More time doing your best work.</h2></div>
        <div className="steps-grid">
          <article className="step-card"><span className="step-number">01</span><h3>Start with shared expectations</h3><p>Understand what the client has actually requested before estimating or starting.</p></article>
          <article className="step-card"><span className="step-number">02</span><h3>Reduce avoidable rework</h3><p>Resolve vague details and missing decisions earlier in the conversation.</p></article>
          <article className="step-card"><span className="step-number">03</span><h3>Keep commitments organised</h3><p>Use a brief, checklist and calendar to keep important project details together.</p></article>
        </div>
      </section>
      <section className="closing-cta section-wrap"><div><span className="eyebrow">YOUR NEXT PROJECT STARTS HERE</span><h2>Make room for <em>better work.</em></h2><p>Bring the request. Find the gaps. Start with clarity.</p></div><button className="primary-button" onClick={() => setPage("brief")}>Get started ↗</button></section>
    </>
  );
}

function confirmedCount(r) { return Array.isArray(r?.confirmed) ? r.confirmed.length : 0; }
function unclearCount(r) { return Array.isArray(r?.unclear) ? r.unclear.length : 0; }
function missingCount(r) { return Array.isArray(r?.missing) ? r.missing.length : 0; }
 

function formatDisplayDate(value) {
  if (!value) return "";
  const [y,m,d] = value.split("-");
  return `${d}-${m}-${y}`;
}
function LargeDatePicker({ value, onChange, label }) {
  const initial = value ? new Date(`${value}T12:00:00`) : new Date();
  const [open, setOpen] = useState(false);
  const [month, setMonth] = useState(initial.getMonth());
  const [year, setYear] = useState(initial.getFullYear());
  useEffect(() => {
    if (value) {
      const selectedDate = new Date(`${value}T12:00:00`);
      if (!Number.isNaN(selectedDate.getTime())) {
        setMonth(selectedDate.getMonth());
        setYear(selectedDate.getFullYear());
      }
    }
  }, [value]);
  const first = new Date(year, month, 1).getDay();
  const count = new Date(year, month + 1, 0).getDate();
  const cells = [...Array(first).fill(null), ...Array.from({length: count}, (_, i) => i + 1)];
  function choose(day) {
    if (!day) return;
    onChange(`${year}-${String(month + 1).padStart(2,"0")}-${String(day).padStart(2,"0")}`);
    setOpen(false);
  }
  return <div className="large-picker-wrap">
    <button type="button" className="large-picker-trigger" aria-label={label || "Choose date"} aria-expanded={open} onClick={() => setOpen(v => !v)}>
      <span>{value ? formatDisplayDate(value) : "Select a date"}</span><span aria-hidden="true">▦</span>
    </button>
    {open && <div className="large-date-popover" role="dialog" aria-label="Choose a date">
      <div className="large-date-head"><button type="button" onClick={() => {const d=new Date(year,month-1,1);setMonth(d.getMonth());setYear(d.getFullYear());}}>‹</button><strong>{new Date(year,month).toLocaleString("en-IN",{month:"long",year:"numeric"})}</strong><button type="button" onClick={() => {const d=new Date(year,month+1,1);setMonth(d.getMonth());setYear(d.getFullYear());}}>›</button></div>
      <div className="large-date-grid">{["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(x=><span className="large-date-weekday" key={x}>{x}</span>)}{cells.map((day,i)=>{const date=day?`${year}-${String(month+1).padStart(2,"0")}-${String(day).padStart(2,"0")}`:"";return <button type="button" key={i} disabled={!day} className={date===value?"chosen":""} onClick={()=>choose(day)}>{day||""}</button>;})}</div>
      <div className="large-date-foot"><button type="button" onClick={()=>{const today=new Date();setMonth(today.getMonth());setYear(today.getFullYear());onChange(getLocalDate(today));setOpen(false);}}>Today</button><button type="button" onClick={()=>setOpen(false)}>Close</button></div>
    </div>}
  </div>;
}
function LargeTimePicker({ value, onChange }) {
  const [open,setOpen]=useState(false);
  const options=Array.from({length:96},(_,i)=>`${String(Math.floor(i/4)).padStart(2,"0")}:${String((i%4)*15).padStart(2,"0")}`);
  return <div className="large-picker-wrap"><button type="button" className="large-picker-trigger" aria-expanded={open} onClick={()=>setOpen(v=>!v)}><span>{value || "10:00"}</span><span>◷</span></button>{open&&<div className="large-option-popover" role="listbox" aria-label="Choose time">{options.map(t=><button type="button" role="option" aria-selected={t===(value||"10:00")} className={t===(value||"10:00")?"chosen":""} key={t} onClick={()=>{onChange(t);setOpen(false);}}>{t}</button>)}</div>}</div>;
}
function LargeCategoryPicker({ value, onChange, options }) {
  const [open,setOpen]=useState(false);
  return <div className="large-picker-wrap"><button type="button" className="large-picker-trigger" aria-expanded={open} onClick={()=>setOpen(v=>!v)}><span>{value}</span><span>⌄</span></button>{open&&<div className="large-option-popover category-popover" role="listbox" aria-label="Choose event type">{options.map(x=><button type="button" role="option" aria-selected={x===value} className={x===value?"chosen":""} key={x} onClick={()=>{onChange(x);setOpen(false);}}>{x}</button>)}</div>}</div>;
}

function BriefPage() {
  const [request, setRequest] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");
  const [checkedItems, setCheckedItems] = useState({});
  const [brief, setBrief] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);
  const [calendarSaved, setCalendarSaved] = useState({});
  const [manualReminderDate, setManualReminderDate] = useState("");
  const [calendarMessage, setCalendarMessage] = useState("");
  const [calendarSaving, setCalendarSaving] = useState({});
  const [briefSaving, setBriefSaving] = useState(false);
  const [approvalMessage, setApprovalMessage] = useState("");

  async function saveCalendarSuggestion(item, index, overrideDate = "") {
    const date = overrideDate || item.date;
    if (!date) { setCalendarMessage("Choose a date before adding this reminder."); return; }
    const key = `${item.title}-${index}`;
    setCalendarSaving(previous => ({ ...previous, [key]: true }));
    setCalendarMessage("");
    try {
      const response = await fetch(`${API_BASE}/events`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...authHeaders() },
        body: JSON.stringify({
          title: item.title, date, time: item.time || "10:00",
          category: item.category || "Reminder",
          notes: `${item.source === "client" ? "Client-mentioned date" : "Freelancer internal reminder"}${item.evidence ? ` | Source: ${item.evidence}` : ""}`
        })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.detail || "Could not save calendar event.");
      setCalendarSaved(previous => ({ ...previous, [key]: true }));
      setCalendarMessage(`Saved "${item.title}" to your calendar.`);
    } catch (error) { setCalendarMessage(error.message); }
    finally { setCalendarSaving(previous => ({ ...previous, [key]: false })); }
  }
 
  function getArray(value) {
    return Array.isArray(value) ? value : [];
  }
 
  function getText(value) {
    if (typeof value === "string") return value;
 
    if (value && typeof value === "object") {
      return (
        value.requirement ||
        value.item ||
        value.description ||
        value.text ||
        value.question ||
        value.title ||
        JSON.stringify(value)
      );
    }
 
    return String(value ?? "");
  }
 
  async function copyText(text, label) {
    if (!text) return;
 
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
      window.setTimeout(() => setCopied(""), 1800);
    } catch {
      setError("Clipboard access was unavailable. Please copy the text manually.");
    }
  }
 
  async function analyseRequest() {
    if (request.trim().length < 20) {
      setError("Please enter a project request containing at least 20 characters.");
      return;
    }
 
    setLoading(true);
    setError("");
    setResult(null);
    setBrief({});
    setCheckedItems({});
 
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...authHeaders(),
        },
        body: JSON.stringify({
          request: request.trim(),
        }),
      });
 
      const data = await response.json().catch(() => ({}));
 
      if (!response.ok) {
        throw new Error(
          typeof data.detail === "string"
            ? data.detail
            : "The request could not be analysed. Please try again."
        );
      }
 
      setResult(data);
      setShowSuccess(true);
      setBrief(
        data.draft_brief && typeof data.draft_brief === "object"
          ? data.draft_brief
          : {}
      );
    } catch (err) {
      if (err.message === "Failed to fetch") {
        setError(
          "Cannot connect to ClaritySync. Make sure the FastAPI backend is running on port 8000."
        );
      } else {
        setError(err.message || "Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }
 
  function updateBrief(field, value) {
    setBrief((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  async function saveBriefDecision(decision) {
    if (!result?.analysis_id) return;
    setBriefSaving(true);
    setApprovalMessage("");
    try {
      const response = await fetch(`${API_BASE}/analyses/${result.analysis_id}/brief`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", ...authHeaders() },
        body: JSON.stringify({ brief, decision, comment: "" }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.detail || "Could not save the brief.");
      setResult(previous => ({ ...previous, draft_brief: data.draft_brief, revision_history: data.revision_history, approval: data.approval }));
      setApprovalMessage(decision === "approved" ? "Brief saved and marked as approved." : "Brief saved. Changes have been requested.");
    } catch (err) {
      setApprovalMessage(err.message || "Could not save the brief.");
    } finally {
      setBriefSaving(false);
    }
  }
 
  function toggleDeliverable(index) {
    setCheckedItems((previous) => ({
      ...previous,
      [index]: !previous[index],
    }));
  }
 
  function copyBrief() {
    const briefText = Object.entries(brief)
      .map(([key, value]) => {
        const heading = key
          .replaceAll("_", " ")
          .replace(/\b\w/g, (letter) => letter.toUpperCase());
 
        return `${heading}\n${typeof value === "string" ? value : JSON.stringify(value, null, 2)}`;
      })
      .join("\n\n");
 
    copyText(briefText, "brief");
  }
 
  function renderEvidence(item) {
    const requirement = getText(item);
 
    const evidence =
      item && typeof item === "object"
        ? item.evidence || item.source_text || item.quote || item.explanation
        : "";
 
    return (
      <article className="step-card" key={`${requirement}-${evidence}`}>
        <h3>{requirement}</h3>
        {evidence && <p><strong>Evidence:</strong> {getText(evidence)}</p>}
        {item && typeof item === "object" && item.support_check && <span className="support-verified">{item.support_check === "supported" ? "✓ Source support checked" : "Needs evidence review"}</span>}
      </article>
    );
  }
 
  const confirmed = getArray(result?.confirmed);
  const unclear = getArray(result?.unclear);
  const missing = getArray(result?.missing);
  const contradictions = getArray(result?.contradictions);
  const questions = getArray(result?.clarification_questions);
  const calendarSuggestions = getArray(result?.calendar_suggestions);
  const deliverables = getArray(result?.deliverables);
 
  return (
    <main className="inner-page section-wrap">
      <div className="inner-heading">
        <span className="eyebrow">YOUR CLARITY WORKSPACE</span>
        <h1>
          Let's make things <em>clear.</em>
        </h1>
        <p>
          Start by sharing the project request exactly as you received it.
        </p>
      </div>
 
      <div className="brief-layout">
        <section className="brief-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">STEP 01</span>
              <h2>Project request</h2>
            </div>
            <span className="panel-symbol">↗</span>
          </div>
 
          <div className="request-label-row">
            <label htmlFor="project-request">Paste the client's original message</label>
            <button className="icon-copy-button" type="button" title="Copy original request" aria-label="Copy original request" onClick={() => copyText(request, "request")} disabled={!request.trim()}>
              {copied === "request" ? "✓" : "▢"}
            </button>
          </div>
          <textarea
            id="project-request"
            value={request}
            onChange={(event) => setRequest(event.target.value)}
            placeholder="Paste the original email, message or project description here..."
            maxLength={12000}
          />
 
          <div className="textarea-footer">
            <span>Keep the original wording.</span>
            <span>{request.length} characters</span>
          </div>
 
 
 
          <p className="privacy-note">
            ✳ Your original request is the starting point. Details should
            never be assumed.
          </p>
 
          <div className="coming-soon-note">
            <span className="eyebrow">STEP 02</span>
            <h3>Clarity AI — Request analysis</h3>
            <p>
              Analyse the request to identify confirmed, unclear and missing
              requirements, contradictions, clarification questions and
              deliverables.
            </p>
 
            <button
              className="primary-button"
              onClick={analyseRequest}
              disabled={loading || request.trim().length < 20}
            >
              {loading ? "Analysing request..." : "Analyse request ↗"}
            </button>
 
            {loading && (
              <p role="status" aria-live="polite">
                Clarity AI is reviewing your project request. This may take a
                few moments.
              </p>
            )}
 
            {error && (
              <p role="alert" className="error-message">
                {error}
              </p>
            )}
          </div>
        </section>
 
        <aside className="guidance-panel">
          <span className="guidance-icon">✳</span>
          <span className="eyebrow">A LITTLE GUIDANCE</span>
          <h3>What should I paste?</h3>
          <p>Anything that explains the project, such as:</p>
 
          <ul>
            <li>Client emails</li>
            <li>Messages or chat instructions</li>
            <li>Project descriptions</li>
            <li>Freelance job requests</li>
          </ul>
 
          <div className="guidance-tip">
            <strong>Good to know</strong>
            <p>
              Don't rewrite or clean up the message first. The original
              wording helps identify what is actually clear.
            </p>
          </div>
        </aside>
      </div>
 
      {showSuccess && result && (
        <div className="success-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="analysis-success-title">
          <div className="success-modal">
            <button className="modal-close" onClick={() => setShowSuccess(false)} aria-label="Close">×</button>
            <div className="success-check">✓</div>
            <span className="eyebrow">CLARITY AI COMPLETE</span>
            <h2 id="analysis-success-title">Analysis completed successfully!</h2>
            <p>Your request has been reviewed. Your requirements, questions and project brief are ready.</p>
            <div className="success-counts">
              <div><strong>{confirmedCount(result)}</strong><span>Confirmed</span></div>
              <div><strong>{unclearCount(result)}</strong><span>Unclear</span></div>
              <div><strong>{missingCount(result)}</strong><span>Missing</span></div>
            </div>
            <button className="primary-button" onClick={() => { setShowSuccess(false); document.querySelector('.analysis-results')?.scrollIntoView({behavior:'smooth'}); }}>View analysis results ↓</button>
          </div>
        </div>
      )}
 
      {result && (
        <section className="content-section analysis-results">
          <div className="section-heading">
            <span className="eyebrow">CLARITY AI RESULTS</span>
            <h2>Your project, organised.</h2>
            <p>
              Review the analysis below. You can edit the generated brief and
              checklist before using them.
            </p>
          </div>
 
          {result.summary && (
            <div className="guidance-tip">
              <strong>Analysis overview</strong>
              <p>{getText(result.summary)}</p>
            </div>
          )}
 
          <div className="steps-grid">
            <article className="step-card metric-confirmed">
              <span className="step-number">
                {confirmed.length.toString().padStart(2, "0")}
              </span>
              <h3>Confirmed</h3>
              <p>Requirements supported by the original request.</p>
            </article>
 
            <article className="step-card metric-unclear">
              <span className="step-number">
                {unclear.length.toString().padStart(2, "0")}
              </span>
              <h3>Unclear</h3>
              <p>Requirements that need further clarification.</p>
            </article>
 
            <article className="step-card metric-missing">
              <span className="step-number">
                {missing.length.toString().padStart(2, "0")}
              </span>
              <h3>Missing</h3>
              <p>Important details not specified in the request.</p>
            </article>
          </div>
 
          <section className="content-section">
            <div className="section-heading">
              <span className="eyebrow">01 · CONFIRMED REQUIREMENTS</span>
              <h2>What is already clear?</h2>
              <p>
                These items should be supported by evidence from the
                original request.
              </p>
            </div>
 
            {confirmed.length > 0 ? (
              <div className="steps-grid confirmed-grid">
                {confirmed.map((item, index) => (
                  <div key={index}>{renderEvidence(item)}</div>
                ))}
              </div>
            ) : (
              <p>No confirmed requirements were returned.</p>
            )}
          </section>
 
          <section className="content-section">
            <div className="section-heading">
              <span className="eyebrow">02 · UNCLEAR REQUIREMENTS</span>
              <h2>What needs clarification?</h2>
            </div>
 
            {unclear.length > 0 ? (
              <div className="steps-grid unclear-grid">
                {unclear.map((item, index) => (
                  <div key={index}>{renderEvidence(item)}</div>
                ))}
              </div>
            ) : (
              <p>No unclear requirements were returned.</p>
            )}
          </section>
 
          <section className="content-section">
            <div className="section-heading">
              <span className="eyebrow">03 · MISSING INFORMATION</span>
              <h2>What has not been specified?</h2>
              <p>
                Missing information is not automatically assumed or treated
                as rejected.
              </p>
            </div>
 
            {missing.length > 0 ? (
              <div className="steps-grid missing-grid">
                {missing.map((item, index) => (
                  <div key={index}>{renderEvidence(item)}</div>
                ))}
              </div>
            ) : (
              <p>No missing information was returned.</p>
            )}
          </section>
 
          {contradictions.length > 0 && (
            <section className="content-section">
              <div className="section-heading">
                <span className="eyebrow">04 · CONTRADICTIONS</span>
                <h2>Requirements that may conflict.</h2>
              </div>
 
              <div className="steps-grid">
                {contradictions.map((item, index) => (
                  <div key={index}>{renderEvidence(item)}</div>
                ))}
              </div>
            </section>
          )}
 
          <section className="content-section">
            <div className="section-heading">
              <span className="eyebrow">05 · CLARIFICATION QUESTIONS</span>
              <h2>Ask before the work begins.</h2>
              <p>
                Use these questions to resolve uncertainty with the client.
              </p>
            </div>
 
            {questions.length > 0 ? (
              <div className="steps-grid">
                {questions.map((item, index) => (
                  <article className="step-card" key={index}>
                    <span className="step-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p>{getText(item)}</p>
                  </article>
                ))}
              </div>
            ) : (
              <p>No clarification questions were returned.</p>
            )}
 
            {questions.length > 0 && (
              <button
                className="primary-button"
                onClick={() =>
                  copyText(
                    questions.map(getText).join("\n"),
                    "questions"
                  )
                }
              >
                {copied === "questions"
                  ? "Copied!"
                  : "Copy All Questions"}{" "}
                ↗
              </button>
            )}
          </section>

          <section className="content-section calendar-suggestions-section">
            <div className="section-heading">
              <span className="eyebrow">06 · PROJECT CALENDAR</span>
              <h2>Keep important dates on track.</h2>
              <p>Review dates mentioned by the client, or add your own private reminder when no date was provided.</p>
            </div>
            {calendarSuggestions.length ? (
              <div className="steps-grid">
                {calendarSuggestions.map((item, index) => {
                  const key = `${item.title}-${index}`;
                  const hasDate = Boolean(item.date);
                  return <article className="step-card" key={key}>
                    <span className="eyebrow">{item.source === "client" ? "CLIENT-MENTIONED DATE" : "YOUR INTERNAL REMINDER"}</span>
                    <h3>{item.title}</h3>
                    <p>{item.evidence || item.reason || "Suggested project calendar item."}</p>
                    {hasDate ? <>
                      <p><strong>Date:</strong> {item.date}</p>
                      <p><strong>Time:</strong> {item.time || "Not specified by the client"} {item.time ? "" : "(calendar saves 10:00 because the current backend requires a time)"}</p>
                      <p><strong>Type:</strong> {item.category || "Deadline"}</p>
                      <button className="primary-button" disabled={calendarSaved[key] || calendarSaving[key]} onClick={() => saveCalendarSuggestion(item,index)}>
                        {calendarSaved[key] ? "Added to calendar ✓" : calendarSaving[key] ? "Saving..." : "Add to Calendar ↗"}
                      </button>
                    </> : <>
                      <p><strong>No exact date was provided.</strong> Choose a date for your own reminder.</p>
                      <LargeDatePicker label={`Choose date for ${item.title}`} value={manualReminderDate} onChange={setManualReminderDate} />
                      <button className="primary-button" disabled={!manualReminderDate || calendarSaved[key] || calendarSaving[key]} onClick={()=>saveCalendarSuggestion({...item,source:"freelancer"},index,manualReminderDate)}>
                        {calendarSaved[key] ? "Added to calendar ✓" : calendarSaving[key] ? "Saving..." : "Add my reminder ↗"}
                      </button>
                    </>}
                  </article>;
                })}
              </div>
            ) : <article className="step-card">
              <h3>No specific dates detected</h3>
              <p>Add your own internal project reminder.</p>
              <LargeDatePicker label="Choose your project reminder date" value={manualReminderDate} onChange={setManualReminderDate} />
              <button className="primary-button" disabled={!manualReminderDate || calendarSaved.manual || calendarSaving.manual} onClick={()=>saveCalendarSuggestion({title:"Project reminder",time:"10:00",category:"Reminder",source:"freelancer",evidence:"Added manually by freelancer"},"manual",manualReminderDate)}>
                {calendarSaved.manual ? "Added to calendar ✓" : calendarSaving.manual ? "Saving..." : "Add my reminder ↗"}
              </button>
            </article>}
            {calendarMessage && <p className="privacy-note" role="status">{calendarMessage}</p>}
          </section>

          <section className="content-section">
            <div className="section-heading">
              <span className="eyebrow">07 · DELIVERABLES CHECKLIST</span>
              <h2>Turn requirements into action.</h2>
              <p>Tick items as they are completed.</p>
            </div>
 
            {deliverables.length > 0 ? (
              <div className="brief-panel">
                {deliverables.map((item, index) => (
                  <label
                    key={index}
                    className="deliverable-row"
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "12px",
                      padding: "14px 0",
                      borderBottom: "1px solid rgba(0,0,0,0.08)",
                      cursor: "pointer",
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(checkedItems[index])}
                      onChange={() => toggleDeliverable(index)}
                    />
                    <span
                      style={{
                        textDecoration: checkedItems[index]
                          ? "line-through"
                          : "none",
                        opacity: checkedItems[index] ? 0.6 : 1,
                      }}
                    >
                      {getText(item)}
                    </span>
                  </label>
                ))}
 
                <p>
                  {Object.values(checkedItems).filter(Boolean).length} of{" "}
                  {deliverables.length} completed
                </p>
 
                <button
                  className="primary-button"
                  onClick={() =>
                    copyText(
                      deliverables
                        .map(
                          (item, index) =>
                            `${checkedItems[index] ? "[x]" : "[ ]"} ${getText(item)}`
                        )
                        .join("\n"),
                      "checklist"
                    )
                  }
                >
                  {copied === "checklist"
                    ? "Copied!"
                    : "Copy deliverables checklist"}{" "}
                  ↗
                </button>
              </div>
            ) : (
              <p>No deliverables were returned.</p>
            )}
          </section>
 
          <section className="content-section">
            <div className="section-heading">
              <span className="eyebrow">08 · EDITABLE PROJECT BRIEF</span>
              <h2>Your first project brief.</h2>
              <p>
                Review and edit these fields before sharing the brief.
              </p>
            </div>
 
            <div className="brief-panel">
              {Object.keys(brief).length > 0 ? (
                <>
                  {Object.entries(brief).map(([field, value]) => {
                    const fieldLabel = field
                      .replaceAll("_", " ")
                      .replace(/\b\w/g, (letter) => letter.toUpperCase());
 
                    const fieldValue =
                      typeof value === "string"
                        ? value
                        : JSON.stringify(value, null, 2);
 
                    return (
                      <div
                        key={field}
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "8px",
                          marginBottom: "20px",
                        }}
                      >
                        <label htmlFor={`brief-${field}`}>
                          {fieldLabel}
                        </label>
 
                        <textarea
                          id={`brief-${field}`}
                          value={fieldValue}
                          onChange={(event) =>
                            updateBrief(field, event.target.value)
                          }
                          rows={Math.min(
                            8,
                            Math.max(3, fieldValue.split("\n").length + 1)
                          )}
                        />
                      </div>
                    );
                  })}
 
                  <button className="primary-button" onClick={copyBrief}>
                    {copied === "brief" ? "Copied!" : "Copy edited project brief"}{" "}
                    ↗
                  </button>
                  <div className="brief-approval-actions" style={{display:"flex",flexWrap:"wrap",gap:"12px",marginTop:"18px"}}>
                    <button className="primary-button" type="button" disabled={briefSaving} onClick={() => saveBriefDecision("approved")}>{briefSaving ? "Saving..." : "Save & approve brief ✓"}</button>
                    <button className="text-button" type="button" disabled={briefSaving} onClick={() => saveBriefDecision("changes_requested")}>Save · changes requested</button>
                  </div>
                  {approvalMessage && <p className="privacy-note" role="status">{approvalMessage}</p>}
                  {result.approval?.status && <p className="muted-copy">Current brief status: <strong>{result.approval.status.replaceAll("_", " ")}</strong></p>}
                  {getArray(result.revision_history).length > 0 && <div className="revision-history"><h3>Change history</h3>{result.revision_history.map((entry,index)=><article key={index}><strong>{entry.type === "brief_edited" ? "Brief edited" : entry.type === "client_answers_added" ? "Client answers added" : "Approval updated"}</strong><span>{entry.created_at ? new Date(entry.created_at).toLocaleString() : "Saved update"}</span>{entry.changes && <ul>{Object.entries(entry.changes).map(([field,change])=><li key={field}>{field.replaceAll("_"," ")}: updated</li>)}</ul>}</article>)}</div>}
                </>
              ) : (
                <p>
                  The analysis did not return an editable project brief.
                </p>
              )}
            </div>
          </section>
 
          <div className="closing-cta">
            <div>
              <span className="eyebrow">READY FOR ANOTHER REQUEST?</span>
              <h2>Start with <em>clarity.</em></h2>
              <p>Analyse another project request whenever you're ready.</p>
            </div>
 
            <button
              className="primary-button"
              onClick={() => {
                setRequest("");
                setResult(null);
                setBrief({});
                setError("");
                setCheckedItems({});
                setCopied("");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              Analyse another request ↗
            </button>
          </div>
        </section>
      )}
 
      {!result && (
        <section className="content-section">
          <div className="section-heading">
            <span className="eyebrow">WHAT CLARITY AI CHECKS</span>
            <h2>Every detail has a place.</h2>
          </div>
 
          <div className="steps-grid">
            <article className="step-card">
              <span className="step-number">01</span>
              <h3>Confirmed</h3>
              <p>
                Requirements explicitly supported by the original request,
                with source evidence.
              </p>
            </article>
 
            <article className="step-card">
              <span className="step-number">02</span>
              <h3>Unclear</h3>
              <p>
                Vague or ambiguous wording that needs clarification before
                work begins.
              </p>
            </article>
 
            <article className="step-card">
              <span className="step-number">03</span>
              <h3>Missing</h3>
              <p>
                Important project decisions that the original request does
                not answer yet.
              </p>
            </article>
          </div>
        </section>
      )}
    </main>
  );
}
 
 
const EVENT_COLORS = { Deadline: "#252525", Milestone: "#79df50", Meeting: "#aaa99e", Reminder: "#5caf39" };
function CalendarPage() {
  const [events, setEvents] = useState([]);
  const [loadError, setLoadError] = useState("");
  useEffect(() => {
    fetch(`${API_BASE}/events`, { headers: authHeaders() })
      .then(async r => { const d = await r.json(); if (!r.ok) throw new Error(d.detail || "Could not load events"); return d; })
      .then(setEvents).catch(e => setLoadError(e.message));
  }, []);
  const [month, setMonth] = useState(() => new Date().getMonth());
  const [year, setYear] = useState(() => new Date().getFullYear());
  const [selected, setSelected] = useState(getLocalDate());
  const [form, setForm] = useState({title:"", date:getLocalDate(), time:"10:00", category:"Deadline", notes:""});
  const [editing, setEditing] = useState(null);

  const first = new Date(year, month, 1).getDay();
  const days = new Date(year, month + 1, 0).getDate();
  const cells = [...Array(first).fill(null), ...Array.from({length:days},(_,i)=>i+1)];
  const selectedEvents = events.filter(e => e.date === selected).sort((a,b)=>(a.time || "").localeCompare(b.time || ""));
  async function saveEvent(e) {
    e.preventDefault(); if (!form.title.trim()) return; if (!form.date) { setLoadError("Please choose an event date."); return; }
    try {
      const response = await fetch(editing === null ? `${API_BASE}/events` : `${API_BASE}/events/${editing}`, {
        method: editing === null ? "POST" : "PUT",
        headers: { "Content-Type": "application/json", ...authHeaders() },
        body: JSON.stringify(form)
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.detail || "Could not save event");
      setEvents(old => editing === null ? [...old, data] : old.map(x => x.id === editing ? data : x));
      setForm({title:"",date:selected,time:"10:00",category:"Deadline",notes:""}); setEditing(null);
    } catch (error) { setLoadError(error.message); }
  }
  async function deleteEvent(id) {
    try {
      const response = await fetch(`${API_BASE}/events/${id}`, { method:"DELETE", headers:authHeaders() });
      if (!response.ok) throw new Error("Could not delete event");
      setEvents(old => old.filter(x => x.id !== id));
    } catch (error) { setLoadError(error.message); }
  }
  function changeMonth(delta) { const d = new Date(year,month+delta,1); setMonth(d.getMonth()); setYear(d.getFullYear()); }
  return <main className="inner-page section-wrap module-page"><div className="inner-heading"><span className="eyebrow">MODULE 02 · BASIC MVP</span><h1>Plan every <em>commitment.</em></h1><p>A practical project calendar for deadlines, milestones, meetings and reminders.</p></div>
    {loadError && <p className="error-message" role="alert">{loadError}</p>}<div className="calendar-layout"><section className="brief-panel calendar-panel"><div className="calendar-top"><div><span className="eyebrow">PROJECT CALENDAR</span><h2>{new Date(year,month).toLocaleString("en-IN",{month:"long",year:"numeric"})}</h2></div><div className="calendar-controls"><button className="text-button" onClick={()=>changeMonth(-1)}>←</button><button className="text-button" onClick={()=>{const today=getLocalDate();setMonth(new Date().getMonth());setYear(new Date().getFullYear());setSelected(today);setForm(f=>({...f,date:today}));}}>Today</button><button className="text-button" onClick={()=>changeMonth(1)}>→</button></div></div>
      <div className="calendar-grid">{["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(d=><div className="calendar-weekday" key={d}>{d}</div>)}{cells.map((day,i)=>{const date=day?`${year}-${String(month+1).padStart(2,"0")}-${String(day).padStart(2,"0")}`:""; const dayEvents=events.filter(e=>e.date===date); return <button key={i} disabled={!day} className={`calendar-day ${selected===date?"selected":""}`} onClick={()=>{setSelected(date);setForm(f=>({...f,date}));}}><span>{day||""}</span><div className="calendar-dots">{dayEvents.slice(0,3).map(e=><i key={e.id} style={{background:EVENT_COLORS[e.category]||"#79df50"}} />)}</div></button>;})}</div>
      <div className="calendar-legend">{Object.entries(EVENT_COLORS).map(([name,color])=><span key={name}><i style={{background:color}}/>{name}</span>)}</div>
      <div className="selected-events"><h3>Events · {selected}</h3>{selectedEvents.length?selectedEvents.map(e=><article className="event-row" key={e.id}><i style={{background:EVENT_COLORS[e.category]}}/><div><strong>{e.title}</strong><p>{(e.time || "Time not specified")} · {e.category}{e.notes?` · ${e.notes}`:""}</p></div><button onClick={()=>{setForm(e);setEditing(e.id);}}>Edit</button><button onClick={()=>deleteEvent(e.id)}>Delete</button></article>):<p className="muted-copy">No events for this date yet. Add one using the form.</p>}</div>
    </section><aside className="brief-panel event-form-panel"><span className="eyebrow">{editing===null?"ADD TO CALENDAR":"EDIT EVENT"}</span><h2>{editing===null?"Create an event":"Update event"}</h2><form onSubmit={saveEvent}><label>Event title<input required value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="e.g. Website design review"/></label><label>Date<LargeDatePicker label="Choose event date" value={form.date} onChange={date=>setForm({...form,date})}/></label><label>Time<LargeTimePicker value={form.time} onChange={time=>setForm({...form,time})}/></label><label>Event type<LargeCategoryPicker value={form.category} onChange={category=>setForm({...form,category})} options={Object.keys(EVENT_COLORS)}/></label><label>Notes<textarea rows="3" value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} placeholder="Optional details"/></label><button className="primary-button" type="submit">{editing===null?"Save event":"Update event"}</button>{editing!==null&&<button className="text-button" type="button" onClick={()=>{setEditing(null);setForm({title:"",date:selected,time:"10:00",category:"Deadline",notes:""});}}>Cancel edit</button>}</form></aside></div>
    <section className="content-section"><div className="section-heading"><span className="eyebrow">UPCOMING COMMITMENTS</span><h2>What's coming up?</h2></div><div className="steps-grid">{events.filter(e=>e.date>=getLocalDate()).sort((a,b)=>(a.date+(a.time || "")).localeCompare(b.date+(b.time || ""))).slice(0,3).map(e=><article className="step-card" key={e.id}><span className="step-number">{e.date}</span><h3>{e.title}</h3><p>{(e.time || "Time not specified")} · {e.category}</p></article>)}</div></section>
  </main>;
}
function ScopePage() { const [original,setOriginal]=useState(""); const [updated,setUpdated]=useState(""); const [compared,setCompared]=useState(false); const originalLines=original.split(/[\n.;]+/).map(x=>x.trim()).filter(Boolean); const newLines=updated.split(/[\n.;]+/).map(x=>x.trim()).filter(Boolean); const additions=newLines.filter(x=>!originalLines.some(o=>o.toLowerCase()===x.toLowerCase())); return <main className="inner-page section-wrap module-page"><div className="inner-heading"><span className="eyebrow">MODULE 03 · SCOPE MANAGEMENT</span><h1>Keep the project <em>in scope.</em></h1><p>Compare the approved scope with a new client request before accepting additional work.</p></div><div className="scope-grid"><section className="brief-panel"><label>Original approved scope</label><textarea value={original} onChange={e=>{setOriginal(e.target.value);setCompared(false);}} placeholder="Paste the approved project scope..."/><label>New client request</label><textarea value={updated} onChange={e=>{setUpdated(e.target.value);setCompared(false);}} placeholder="Paste the new request or changes..."/><button className="primary-button" disabled={!original.trim()||!updated.trim()} onClick={()=>setCompared(true)}>Compare scope ↗</button></section><aside className="guidance-panel"><span className="guidance-icon">✓</span><h3>Human-reviewed changes</h3><p>ScopeGuard highlights text that appears in the new request but not in the original scope. Review each item before treating it as a confirmed scope change.</p></aside></div>{compared&&<section className="content-section"><div className="section-heading"><span className="eyebrow">COMPARISON RESULTS</span><h2>Potential scope changes</h2><p>{additions.length} new or changed item(s) found by a simple text comparison.</p></div>{additions.length?additions.map((x,i)=><article className="step-card scope-change" key={i}><span className="step-number">POTENTIAL CHANGE</span><h3>{x}</h3><p>Not found as an exact match in the approved scope. Confirm with the client before accepting.</p></article>):<article className="step-card"><h3>No new text items detected</h3><p>The new request contains no additional line-level items compared with the original scope.</p></article>}</section>}</main>; }
function ConnectPage() { const [comments,setComments]=useState(()=>{try{return JSON.parse(localStorage.getItem("claritysync-comments")||"[]")}catch{return[]}}); const [draft,setDraft]=useState(""); const [status,setStatus]=useState("Pending review"); useEffect(()=>localStorage.setItem("claritysync-comments",JSON.stringify(comments)),[comments]); return <main className="inner-page section-wrap module-page"><div className="inner-heading"><span className="eyebrow">MODULE 04 · COLLABORATION</span><h1>Get on the same <em>page.</em></h1><p>A lightweight review space for project discussions and mutual decisions.</p></div><div className="connect-grid"><section className="brief-panel"><span className="eyebrow">PROJECT REVIEW</span><h2>Brief approval</h2><p>Review the current project brief with your client or freelancer.</p><div className="approval-status"><strong>{status}</strong><span>Local prototype · this browser only</span></div><div className="hero-actions"><button className="primary-button" onClick={()=>setStatus("Approved")}>Approve brief</button><button className="text-button" onClick={()=>setStatus("Changes requested")}>Request changes</button></div></section><section className="brief-panel"><span className="eyebrow">DISCUSSION</span><h2>Project comments</h2><div className="comment-list">{comments.length?comments.map((c,i)=><article key={i}><p>{c}</p><span>Project discussion</span></article>):<p className="muted-copy">No comments yet. Start the discussion.</p>}</div><form onSubmit={e=>{e.preventDefault();if(draft.trim()){setComments(old=>[...old,draft.trim()]);setDraft("");}}}><label htmlFor="comment-draft">Add a comment</label><textarea id="comment-draft" rows="3" value={draft} onChange={e=>setDraft(e.target.value)} placeholder="Write a question or project update..."/><button className="primary-button" type="submit" disabled={!draft.trim()}>Post comment</button></form></section></div></main>; }
function PulsePage() { const [tasks,setTasks]=useState(()=>{try{return JSON.parse(localStorage.getItem("claritysync-tasks")||"[]")}catch{return[]}}); const [task,setTask]=useState(""); useEffect(()=>localStorage.setItem("claritysync-tasks",JSON.stringify(tasks)),[tasks]); const done=tasks.filter(t=>t.done).length; const percent=tasks.length?Math.round(done/tasks.length*100):0; const upcoming=(()=>{try{return JSON.parse(localStorage.getItem("claritysync-events")||"[]")}catch{return[]}})(); return <main className="inner-page section-wrap module-page"><div className="inner-heading"><span className="eyebrow">MODULE 05 · PROJECT MONITORING</span><h1>See progress with <em>clarity.</em></h1><p>A simple overview of deliverables, completed work and upcoming commitments.</p></div><div className="pulse-metrics"><article className="step-card"><span className="step-number">{tasks.length}</span><h3>Total tasks</h3></article><article className="step-card"><span className="step-number">{done}</span><h3>Completed</h3></article><article className="step-card"><span className="step-number">{tasks.length-done}</span><h3>Pending</h3></article></div><section className="brief-panel pulse-panel"><div className="pulse-progress-head"><h2>Project completion</h2><strong>{percent}%</strong></div><div className="pulse-track"><span style={{width:`${percent}%`}}/></div><form className="task-add" onSubmit={e=>{e.preventDefault();if(task.trim()){setTasks(old=>[...old,{id:Date.now(),title:task.trim(),done:false}]);setTask("");}}}><input value={task} onChange={e=>setTask(e.target.value)} placeholder="Add a deliverable or task..."/><button className="primary-button" disabled={!task.trim()}>Add task</button></form><div className="pulse-task-list">{tasks.map(t=><label key={t.id}><input type="checkbox" checked={t.done} onChange={()=>setTasks(old=>old.map(x=>x.id===t.id?{...x,done:!x.done}:x))}/><span className={t.done?"task-done":""}>{t.title}</span><button type="button" onClick={()=>setTasks(old=>old.filter(x=>x.id!==t.id))}>Remove</button></label>)}</div></section><section className="content-section"><div className="section-heading"><span className="eyebrow">CALENDAR CONNECTION</span><h2>Upcoming commitments</h2></div>{upcoming.length?upcoming.slice().sort((a,b)=>a.date.localeCompare(b.date)).slice(0,4).map(e=><article className="event-row" key={e.id}><i style={{background:EVENT_COLORS[e.category]||"#79df50"}}/><div><strong>{e.title}</strong><p>{e.date} · {e.time}</p></div></article>):<p className="muted-copy">Add events in SyncCalendar to see upcoming commitments here.</p>}</section></main>; }
 
 
function AboutPage({ setPage }) {
  return (
    <main className="inner-page section-wrap about-page">
      <section className="about-intro">
        <div><span className="eyebrow">ABOUT CLARITYSYNC</span><h1>Better conversations. <em>Clearer projects.</em></h1>
          <p>ClaritySync is a project communication intelligence platform that helps freelancers turn client messages into structured requirements, useful questions and an actionable project brief.</p>
          <button className="primary-button" onClick={() => setPage("brief")}>Get started ↗</button>
        </div>
        <article className="founder-card"><span className="eyebrow">OUR BELIEF</span><h3>Good projects should not depend on guesswork.</h3><p>Before a freelancer starts creating, the expectations, uncertainties and next steps should be visible and understood.</p></article>
      </section>
      <section className="about-block"><span className="eyebrow">OUR STORY</span><h2>Why we built ClaritySync</h2>
        <p>Project requests often arrive through emails and chats. They can be rushed, incomplete or full of phrases that mean different things to different people. Freelancers then have to interpret expectations, chase missing details and risk discovering misunderstandings after work has already started.</p>
        <p>ClaritySync was created to make that first stage more structured. It keeps the client's original message visible, checks what is supported, highlights what needs clarification and turns the findings into a brief that a freelancer can review and edit.</p>
      </section>
      <section className="about-block"><span className="eyebrow">THE PROBLEM WE SOLVE</span><h2>Unclear instructions should not become costly surprises.</h2><div className="belief-grid">
        <article><span>01</span><h3>Missing details</h3><p>Important information about scope, assets, deadlines or approval may not be included in the first request.</p></article>
        <article><span>02</span><h3>Different interpretations</h3><p>Words like “modern”, “quick” or “high quality” can mean different things without a shared definition.</p></article>
        <article><span>03</span><h3>Untracked decisions</h3><p>Questions, deliverables and dates can become scattered across multiple conversations.</p></article>
      </div></section>
      <section className="about-block"><span className="eyebrow">OUR MISSION & VISION</span><div className="belief-grid">
        <article><span>OUR MISSION</span><h3>Make project expectations easier to understand.</h3><p>Help freelancers identify gaps, ask better questions and organise commitments before work begins.</p></article>
        <article><span>OUR VISION</span><h3>A clearer start for every collaboration.</h3><p>Build a working culture where scope, responsibilities and next steps are discussed openly and understood.</p></article>
        <article><span>OUR APPROACH</span><h3>AI assistance with human review.</h3><p>Freelancers review and edit suggestions rather than treating AI output as automatic approval.</p></article>
      </div></section>
      <section className="about-block"><span className="eyebrow">HOW WE HELP FREELANCERS</span><h2>From client message to an organised workspace.</h2><div className="steps-grid">{steps.map(([n,t,d])=><article className="step-card" key={n}><span className="step-number">{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div></section>
      <section className="about-block"><span className="eyebrow">OUR CORE VALUES</span><div className="belief-grid">
        <article><span>01</span><h3>Clarity</h3><p>Make requirements and uncertainties visible instead of hiding assumptions.</p></article>
        <article><span>02</span><h3>Transparency</h3><p>Keep findings connected to the original request and distinguish facts from open questions.</p></article>
        <article><span>03</span><h3>Accountability</h3><p>Let freelancers review, edit and confirm project information before acting on it.</p></article>
      </div></section>
      <section className="about-tech"><div><span className="eyebrow">LET'S CONNECT</span><h2>Have a question or want to follow the project?</h2><p>Explore the project and connect through our professional channels.</p></div>
        <div className="tech-list"><div><span>GitHub</span><strong><a href={GITHUB} target="_blank" rel="noreferrer">View project ↗</a></strong></div><div><span>LinkedIn</span><strong><a href={LINKEDIN} target="_blank" rel="noreferrer">Connect ↗</a></strong></div><div><span>Platform</span><strong>ClaritySync · CodePulse Hackathon</strong></div></div>
      </section>
      <section className="closing-cta"><div><span className="eyebrow">READY TO BEGIN?</span><h2>Every project begins with <em>clarity.</em></h2><p>Bring your next client request into a clearer workspace.</p></div><button className="primary-button" onClick={() => setPage("brief")}>Get started ↗</button></section>
    </main>
  );
}

function AuthPage({ mode, setMode, onAuthenticated }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const isSignup = mode === "signup";

  async function submit(event) {
    event.preventDefault(); setLoading(true); setError("");
    try {
      const response = await fetch(`${API_BASE}/auth/${isSignup ? "register" : "login"}`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(isSignup ? { full_name: fullName.trim(), email: email.trim(), password, role: "freelancer" } : { email: email.trim(), password }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.detail || "We couldn't complete your request. Please try again.");
      if (!data.access_token || !data.user) throw new Error("The server response was incomplete. Please try again.");
      sessionStorage.setItem("claritysync-access-token", data.access_token);
      onAuthenticated(data.user);
    } catch (err) {
      setError(err.message === "Failed to fetch" ? "Cannot connect to ClaritySync. Make sure the backend is running on port 8000." : err.message);
    } finally { setLoading(false); }
  }

  return <main className="auth-page"><section className="auth-card">
    <div className="auth-brand"><span className="brand-mark">C</span> ClaritySync</div>
    <span className="eyebrow">{isSignup ? "CREATE YOUR FREELANCER ACCOUNT" : "WELCOME BACK"}</span>
    <h1>{isSignup ? <>Start with <em>clarity.</em></> : <>Welcome <em>back.</em></>}</h1>
    <p className="auth-intro">{isSignup ? "Create your private workspace to analyse client requests, organise briefs and manage project commitments." : "Log in to access your private project workspace, saved analyses and calendar."}</p>
    <form className="auth-form" onSubmit={submit}>
      {isSignup && <label>Full name<input autoComplete="name" required minLength="2" maxLength="150" value={fullName} onChange={e=>setFullName(e.target.value)} placeholder="Your full name"/></label>}
      <label>Email address<input type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label>
      <label>Password<input type="password" autoComplete={isSignup ? "new-password" : "current-password"} required minLength={isSignup ? 8 : undefined} maxLength={72} value={password} onChange={e=>setPassword(e.target.value)} placeholder={isSignup ? "At least 8 characters" : "Enter your password"}/></label>
      {error && <p className="auth-error" role="alert">{error}</p>}
      <button className="primary-button auth-submit" type="submit" disabled={loading}>{loading ? "Please wait..." : isSignup ? "Create freelancer account ↗" : "Log in to your workspace ↗"}</button>
    </form>
    <p className="auth-switch">{isSignup ? "Already have an account?" : "New to ClaritySync?"}<button className="text-button" onClick={()=>{setError("");setMode(isSignup ? "login" : "signup");}}>{isSignup ? "Log in" : "Create account"}</button></p>
    <p className="auth-footnote">Your workspace is private. Only your account can access its saved analyses and calendar events.</p>
  </section></main>;
}

function DashboardPage({ setPage, user }) {
  const [analysis, setAnalysis] = useState(null);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(Boolean(user));
  useEffect(() => {
    if (!user) { setAnalysis(null); setEvents([]); setLoading(false); return; }
    let active = true;
    Promise.all([
      fetch(`${API_BASE}/analyses/latest`, {headers:authHeaders()}).then(async r => {
        if (r.status === 404) return null;
        const d = await r.json(); if (!r.ok) throw new Error(d.detail || "Could not load analysis"); return d;
      }),
      fetch(`${API_BASE}/events`, {headers:authHeaders()}).then(async r => {
        const d = await r.json(); if (!r.ok) throw new Error(d.detail || "Could not load events"); return d;
      })
    ]).then(([a,e]) => { if(active){setAnalysis(a);setEvents(e);} })
      .catch(err => console.error("Dashboard data:",err))
      .finally(()=>{if(active)setLoading(false);});
    return ()=>{active=false;};
  }, [user?.user_id]);
  const today = getLocalDate();
  const upcoming = events.filter(e=>e.date>=today).sort((a,b)=>(a.date+(a.time || "")).localeCompare(b.date+(b.time || ""))).slice(0,4);
  if (!user) return <HomePage setPage={setPage} />;
  return <main className="inner-page section-wrap module-page dashboard-page">
    <div className="inner-heading"><span className="eyebrow">YOUR CLARITY WORKSPACE</span><h1>Your projects, <em>at a glance.</em></h1><p>A private overview of your analyses and upcoming commitments.</p></div>
    <div className="dashboard-welcome"><div><h2 className="dashboard-brand-quote">“Every project begins with <em>clarity.</em>”</h2><p>Your account's personal project workspace.</p></div><button className="primary-button" onClick={()=>setPage("brief")}>Analyse a request ↗</button></div>
    <section className="dashboard-stats">
      <article className="dashboard-stat"><span className="eyebrow">LATEST ANALYSIS</span><strong>{loading?"…":analysis?"1":"0"}</strong><p>{analysis?"Saved to your account":"No analysis yet"}</p></article>
      <article className="dashboard-stat"><span className="eyebrow">UPCOMING EVENTS</span><strong>{loading?"…":upcoming.length}</strong><p>Saved in your account</p></article>
      <article className="dashboard-stat"><span className="eyebrow">CONFIRMED ITEMS</span><strong>{analysis?.confirmed?.length ?? "—"}</strong><p>From your latest analysis</p></article>
      <article className="dashboard-stat"><span className="eyebrow">OPEN QUESTIONS</span><strong>{analysis?.clarification_questions?.length ?? "—"}</strong><p>To clarify with your client</p></article>
    </section>
    <div className="dashboard-content-grid">
      <section className="brief-panel"><span className="eyebrow">RECENT ACTIVITY</span><h2>Latest project analysis</h2>{analysis?<><h3>{analysis.project_title||"Project analysis"}</h3><p>{analysis.overview||"Your saved project analysis."}</p><div className="dashboard-pills"><span>{analysis.confirmed?.length||0} Confirmed</span><span>{analysis.unclear?.length||0} Unclear</span><span>{analysis.missing?.length||0} Missing</span></div></>:<p>No analysis saved yet. Start by analysing your first client request.</p>}<button className="text-button" onClick={()=>setPage("brief")}>{analysis?"Analyse another request ↗":"Create your first brief ↗"}</button></section>
      <section className="brief-panel"><span className="eyebrow">UP NEXT</span><h2>Upcoming commitments</h2>{upcoming.length?upcoming.map(e=><article className="event-row" key={e.id}><div><strong>{e.title}</strong><p>{e.date} · {e.time}</p></div></article>):<p>No upcoming events. Add one to your calendar.</p>}<button className="text-button" onClick={()=>setPage("calendar")}>Open calendar ↗</button></section>
    </div>
  </main>;
}

function ClientQuestionPage({ token }) {
  const [project, setProject] = useState(null);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const getQuestionText = value => typeof value === "string" ? value : (value?.question || value?.text || value?.description || JSON.stringify(value));
  useEffect(() => {
    fetch(`${API_BASE}/client/${token}`).then(async response => { const data = await response.json(); if (!response.ok) throw new Error(data.detail || "This link is unavailable."); setProject(data); })
      .catch(err => setError(err.message)).finally(() => setLoading(false));
  }, [token]);
  async function submit(e) {
    e.preventDefault();
    const questions = Array.isArray(project?.questions) ? project.questions : [];
    const payload = questions.map((q, i) => ({ question: getQuestionText(q), answer: (answers[i] || "").trim() })).filter(x => x.answer);
    if (!payload.length) { setError("Please answer at least one question before submitting."); return; }
    setSaving(true); setError("");
    try { const response = await fetch(`${API_BASE}/client/${token}/answers`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ answers: payload }) }); const data = await response.json().catch(() => ({})); if (!response.ok) throw new Error(data.detail || "Could not submit your answers."); setMessage(data.message || "Your answers have been submitted."); }
    catch (err) { setError(err.message); } finally { setSaving(false); }
  }
  return <main className="inner-page section-wrap module-page"><div className="inner-heading"><span className="eyebrow">CLARITYSYNC · CLIENT RESPONSE</span><h1>Let's clarify your <em>project.</em></h1><p>{project?.project_title || "Project clarification"}</p><p>Please answer the questions below so the project requirements are clear to everyone.</p></div>{loading ? <div className="brief-panel">Loading your questions...</div> : error && !project ? <div className="brief-panel" role="alert">{error}</div> : message ? <div className="brief-panel"><span className="eyebrow">RESPONSE SUBMITTED</span><h2>Thank you for your answers.</h2><p>{message}</p></div> : <form className="brief-panel client-question-form" onSubmit={submit}>{(project?.questions || []).map((q, i) => <div className="client-question-field" key={i}><label htmlFor={`client-q-${i}`}>{i + 1}. {getQuestionText(q)}</label><textarea id={`client-q-${i}`} rows="3" value={answers[i] || ""} onChange={e => setAnswers(old => ({ ...old, [i]: e.target.value }))} placeholder="Type your answer here..." /></div>)}{error && <p className="privacy-note" role="alert">{error}</p>}<button className="primary-button" type="submit" disabled={saving}>{saving ? "Submitting answers..." : "Submit answers ↗"}</button><p className="muted-copy">Your answers will be shared with the freelancer who invited you.</p></form>}</main>;
}

export default function App() {
  const [page, setPage] = useState("home");
  const [authMode, setAuthMode] = useState("login");
  const [showAuth, setShowAuth] = useState(false);
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);
 
  useEffect(() => {
    async function restoreSession() {
      const token = sessionStorage.getItem("claritysync-access-token");
      if (!token) { setAuthReady(true); return; }
      try {
        const response = await fetch(`${API_BASE}/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!response.ok) throw new Error("Session expired");
        const currentUser = await response.json();
        setUser(currentUser);
      } catch {
        sessionStorage.removeItem("claritysync-access-token");
      } finally {
        setAuthReady(true);
      }
    }
    restoreSession();
  }, []);
 
  function navigate(nextPage) {
    const protectedPages = ["brief", "calendar"];
    if (!user && protectedPages.includes(nextPage)) {
      setAuthMode("login");
      setShowAuth(true);
      return;
    }
    setPage(nextPage);
    setShowAuth(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
 
  function openLogin() { setAuthMode("login"); setShowAuth(true); window.scrollTo({ top: 0, behavior: "smooth" }); }
  function openSignup() { setAuthMode("signup"); setShowAuth(true); window.scrollTo({ top: 0, behavior: "smooth" }); }
 
  function handleAuthenticated(authenticatedUser) {
    setUser(authenticatedUser);
    setShowAuth(false);
    setPage("dashboard");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
 
  function handleLogout() {
    sessionStorage.removeItem("claritysync-access-token");
    setUser(null);
    setPage("dashboard");
    setShowAuth(false);
  }
 
  const clientMatch = window.location.pathname.match(/^\/client\/([a-f0-9]+)$/i);
  if (clientMatch) return <div className="app"><div className="page-frame"><ClientQuestionPage token={clientMatch[1]} /></div></div>;

  if (!authReady) {
    return <div className="app"><div className="page-frame auth-loading">Preparing your ClaritySync workspace...</div></div>;
  }
 
  return (
    <div className="app">
      <div className="page-frame">
        <Header
          page={page}
          setPage={navigate}
          user={user}
          onLogout={handleLogout}
          onLogin={openLogin}
          onSignup={openSignup}
        />
 
        {user && (
          <div className="signed-in-banner">
            Signed in as <strong>{user.full_name}</strong> · {user.role === "client" ? "Client workspace" : "Freelancer workspace"}
          </div>
        )}
 
        {showAuth ? (
          <AuthPage mode={authMode} setMode={setAuthMode} onAuthenticated={handleAuthenticated} />
        ) : (
          <>
            {page === "home" && <HomePage setPage={navigate} />}
            {page === "dashboard" && (user ? <DashboardPage setPage={navigate} user={user} /> : <HomePage setPage={navigate} />)}
            {page === "brief" && user && <BriefPage />}
            {page === "calendar" && user && <CalendarPage />}
            {page === "about" && <AboutPage setPage={navigate} />}
          </>
        )}
 
        {!showAuth && (
          <section className="closing-cta section-wrap">
            <div>
              <span className="eyebrow">LET'S STAY CONNECTED</span>
              <h2>Connect with <em>ClaritySync.</em></h2>
              <p>Explore the project, follow the development journey and connect professionally.</p>
            </div>
            <div className="hero-actions">
              <a className="primary-button" href={GITHUB} target="_blank" rel="noreferrer">GitHub ↗</a>
              <a className="primary-button" href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            </div>
          </section>
        )}
        <Footer setPage={navigate} user={user} />
      </div>
    </div>
  );
}
