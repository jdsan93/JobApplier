export function foldText(text: string): string {
  return text.trim().replace(/[A-Z]/g, (c) => c.toLowerCase());
}

export function isEmptySelect(select: HTMLSelectElement): boolean {
  const selected = select.selectedOptions[0];
  return !selected || selected.value.trim() === "" || (selected.textContent ?? "").trim() === "";
}

function choose(select: HTMLSelectElement, option: HTMLOptionElement): void {
  option.selected = true;
  select.dispatchEvent(new Event("change", { bubbles: true }));
}

export function writeSelect(select: HTMLSelectElement, value: string): boolean {
  if (!isEmptySelect(select)) return false;
  const wanted = foldText(value);
  const option = Array.from(select.options).find((o) => foldText(o.textContent ?? "") === wanted);
  if (!option) return false;
  choose(select, option);
  return true;
}

export function writeSelectValueOrText(select: HTMLSelectElement, candidates: string[]): boolean {
  if (!isEmptySelect(select)) return false;
  const wanted = candidates.map(foldText);
  const option = Array.from(select.options).find(
    (o) => wanted.includes(foldText(o.value)) || wanted.includes(foldText(o.textContent ?? "")),
  );
  if (!option) return false;
  choose(select, option);
  return true;
}
