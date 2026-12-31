export const MAX_REPLY_CHARS = 10000;
export function clampNumber(value, min = 0, max = 1000000) {
  const n = Number(value);
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}
export function capText(value, max = MAX_REPLY_CHARS) {
  const s = typeof value === 'string' ? value : '';
  return { text: s.slice(0, max), limited: s.length > max,
    note: s.length > max ? `Reply text was limited to the first ${max.toLocaleString('en-IN')} characters for this demo.` : null };
}
export function classifyReply(input = '') {
  const { text, limited, note } = capText(input);
  const t = text.trim().toLowerCase();
  const notes = note ? [note] : [];
  if (!t) return { label: 'Needs human review', next: 'Add reply text first, then run the demo again', notes: [...notes, 'The reply box was empty, so there was nothing to classify.'] };
  // Opt-out first: a stop request is never an objection to overcome.
  if (/unsubscribe|\bstop\b|remove me|opt.?out|do not (email|contact)/.test(t))
    return { label: 'Opt-out', next: 'Suppress immediately, no reply', notes };
  if (/not now|next quarter|later|busy|bad time/.test(t))
    return { label: 'Not now', next: 'Nurture, revisit next quarter', notes };
  if (/price|cost|budget|expensive|too much/.test(t))
    return { label: 'Objection', next: 'Draft answer for human approval', notes };
  if (/yes|call|demo|tuesday|thursday|interested|send details/.test(t))
    return { label: 'Interested', next: 'Book meeting, update CRM', notes };
  return { label: 'Needs human review', next: 'Route to owner, do not auto-reply',
    notes: [...notes, 'No clear signal matched, so this goes to a human rather than guessing.'] };
}
export function enquiryCheck(e) {
  if (!e || typeof e !== 'object') return false;
  const name = String(e.name ?? '').trim(), email = String(e.email ?? '').trim(), message = String(e.message ?? '').trim();
  return Boolean(name && name.length <= 100 && email.length <= 254 &&
    /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) && message && message.length <= 2000);
}
export function sanitizeEnquiries(list) {
  if (!Array.isArray(list)) return [];
  return list.filter((e) => e && typeof e === 'object').slice(-100).map((e) => ({
    name: String(e.name ?? '').slice(0, 100), email: String(e.email ?? '').slice(0, 254),
    message: String(e.message ?? '').slice(0, 2000), agent: String(e.agent ?? '').slice(0, 100),
    at: String(e.at ?? '').slice(0, 40),
  })).filter((e) => e.name || e.email || e.message);
}
