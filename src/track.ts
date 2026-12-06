/**
 * The one place the PRD's success metrics would be counted: mic permission
 * rate, first-try success, fallback use and pass-along rate.
 *
 * v1 sends nothing. It has no backend, Vercel Web Analytics' custom events
 * need a paid plan, and every event here is a yes-or-no outcome, never a
 * number read from the audio. To switch it on, point `send` at a counting
 * endpoint that stores event names and nothing else (see README).
 */
export type TrackEvent =
  | 'cake_link_made'
  | 'cake_link_shared'
  | 'cake_link_copied'
  | 'cake_opened'
  | 'mic_allowed'
  | 'mic_denied'
  | 'mic_unavailable'
  | 'in_app_browser'
  | 'fallback_used'
  | 'candles_out'
  | 'candles_out_first_try'
  | 'relit'
  | 'make_another'
  | 'dandelion_opened'
  | 'dandelion_cleared'
  | 'dandelion_regrown';

const send: ((event: TrackEvent) => void) | null = null;

export function track(event: TrackEvent): void {
  send?.(event);
}
