"use client";

import { useState } from "react";
import { WHATSAPP_NUMBER } from "@/lib/social";

export type ProjectCopy = {
  first: string; last: string; email: string; company: string; help: string; other: string;
  langLabel: string; langOpts: string[]; details: string; detailsPh: string; note: string; send: string; error: string;
  tabBrief: string; tabCall: string; callDate: string; callTime: string; callTimes: string[]; callTopic: string; callSend: string; callNote: string; callError: string;
};

// Collects the enquiry and hands it to WhatsApp as a ready-to-send message (no backend needed).
export default function ProjectForm({ copy, services }: { copy: ProjectCopy; services: string[] }) {
  const [err, setErr] = useState(false);
  const [call, setCall] = useState(false);
  const [slot, setSlot] = useState("");
  const f = "w-full border-2 border-transparent bg-white px-4 py-3.5 text-base text-ink outline-none transition-colors placeholder:text-ink/40 focus:border-ink";
  const lab = "mb-2 block text-sm font-bold text-ink";

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const g = (k: string) => String(d.get(k) ?? "").trim();
    if (!g("first") || !g("email") || (call && (!g("day") || !slot))) return setErr(true);
    setErr(false);
    const text = call ? [
      "Call booking request from arabiio.com",
      `Name: ${g("first")} ${g("last")}`.trim(),
      `Email: ${g("email")}`,
      g("company") && `Company: ${g("company")}`,
      `Day: ${g("day")}`,
      `Time (Dubai): ${slot}`,
      `Topic: ${g("help")}`,
      g("details") && `Notes: ${g("details")}`,
    ].filter(Boolean).join("\n") : [
      "New project enquiry from arabiio.com",
      `Name: ${g("first")} ${g("last")}`.trim(),
      `Email: ${g("email")}`,
      g("company") && `Company: ${g("company")}`,
      `Service: ${g("help")}`,
      `Language: ${g("lang")}`,
      g("details") && `Project: ${g("details")}`,
    ].filter(Boolean).join("\n");
    window.open(`https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div className="flex gap-2 sm:col-span-2" role="tablist">
        {[[false, copy.tabBrief], [true, copy.tabCall]].map(([v, t]) => (
          <button key={String(t)} type="button" role="tab" aria-selected={call === v} onClick={() => { setCall(v as boolean); setErr(false); }} className={`rounded-full border-2 border-ink px-5 py-2.5 text-sm font-bold transition-colors ${call === v ? "bg-ink text-white" : "text-ink hover:bg-ink/10"}`}>{t as string}</button>
        ))}
      </div>
      <label><span className={lab}>{copy.first} *</span><input name="first" required autoComplete="given-name" className={f} /></label>
      <label><span className={lab}>{copy.last}</span><input name="last" autoComplete="family-name" className={f} /></label>
      <label><span className={lab}>{copy.email} *</span><input name="email" type="email" required autoComplete="email" className={f} /></label>
      <label><span className={lab}>{copy.company}</span><input name="company" autoComplete="organization" className={f} /></label>
      <label>
        <span className={lab}>{call ? copy.callTopic : copy.help}</span>
        <select name="help" className={`${f} cursor-pointer`}>
          {services.map((s) => <option key={s}>{s}</option>)}
          <option>{copy.other}</option>
        </select>
      </label>
      {call && (
        <>
          <label><span className={lab}>{copy.callDate} *</span><input name="day" type="date" min={new Date().toISOString().slice(0, 10)} className={f} /></label>
          <div>
            <span className={lab}>{copy.callTime} *</span>
            <div className="flex flex-wrap gap-2">
              {copy.callTimes.map((t) => (
                <button key={t} type="button" onClick={() => setSlot(t)} aria-pressed={slot === t} className={`border-2 px-4 py-3 text-sm font-bold tabular-nums transition-colors ${slot === t ? "border-ink bg-ink text-white" : "border-transparent bg-white text-ink hover:border-ink"}`}>{t}</button>
              ))}
            </div>
          </div>
        </>
      )}
      {!call && <label>
        <span className={lab}>{copy.langLabel}</span>
        <select name="lang" className={`${f} cursor-pointer`}>
          {copy.langOpts.map((o, i) => <option key={o} value={["English", "Arabic", "Both"][i]}>{o}</option>)}
        </select>
      </label>}
      <label className="sm:col-span-2">
        <span className={lab}>{copy.details}</span>
        <textarea name="details" rows={4} placeholder={copy.detailsPh} className={`${f} resize-y`} />
      </label>
      <div className="flex flex-wrap items-center justify-between gap-5 sm:col-span-2">
        <p className="max-w-md text-sm text-ink/80">{err ? <strong>{call ? copy.callError : copy.error}</strong> : call ? copy.callNote : copy.note}</p>
        <button type="submit" className="group flex items-center gap-4 bg-ink py-2 ps-7 pe-2 text-base font-bold text-white transition-colors hover:bg-white hover:text-ink">
          {call ? copy.callSend : copy.send}
          <span className="flex h-11 w-11 items-center justify-center bg-accent text-ink transition-transform duration-300 group-hover:rotate-45">
            <svg viewBox="0 0 24 24" className="h-5 w-5 rtl:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </span>
        </button>
      </div>
    </form>
  );
}
