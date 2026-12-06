/**
 * Browser and in-app browser detection, by user agent *and* by behaviour.
 * The scenes use this to decide whether to offer "Open in Safari/Chrome".
 */

export interface Platform {
  ios: boolean;
  android: boolean;
  mobile: boolean;
  /** Name of the in-app browser, if the user agent gives one away. */
  inApp: string | null;
  /** Short human name of the browser, for /lab readings. */
  browser: string;
  hasMediaDevices: boolean;
  hasVibrate: boolean;
}

const IN_APP: Array<[RegExp, string]> = [
  [/Instagram/i, 'Instagram'],
  [/FBAN|FBAV|FB_IAB|FBIOS/i, 'Facebook'],
  [/Messenger|FB_IAB\/MESSENGER/i, 'Messenger'],
  [/\bLine\//i, 'LINE'],
  [/MicroMessenger/i, 'WeChat'],
  [/musical_ly|TikTok|BytedanceWebview|trill/i, 'TikTok'],
  [/Snapchat/i, 'Snapchat'],
  [/Twitter|TwitterAndroid/i, 'X'],
  [/LinkedInApp/i, 'LinkedIn'],
  [/Pinterest/i, 'Pinterest'],
  [/GSA\//i, 'Google app'],
  [/KAKAOTALK/i, 'KakaoTalk'],
  [/Discord/i, 'Discord'],
  [/Slack/i, 'Slack'],
];

export function detectPlatform(nav: Navigator = navigator): Platform {
  const ua = nav.userAgent;
  const ios = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && nav.maxTouchPoints > 1);
  const android = /Android/i.test(ua);
  let inApp: string | null = null;
  for (const [re, name] of IN_APP) if (re.test(ua)) inApp = name;
  // Android WebViews mark themselves with "; wv)".
  if (!inApp && android && /; wv\)/.test(ua)) inApp = 'an app';
  // iOS WKWebViews lack "Safari/" but keep "AppleWebKit"; real Safari, Chrome
  // (CriOS), Firefox (FxiOS) and Edge (EdgiOS) all name themselves.
  if (!inApp && ios && /AppleWebKit/.test(ua) && !/Safari\//.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua)) inApp = 'an app';
  const browser = /EdgiOS|Edg\//.test(ua)
    ? 'Edge'
    : /CriOS|Chrome\//.test(ua)
      ? 'Chrome'
      : /FxiOS|Firefox\//.test(ua)
        ? 'Firefox'
        : /Safari\//.test(ua)
          ? 'Safari'
          : 'Unknown';
  return {
    ios,
    android,
    mobile: ios || android || /Mobi/i.test(ua),
    inApp,
    browser,
    hasMediaDevices: !!nav.mediaDevices?.getUserMedia,
    hasVibrate: typeof nav.vibrate === 'function',
  };
}

/**
 * A link that asks Android to open this page in Chrome. The page's own
 * fragment (a cake's #note=) is kept: Android's Intent.parseUri splits at the
 * last '#', so everything before "#Intent;" stays in the data URI, and the
 * note's own '#' characters are already percent-encoded.
 */
export function chromeIntent(url: string): string {
  const u = new URL(url);
  return `intent://${u.host}${u.pathname}${u.search}${u.hash}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(url)};end`;
}

/** "Instagram can't hear you blow." / "This app …" / "This browser …" */
export function cantHear(p: Platform): string {
  const who = !p.inApp ? 'This browser' : p.inApp === 'an app' ? 'This app' : p.inApp;
  return `${who} can’t hear you blow.`;
}

/**
 * Already in the browser we would send them to (Safari on iOS, Chrome on
 * Android), so "open this in Safari" would be a dead end.
 */
export function inHomeBrowser(p: Platform): boolean {
  return !p.inApp && ((p.ios && p.browser === 'Safari') || (p.android && p.browser === 'Chrome'));
}

/**
 * The how-to line on a desktop "can't hear you" screen. A named browser that
 * isn't an app's webview has mic support, so if the API is missing a setting
 * or policy turned it off; listing that same browser would be a dead end.
 */
export function desktopHow(p: Platform, what: 'cake' | 'page'): string {
  if (p.inApp || p.browser === 'Unknown') return `Open this ${what} in Chrome, Safari, Firefox or Edge to use the mic.`;
  return `${p.browser} isn’t letting this page use the microphone. Check its site settings, then reload.`;
}
