"use client"
import React, { useState } from 'react';

const initialTasks = [
  { id: 1, text: 'Buy oat milk', done: false },
  { id: 2, text: 'Walk the dog', done: true },
  { id: 3, text: 'Finish quarterly report', done: false },
];

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

function formatReceiptDate(date) {
  const dd = String(date.getDate()).padStart(2, '0');
  const mon = MONTHS[date.getMonth()];
  const yy = String(date.getFullYear()).slice(-2);
  return `${dd} ${mon} ${yy}`;
}

const TEETH = 16;

const zigzagTop = Array.from({ length: TEETH + 1 }, (_, i) =>
  `${(i * 200) / TEETH},${i % 2 === 0 ? 10 : 0}`
).join(' ');
const zigzagBottom = Array.from({ length: TEETH + 1 }, (_, i) =>
  `${(i * 200) / TEETH},${i % 2 === 0 ? 0 : 10}`
).join(' ');

function page() {
  const [tasks, setTasks] = useState(initialTasks);
  const [input, setInput] = useState('');
  const [orderSeq, setOrderSeq] = useState(initialTasks.length);

  const total = tasks.length;
  const doneCount = tasks.filter((t) => t.done).length;
  const remaining = total - doneCount;
  const allDone = total > 0 && remaining === 0;

  function handleAdd(e) {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setOrderSeq((s) => s + 1);
    setTasks((prev) => [...prev, { id: Date.now(), text, done: false }]);
    setInput('');
  }

  function toggleTask(id) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function removeTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <div className="min-h-screen tr-page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&display=swap');

        .tr-page {
          --paper: #FAF9F4;
          --ink: #2B2B28;
          --ink-fade: #9C9A8E;
          --stamp: #C53A30;
          --counter: #16231A;
          --rule: #D6D3C4;
          
          background: var(--counter);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 48px 16px;
          font-family: 'IBM Plex Mono', 'Courier New', monospace;
          box-sizing: border-box;
        }
        .tr-page *, .tr-page *::before, .tr-page *::after { box-sizing: border-box; }

        .tr-receipt {
          position: relative;
          width: min(380px, 100%);
          background: var(--paper);
          color: var(--ink);
          padding: 30px 26px 22px;
          box-shadow: 0 18px 40px rgba(0,0,0,0.35), 0 2px 0 rgba(0,0,0,0.08);
        }

        .tr-zigzag {
          position: absolute;
          left: 0;
          width: 100%;
          height: 11px;
          display: block;
        }
        .tr-zigzag-top { top: -10px; }
        .tr-zigzag-bottom { bottom: -10px; }

        .tr-header {
          text-align: center;
          margin-bottom: 14px;
        }
        .tr-title {
          font-weight: 700;
          font-size: 20px;
          letter-spacing: 0.18em;
          margin: 0;
        }
        .tr-title::before, .tr-title::after { content: '✦'; margin: 0 8px; color: var(--ink-fade); font-size: 12px; }
        .tr-meta {
          display: flex;
          justify-content: space-between;
          font-size: 10px;
          letter-spacing: 0.1em;
          color: var(--ink-fade);
          margin-top: 8px;
          text-transform: uppercase;
        }

        .tr-rule {
          border: none;
          border-top: 1px dashed var(--rule);
          margin: 14px 0;
        }

        .tr-form {
          display: flex;
          gap: 10px;
          align-items: stretch;
        }
        .tr-input {
          flex: 1;
          min-width: 0;
          background: transparent;
          border: none;
          border-bottom: 1px dashed var(--rule);
          font-family: inherit;
          font-size: 13px;
          color: var(--ink);
          padding: 6px 2px;
        }
        .tr-input::placeholder { color: var(--ink-fade); }
        .tr-input:focus { outline: none; border-bottom-color: var(--ink); }
        .tr-input:focus-visible { outline: 2px solid var(--stamp); outline-offset: 2px; }

        .tr-add {
          flex-shrink: 0;
          background: transparent;
          border: 2px solid var(--stamp);
          color: var(--stamp);
          font-family: inherit;
          font-weight: 700;
          font-size: 11px;
          letter-spacing: 0.1em;
          padding: 0 14px;
          border-radius: 3px;
          transform: rotate(-2deg);
          cursor: pointer;
          transition: transform 0.15s ease, background 0.15s ease, color 0.15s ease;
        }
        .tr-add:hover { transform: rotate(0deg); background: var(--stamp); color: var(--paper); }
        .tr-add:focus-visible { outline: 2px solid var(--stamp); outline-offset: 2px; }

        .tr-list {
          list-style: none;
          margin: 4px 0 0;
          padding: 0;
          position: relative;
        }
        .tr-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 9px 0;
          border-bottom: 1px dotted var(--rule);
        }
        .tr-item:last-child { border-bottom: none; }

        .tr-check {
          flex-shrink: 0;
          width: 16px;
          height: 16px;
          border: 1.5px solid var(--ink);
          background: transparent;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0;
          cursor: pointer;
          font-size: 11px;
          line-height: 1;
          color: var(--stamp);
        }
        .tr-check:focus-visible { outline: 2px solid var(--stamp); outline-offset: 2px; }

        .tr-text {
          flex: 1;
          font-size: 13px;
          word-break: break-word;
        }
        .tr-text.done { color: var(--ink-fade); text-decoration: line-through; }

        .tr-remove {
          flex-shrink: 0;
          background: none;
          border: none;
          color: var(--ink-fade);
          font-size: 13px;
          cursor: pointer;
          padding: 0 2px;
          font-family: inherit;
        }
        .tr-remove:hover { color: var(--stamp); }
        .tr-remove:focus-visible { outline: 2px solid var(--stamp); outline-offset: 2px; }

        .tr-empty {
          padding: 18px 0;
          text-align: center;
          font-size: 12px;
          font-style: italic;
          color: var(--ink-fade);
        }

        .tr-totals { margin-top: 4px; }
        .tr-total-row {
          display: flex;
          align-items: baseline;
          gap: 8px;
          font-size: 12px;
          padding: 3px 0;
        }
        .tr-total-label { letter-spacing: 0.08em; text-transform: uppercase; white-space: nowrap; }
        .tr-leader {
          flex: 1;
          border-bottom: 1px dotted var(--rule);
          transform: translateY(-3px);
        }
        .tr-total-num { font-weight: 700; }

        .tr-barcode {
          display: flex;
          align-items: flex-end;
          gap: 2px;
          height: 26px;
          margin-top: 16px;
        }
        .tr-bar { flex: 1; max-width: 6px; }

        .tr-fineprint {
          margin-top: 10px;
          text-align: center;
          font-size: 9px;
          letter-spacing: 0.12em;
          color: var(--ink-fade);
          text-transform: uppercase;
        }

        .tr-stamp-overlay {
          position: absolute;
          top: 38%;
          left: 50%;
          transform: translate(-50%, -50%) rotate(-9deg);
          border: 3px solid var(--stamp);
          color: var(--stamp);
          font-weight: 700;
          font-size: 18px;
          letter-spacing: 0.1em;
          padding: 6px 14px;
          opacity: 0.82;
          pointer-events: none;
          white-space: nowrap;
          mix-blend-mode: multiply;
        }
      `}</style>

      <div className="tr-receipt">
        <svg className="tr-zigzag tr-zigzag-top" viewBox="0 0 200 10" preserveAspectRatio="none" aria-hidden="true">
          <polygon points={zigzagTop} fill="var(--paper)" />
        </svg>

        <header className="tr-header">
          <h1 className="tr-title">TASK RECEIPT</h1>
          <div className="tr-meta">
            <span>NO. {String(orderSeq).padStart(3, '0')}</span>
            <span>{formatReceiptDate(new Date())}</span>
          </div>
        </header>

        <hr className="tr-rule" />

        <form className="tr-form" onSubmit={handleAdd}>
          <input
            className="tr-input"
            type="text"
            placeholder="scan new task…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            aria-label="New task"
          />
          <button className="tr-add" type="submit">ADD</button>
        </form>

        <hr className="tr-rule" />

        <div style={{ position: 'relative' }}>
          {total === 0 ? (
            <p className="tr-empty">Nothing on the list yet — add your first task above.</p>
          ) : (
            <ul className="tr-list">
              {tasks.map((t) => (
                <li className="tr-item" key={t.id}>
                  <button
                    className="tr-check"
                    role="checkbox"
                    aria-checked={t.done}
                    aria-label={t.done ? `Mark "${t.text}" as not done` : `Mark "${t.text}" as done`}
                    onClick={() => toggleTask(t.id)}
                  >
                    {t.done ? '✓' : ''}
                  </button>
                  <span className={`tr-text${t.done ? ' done' : ''}`}>{t.text}</span>
                  <button
                    className="tr-remove"
                    aria-label={`Remove "${t.text}"`}
                    onClick={() => removeTask(t.id)}
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          )}
          {allDone && <div className="tr-stamp-overlay">PAID IN FULL</div>}
        </div>

        <hr className="tr-rule" />

        <div className="tr-totals">
          <div className="tr-total-row">
            <span className="tr-total-label">Items</span>
            <span className="tr-leader" />
            <span className="tr-total-num">{total}</span>
          </div>
          <div className="tr-total-row">
            <span className="tr-total-label">Done</span>
            <span className="tr-leader" />
            <span className="tr-total-num">{doneCount}</span>
          </div>
        </div>

        {total > 0 && (
          <div className="tr-barcode" aria-hidden="true">
            {tasks.map((t) => (
              <span
                key={t.id}
                className="tr-bar"
                style={{
                  height: t.done ? '40%' : `${Math.min(100, 55 + (t.text.length % 8) * 6)}%`,
                  background: t.done ? 'var(--ink-fade)' : 'var(--ink)',
                }}
              />
            ))}
          </div>
        )}

        <p className="tr-fineprint">Keep this receipt · items non-returnable once done</p>

        <svg className="tr-zigzag tr-zigzag-bottom" viewBox="0 0 200 10" preserveAspectRatio="none" aria-hidden="true">
          <polygon points={zigzagBottom} fill="var(--paper)" />
        </svg>
      </div>
    </div>
  );
}

export default page;
