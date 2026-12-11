import { foldText } from "./select";

function labelOf(radio: HTMLInputElement): string {
  return radio.labels?.[0]?.textContent ?? "";
}

export function writeRadio(radios: HTMLInputElement[], value: string): boolean {
  if (radios.some((r) => r.checked)) return false;
  const wanted = foldText(value);
  const radio = radios.find((r) => foldText(labelOf(r)) === wanted);
  if (!radio) return false;
  radio.checked = true;
  radio.dispatchEvent(new Event("change", { bubbles: true }));
  return true;
}
