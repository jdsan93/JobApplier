import { runFillPass } from "./fill-pass";

const QUIET_MS = 500;

export async function startAutoTriggers(doc: Document): Promise<() => void> {
  const reply = await chrome.runtime.sendMessage({ type: "GetAutoMode" });
  if (!reply?.on) return () => {};

  let timer: ReturnType<typeof setTimeout> | undefined;
  const schedule = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      void runFillPass(doc, { trigger: "auto", autoModeOn: true, diagnostics: true });
    }, QUIET_MS);
  };

  const observer = new MutationObserver(schedule);
  observer.observe(doc.body, { subtree: true, childList: true, attributes: true });

  const win = doc.defaultView ?? window;
  let lastHref = win.location.href;
  const poll = setInterval(() => {
    if (win.location.href !== lastHref) {
      lastHref = win.location.href;
      schedule();
    }
  }, QUIET_MS);
  win.addEventListener("popstate", schedule);
  win.addEventListener("hashchange", schedule);

  schedule();

  return () => {
    observer.disconnect();
    clearInterval(poll);
    win.removeEventListener("popstate", schedule);
    win.removeEventListener("hashchange", schedule);
    clearTimeout(timer);
  };
}

export function registerIconListener(): void {
  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (message?.type !== "Fill") return false;
    void runFillPass(document, { trigger: message.trigger, autoModeOn: false, diagnostics: true }).then(() =>
      sendResponse({ ok: true }),
    );
    return true;
  });
}

if (typeof chrome !== "undefined" && chrome.runtime?.id) {
  registerIconListener();
  void startAutoTriggers(document);
}
