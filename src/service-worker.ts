import { getAutoMode, setAutoMode } from "./auto-mode";

export type WorkerMessage =
  | { type: "SetAutoMode"; on: boolean }
  | { type: "GetAutoMode" }
  | { type: "FillTab"; tabId: number };

export async function handleMessage(message: WorkerMessage): Promise<{ on?: boolean; ok?: boolean }> {
  if (message.type === "SetAutoMode") {
    await setAutoMode(message.on);
    return { on: message.on };
  }
  if (message.type === "FillTab") {
    await chrome.tabs.sendMessage(message.tabId, { type: "Fill", trigger: "icon" });
    return { ok: true };
  }
  return { on: await getAutoMode() };
}

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  handleMessage(message as WorkerMessage).then(sendResponse);
  return true;
});
