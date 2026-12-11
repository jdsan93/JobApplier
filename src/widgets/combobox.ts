import { foldText } from "./select";

export function writeCombobox(control: HTMLElement, value: string): boolean {
  if ((control.textContent ?? "").trim() !== "") return false;
  control.click();
  const listboxId = control.getAttribute("aria-controls");
  const scope: ParentNode = listboxId ? control.ownerDocument.getElementById(listboxId) ?? control.ownerDocument : control.ownerDocument;
  const wanted = foldText(value);
  const option = Array.from(scope.querySelectorAll<HTMLElement>('[role="option"]')).find(
    (o) => foldText(o.textContent ?? "") === wanted,
  );
  if (!option) {
    control.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    return false;
  }
  option.click();
  control.dispatchEvent(new Event("change", { bubbles: true }));
  return true;
}
