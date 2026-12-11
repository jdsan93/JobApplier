const AUTO_MODE_KEY = "autoMode";

export async function getAutoMode(): Promise<boolean> {
  const stored = await chrome.storage.session.get(AUTO_MODE_KEY);
  return stored[AUTO_MODE_KEY] === true;
}

export async function setAutoMode(on: boolean): Promise<void> {
  await chrome.storage.session.set({ [AUTO_MODE_KEY]: on });
}
