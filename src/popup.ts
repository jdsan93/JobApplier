export async function openPopup(doc: Document = document): Promise<void> {
  await chrome.runtime.sendMessage({ type: "SetAutoMode", on: true });
  const toggle = doc.getElementById("auto-mode") as HTMLInputElement | null;
  if (toggle) {
    toggle.checked = true;
    toggle.onchange = () => {
      void chrome.runtime.sendMessage({ type: "SetAutoMode", on: toggle.checked });
    };
  }
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (tab?.id !== undefined) {
    await chrome.runtime.sendMessage({ type: "FillTab", tabId: tab.id });
  }
}

if (typeof chrome !== "undefined" && chrome.runtime?.id) {
  void openPopup(document);
}
