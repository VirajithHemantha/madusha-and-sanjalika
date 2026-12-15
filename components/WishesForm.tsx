"use client";

import { useState } from "react";
import Icon from "./Icon";

// Wishes are saved to the couple's Google Sheet only; they are not displayed on the invitation.
export default function WishesForm({ defaultName = "" }: { defaultName?: string }) {
  const [name, setName] = useState(defaultName);
  const [wish, setWish] = useState("");
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const who = name.trim();
    if (!who || !wish.trim()) {
      setStatus("Please add your name and a few words.");
      return;
    }
    setSending(true);
    setStatus("");
    try {
      const res = await fetch("/api/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: who, message: wish.trim(), invitedAs: defaultName }),
      });
      const result = await res.json().catch(() => ({ ok: false }));
      if (!result.ok) throw new Error();
      setStatus(`Thank you, ${who}! Your wishes mean so much to us.`);
      setSent(true);
      setWish("");
    } catch {
      setStatus("Sorry, we couldn't send your wishes. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="rsvp-form" onSubmit={submit}>
      <div className="field">
        <label htmlFor="wi-name">Your name</label>
        <input id="wi-name" type="text" required placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div className="field">
        <label htmlFor="wi-msg">Your wishes</label>
        <textarea id="wi-msg" required rows={4} maxLength={1000} placeholder="Write your blessings for the couple..."
          value={wish} onChange={(e) => { setWish(e.target.value); setSent(false); }} />
      </div>
      <button type="submit" className="btn btn-block" disabled={sending || sent}>
        <Icon name="heart" size={16} stroke={1.6} />{sending ? "Sending..." : sent ? "Wishes sent" : "Send wishes"}
      </button>
      <p className="form-msg" role="status" aria-live="polite">{status}</p>
    </form>
  );
}
