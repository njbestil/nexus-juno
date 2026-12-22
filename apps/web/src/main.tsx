import { flushSync } from "react-dom";
import React, { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import clsx from "clsx";
import "@fontsource/montserrat/latin-400.css";
import "@fontsource/montserrat/latin-500.css";
import "./style.css";

import "./space/space.css";

import { names, search } from "./search";

import { Space, useScene } from "./space/Space";
function animatePanel(
  panel: HTMLElement,
  rect: DOMRect,
  target: DOMRect,
  restoring: boolean,
) {
  const dx = target.left + target.width / 2 - rect.left - rect.width / 2;
  const dy = target.top + target.height / 2 - rect.top - rect.height / 2;
  return panel.animate(
    [
      { transform: "translate(0,0) rotate(0deg) scale(1)", opacity: 1 },
      {
        transform:
          "translate(" +
          dx * 0.68 +
          "px," +
          dy * 0.68 +
          "px) rotate(-9deg) scale(.48,.32)",
        borderRadius: "45%",
        opacity: 0.92,
        offset: 0.6,
      },
      {
        transform:
          "translate(" + dx + "px," + dy + "px) rotate(-56deg) scale(.025)",
        borderRadius: "50%",
        opacity: 0,
      },
    ],
    {
      duration: 480,
      direction: restoring ? "reverse" : "normal",
      easing: "cubic-bezier(.55,0,.75,1)",
    },
  );
}
function questionKey(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "");
}

const generalPrompts = [
  "Who is Neil Bestil, and where can I find his portfolio and CV?",
  "What is Nexus Juno?",
  "How do the AI agents work together?",
  "What projects is the team working on?",
  "How does the team test a new feature?",
  "What does the Technical Architect do?",
  "How does the team prepare for a release?",
  "What is the B2B Portal project about?",
];

function shuffledIndices(count: number) {
  const order = Array.from({ length: count }, (_, i) => i);
  for (let i = count - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

function App() {
  const { state, send } = useScene();
  const [role, select] = useState(-1),
    [draft, edit] = useState(""),
    [open, show] = useState(false);
  const info = useRef<HTMLDialogElement>(null),
    field = useRef<HTMLInputElement>(null);
  type Reply = {
    answer: string;
    sources: { id: number; path: string; text: string }[];
    missing: string[];
  };
  const [reply, setReply] = useState<Reply>(),
    [pending, wait] = useState(false),
    [error, fail] = useState("");
  const [turns, setTurns] = useState<{ question: string; reply: Reply }[]>([]);
  const [query, ask] = useState("");
  const [suggesting, setSuggesting] = useState(false);
  const [order, setOrder] = useState(() => shuffledIndices(generalPrompts.length));
  function showSuggestions() {
    if (suggesting || pending) return;
    setOrder(shuffledIndices(generalPrompts.length));
    setSuggesting(true);
  }
  const prompts = role < 0
    ? generalPrompts
    : names[role] === "Captain"
      ? ["What is Neil’s professional background?", "Which projects are in Neil’s portfolio?", "Where can I find Neil’s CV?"]
      : [`What does the ${names[role]} do?`, "How do you contribute to a project?", "Which agents do you work with?"];
  const asked = new Set(turns.map(turn => questionKey(turn.question)));
  asked.add(questionKey(query));
  const prioritizeNeil = role < 0 || names[role] === "Captain";
  const profileAsked = [...turns.map(turn => turn.question), query].some(text =>
    /\b(neil|bestil|captain|cv|portfolio|resume)\b/i.test(text),
  );
  const suggestions = order
    .filter(i => i < prompts.length && !(prioritizeNeil && i === 0))
    .map(i => prompts[i])
    .filter(prompt => !asked.has(questionKey(prompt)));
  if (prioritizeNeil && !profileAsked) suggestions.unshift(prompts[0]);
  suggestions.splice(role < 0 ? 4 : 3);
  const log = useRef<HTMLDivElement>(null);
  const request = useRef<AbortController | null>(null);
  const bubble = useRef<HTMLButtonElement>(null);
  const savedScroll = useRef<number | null>(null);
  function closeChat() {
    request.current?.abort();
    request.current = null;
    savedScroll.current = null;
    setTurns([]);
    ask("");
    setReply(undefined);
    fail("");
    wait(false);
    edit("");
    show(false);
    select(-1);
    send({ type: "RETURN_TO_IDLE" });
    field.current?.focus();
    setSuggesting(false);
  }
  const transition = useRef<Animation | null>(null);
  function restore() {
    transition.current?.cancel();
    const origin = bubble.current!.getBoundingClientRect();
    flushSync(() => show(true));
    const panel = log.current!.closest("section")!;
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      transition.current = animatePanel(
        panel,
        panel.getBoundingClientRect(),
        origin,
        true,
      );
    }
    field.current?.focus({ preventScroll: true });
    setSuggesting(false);
  }
  function minimize() {
    transition.current?.cancel();
    const panel = log.current!.closest("section")!;
    savedScroll.current = log.current!.scrollTop;
    const rect = panel.getBoundingClientRect();
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ghost = reduced ? null : (panel.cloneNode(true) as HTMLElement);
    flushSync(() => show(false));
    const icon = bubble.current!;
    icon.focus({ preventScroll: true });
    if (!ghost) return;
    ghost.inert = true;
    ghost.setAttribute("aria-hidden", "true");
    Object.assign(ghost.style, {
      position: "fixed",
      inset: "auto",
      left: rect.left + "px",
      top: rect.top + "px",
      margin: "0",
      width: rect.width + "px",
      height: rect.height + "px",
      zIndex: "10",
      pointerEvents: "none",
    });
    document.body.append(ghost);
    ghost.querySelector(".messages")!.scrollTop = savedScroll.current;
    const target = icon.getBoundingClientRect();
    const flight = animatePanel(ghost, rect, target, false);
    transition.current = flight;
    flight.onfinish = flight.oncancel = () => ghost.remove();
    icon.animate(
      [
        { opacity: 0, scale: ".2" },
        { opacity: 1, scale: "1.13", offset: 0.72 },
        { opacity: 1, scale: "1" },
      ],
      { delay: 380, duration: 240, fill: "backwards" },
    );
  }
  const results = error ? search(query, role) : [];
  React.useLayoutEffect(() => {
    const messages = log.current;
    if (messages && open) {
      if (savedScroll.current !== null) {
        messages.scrollTop = savedScroll.current;
        savedScroll.current = null;
        return;
      }
      const latest = messages.lastElementChild as HTMLElement;
      if (latest) messages.scrollTop = latest.offsetTop - 14;
    }
  }, [open, query, pending]);

  async function submit(question: string) {
    setSuggesting(false);
    savedScroll.current = null;
    const controller = new AbortController();
    request.current = controller;
    const history = reply ? (query + "\n" + reply.answer).slice(0, 3600) : "";
    const match =
      role >= 0
        ? role
        : names.findIndex((n) =>
            question.toLowerCase().includes(n.toLowerCase().split(" /")[0]),
          );
    send({ type: "AI_PROCESSING", agentId: __roles__[match]?.file });
    if (reply)
      setTurns((previous) => [...previous, { question: query, reply }]);
    show(true);
    ask(question);
    edit("");
    wait(true);
    fail("");
    setReply(undefined);
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        signal: controller.signal,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, role: names[role] ?? "", history }),
      });
      if (!res.ok)
        throw Error(
          res.status === 429
            ? "Another question is running. Please retry shortly."
            : "AI unavailable. Showing local role matches.",
        );
      const data = await res.json();
      if (!controller.signal.aborted) setReply(data);
    } catch (e) {
      if (!controller.signal.aborted)
        fail(e instanceof Error ? e.message : "Could not reach the assistant.");
    } finally {
      if (controller.signal.aborted) return;
      request.current = null;
      wait(false);
      send({ type: "AI_RESPONSE_COMPLETE" });
      send(
        role >= 0
          ? { type: "AGENT_FOCUS", agentId: __roles__[role].file }
          : { type: "RETURN_TO_IDLE" },
      );
    }
  }
  function choose(i: number) {
    if (pending) return;
    select(i === role ? -1 : i);
    send(
      i === role
        ? { type: "AGENT_RELEASE" }
        : { type: "AGENT_FOCUS", agentId: __roles__[i].file },
    );
    field.current?.focus();
  }
  return (
    <main className={clsx(open && "reading", pending && "processing")}>
      <div className="brand">
        <svg viewBox="0 0 70 48" aria-hidden="true">
          <defs>
            <radialGradient id="juno-core">
              <stop stopColor="#fffef4" />
              <stop offset=".36" stopColor="#ffdaab" />
              <stop offset="1" stopColor="#e291ff" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="juno-arm" x1="0" x2="1">
              <stop stopColor="#789bff" />
              <stop offset=".5" stopColor="#bb94ff" />
              <stop offset="1" stopColor="#fff8ff" />
            </linearGradient>
          </defs>
          <g transform="translate(35 24) rotate(-24) scale(1 .59)">
            {[0, 180].map(angle => (
              <g key={angle} transform={`rotate(${angle})`} fill="url(#juno-arm)">
                <path d="M-36 8C-36-22 8-36 18-12C24 3 7 14-3 7C9 9 16-3 10-10C1-21-26-14-36 8Z" />
                <path d="M-31-10Q-20-32 9-28Q-15-27-31-10Z" />
              </g>
            ))}
            <circle r="12" fill="url(#juno-core)" />
            <circle r="4" fill="#fffdf3" />
          </g>
        </svg>
        NEXUS JUNO
      </div>
      <header>
        <h1>Explore Nexus Juno</h1>
        <p>Ask anything about Nexus Juno and meet the AI agents behind the mission.</p>
      </header>
      <Space role={role} choose={choose} {...state} reading={open}>
        {!open && query && (
          <button
            ref={bubble}
            className="core-chat"
            aria-label="Resume chat"
            title="Resume chat"
            onClick={restore}
          >
            <svg
              viewBox="0 0 32 32"
              width="30"
              height="30"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M16 4C8 4 3 9 3 15c0 3.5 1.6 6.4 4.5 8.5L6 29l7-3c1 .2 2 .3 3 .3 8 0 13-5 13-11.3S24 4 16 4Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              {[10, 16, 22].map((x) => (
                <circle key={x} cx={x} cy="15.5" r="1.6" fill="currentColor" />
              ))}
            </svg>
          </button>
        )}
      </Space>
      <button
        className="info"
        aria-label="About Explore Nexus Juno"
        onClick={() => info.current?.showModal()}
      />
      <dialog
        ref={info}
        aria-labelledby="info-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className="captain-profile">
          <img src="/captain.png" alt="Neil Joseph Bestil in a space captain’s uniform" width="108" height="108" />
          <div>
            <h2 id="info-title">Neil Joseph Bestil</h2>
            <span>Captain - Software Engineer</span>
          </div>
        </div>
        <p>
          I’m Neil. I’ve spent 15 years building web apps, connecting payment
          systems and leading software teams. Ask Juno about my work or explore
          my <a href="https://njbestil.github.io/nj-portfolio/" target="_blank" rel="noopener noreferrer">portfolio</a>.
        </p>
        <h3>Explore Nexus Juno</h3>
        <p>
          Nexus Juno is the brain of my AI agent workforce. I’ve pictured it
          as the Milky Way, where each ship represents a different role on
          my team.
        </p>
        <p>
          Choose a ship to ask a question from that role’s perspective.
          Select it again to return to all projects.
        </p>
        <p>
          The configured AI provider receives your question, previous exchange
          and selected excerpts from my profile, CV, playbook and projects.
          GitHub status is not live.
        </p>
        <button className="pill" onClick={() => info.current?.close()}>
          Close
        </button>
      </dialog>
      {!open && (
        <div className="chips">
          {names.map((name, i) => (
            <button
              className="pill"
              key={name}
              aria-pressed={role === i}
              onClick={() => choose(i)}
            >
              {name}
            </button>
          ))}
        </div>
      )}
      {open && (
        <section className="chat" aria-label="Conversation with Nexus Juno">
          <div className="chat-bar">
            <button
              aria-label="Minimize chat"
              title="Minimize chat"
              onClick={minimize}
            >
              <svg viewBox="0 0 24 24">
                <path d="M5 16h14" />
              </svg>
            </button>
            <button
              aria-label="Close chat"
              title="Close and end chat"
              onClick={closeChat}
            >
              <svg viewBox="0 0 24 24">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
          <div
            className="messages"
            ref={log}
            role="log"
            aria-label="Messages"
            tabIndex={0}
          >
            {[...turns, { question: query, reply }].map(
              ({ question, reply }, index) => (
                <div className="exchange" key={index}>
                  <div className="bubble mine" aria-label="You">
                    {question}
                  </div>
                  <div className="speaker">
                    <span aria-hidden="true">✦</span> Nexus Juno
                  </div>
                  <div className="bubble juno">
                    {reply ? (
                      <>
                        <article className="whitespace-pre-wrap">
                          {reply.answer}
                        </article>
                        {reply.sources.length > 0 && (
                          <details className="sources">
                            <summary>Sources ({reply.sources.length})</summary>
                            {reply.sources.map((s) => (
                              <details key={s.id}>
                                <summary>
                                  [{s.id}] {s.path}
                                </summary>
                                <p className="whitespace-pre-wrap">{s.text}</p>
                              </details>
                            ))}
                          </details>
                        )}
                        {reply.missing.length > 0 && (
                          <small>Unavailable: {reply.missing.join(", ")}</small>
                        )}
                      </>
                    ) : pending ? (
                      <span role="status">Exploring Nexus Juno…</span>
                    ) : (
                      <>
                        {" "}
                        {error && (
                          <p role="alert">
                            {error}{" "}
                            <button
                              className="pill"
                              onClick={() => submit(query)}
                            >
                              Retry
                            </button>
                          </p>
                        )}
                        {!error ? null : !results.length ? (
                          <p>
                            No matching passages. Try “release”, “UAT” or a role
                            name.
                          </p>
                        ) : (
                          results.map((r, i) => (
                            <article key={i}>
                              <small>
                                {names[r.i]} · {r.file}.md / {r.heading}
                              </small>
                              <p>{r.excerpt}</p>
                            </article>
                          ))
                        )}
                      </>
                    )}
                  </div>
                </div>
              ),
            )}
          </div>
        </section>
      )}
      <form
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setSuggesting(false);
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape" && suggesting) {
            field.current?.focus();
            setSuggesting(false);
          }
        }}
        onSubmit={(e) => {
          e.preventDefault();
          if (!pending && draft.trim()) void submit(draft.trim());
        }}
      >
        {role >= 0 && (
          <button
            type="button"
            className="chosen pill"
            aria-label="Clear role"
            onClick={() => choose(role)}
          >
            {names[role]} ·{" "}
            {
              [
                "Architecture & design",
                "Implementation",
                "Planning & delivery",
                "Testing & review",
                "Release readiness",
                "Neil’s experience, CV & portfolio",
              ][role]
            }{" "}
            ×
          </button>
        )}
        <span aria-hidden="true" className="spark">
          ✦<sup>✦</sup>
        </span>
        <input
          ref={field}
          aria-label="Ask about Nexus Juno"
          className="min-w-0 flex-1 bg-transparent outline-none"
          placeholder={
            open && query ? "Ask a follow-up…" :
              names[role] === "Captain" ? "Ask about Neil’s work…" : "Ask about Nexus Juno..."
          }
          value={draft}
          onFocus={showSuggestions}
          onClick={showSuggestions}
          onChange={(e) => edit(e.target.value)}
          maxLength={300}
        />
        {suggesting && suggestions.length > 0 && !pending && !draft.trim() && (
          <div className="suggestions" role="group" aria-label="Suggested questions">
            {suggestions.map((question) => (
              <button
                key={question}
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  edit(question);
                  field.current?.focus();
                  setSuggesting(false);
                }}
              >
                {question}
              </button>
            ))}
          </div>
        )}
        <button
          aria-label="Ask Nexus Juno"
          disabled={pending || !draft.trim()}
          className="send"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path d="M2 12h19m-8-8 8 8-8 8" />
          </svg>
        </button>
      </form>
    </main>
  );
}
createRoot(document.getElementById("root")!).render(<App />);

