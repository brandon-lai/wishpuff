// The scenes swap one panel of text for another as the flow moves on. A
// screen-reader user hears each change through the polite live region, and
// keyboard focus never falls to <body> when the control it was on is hidden.

/** The words a panel says, in order: its visible text, without its controls. */
export function panelSpeech(panel: HTMLElement): string {
  const parts: string[] = [];
  for (const el of panel.querySelectorAll<HTMLElement>('.lede, .title, .wish, .note, .fine')) {
    if (el.closest('[hidden]')) continue;
    const copy = el.cloneNode(true) as HTMLElement;
    for (const c of copy.querySelectorAll('button, a')) c.remove();
    const t = copy.textContent?.replace(/\s+/g, ' ').trim();
    if (t) parts.push(t);
  }
  return parts.join(' ');
}

/**
 * If focus sat on something that's now hidden (or nowhere), put it on the new
 * panel itself rather than on its first control: a key still held from the
 * last control (Space on "Hold to blow") must not activate the next one.
 */
export function keepFocus(panel: HTMLElement): void {
  const a = document.activeElement as HTMLElement | null;
  const lost = !a || a === document.body || !!a.closest('[hidden]') || a.getClientRects().length === 0;
  if (!lost) return;
  if (!panel.hasAttribute('tabindex')) panel.tabIndex = -1;
  panel.focus({ preventScroll: true });
}
