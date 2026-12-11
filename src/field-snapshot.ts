export interface FieldEntry {
  control: HTMLElement;
  radios?: HTMLInputElement[];
  type: string;
  label: string;
  accessibleName: string;
  placeholder: string;
  maxlength: number | null;
  autocomplete: string;
  empty: boolean;
}

const SKIPPED_INPUT_TYPES = new Set(["checkbox", "submit", "button", "reset", "image", "hidden"]);

function textOf(element: Element): string {
  const clone = element.cloneNode(true) as Element;
  clone.querySelectorAll("input, textarea, select, option, button").forEach((el) => el.remove());
  return (clone.textContent ?? "").trim();
}

function labelText(control: HTMLElement, root: ParentNode): string {
  if (control.id) {
    const explicit = Array.from(root.querySelectorAll("label")).find((l) => l.htmlFor === control.id);
    if (explicit) return textOf(explicit);
  }
  const enclosing = control.closest("label");
  return enclosing ? textOf(enclosing) : "";
}

function labelledByText(control: HTMLElement): string {
  const ids = control.getAttribute("aria-labelledby");
  if (!ids) return "";
  return ids
    .split(/\s+/)
    .map((id) => control.ownerDocument.getElementById(id)?.textContent?.trim() ?? "")
    .join(" ")
    .trim();
}

function legendText(control: HTMLElement): string {
  const legend = control.closest("fieldset")?.querySelector(":scope > legend");
  return legend?.textContent?.trim() ?? "";
}

export function normalizeCue(text: string): string {
  let cue = text.trim();
  while (/[*:?]$/.test(cue)) cue = cue.slice(0, -1).trimEnd();
  return cue.replace(/[A-Z]/g, (c) => c.toLowerCase());
}

export function cuesOf(entry: FieldEntry): string[] {
  return [entry.label, entry.accessibleName, entry.placeholder].map(normalizeCue).filter((c) => c.length > 0);
}

function isEmpty(control: HTMLElement): boolean {
  if (control instanceof HTMLInputElement && control.type === "file") {
    return control.files === null || control.files.length === 0;
  }
  if (control instanceof HTMLSelectElement) {
    const selected = control.selectedOptions[0];
    return !selected || selected.value.trim() === "" || selected.textContent?.trim() === "";
  }
  if (control instanceof HTMLInputElement || control instanceof HTMLTextAreaElement) {
    return control.value === "";
  }
  return (control.textContent ?? "").trim() === "";
}

function entryFor(
  control: HTMLElement,
  root: ParentNode,
  type: string,
  overrides: Partial<FieldEntry> = {},
): FieldEntry {
  const label = labelText(control, root) || labelledByText(control) || "";
  const ariaLabel = control.getAttribute("aria-label")?.trim() ?? "";
  const maxlengthAttr = control.getAttribute("maxlength");
  return {
    control,
    type,
    label,
    accessibleName: ariaLabel || labelledByText(control) || label,
    placeholder: control.getAttribute("placeholder")?.trim() ?? "",
    maxlength: maxlengthAttr === null ? null : Number(maxlengthAttr),
    autocomplete: control.getAttribute("autocomplete")?.trim() ?? "",
    empty: isEmpty(control),
    ...overrides,
  };
}

export function takeSnapshot(root: Document | Element): FieldEntry[] {
  const entries: FieldEntry[] = [];
  const seenRadioNames = new Set<string>();
  const controls = root.querySelectorAll<HTMLElement>("input, textarea, select, [role='combobox']");

  controls.forEach((control) => {
    if (control instanceof HTMLInputElement) {
      if (SKIPPED_INPUT_TYPES.has(control.type)) return;
      if (control.type === "file") {
        entries.push(entryFor(control, root, "file"));
        return;
      }
      if (control.type === "radio") {
        if (seenRadioNames.has(control.name)) return;
        seenRadioNames.add(control.name);
        const radios = Array.from(root.querySelectorAll<HTMLInputElement>(`input[type="radio"]`)).filter(
          (r) => r.name === control.name,
        );
        const label = legendText(control);
        entries.push(entryFor(radios[0], root, "radio", { label, accessibleName: label, radios, empty: !radios.some((r) => r.checked) }));
        return;
      }
      entries.push(entryFor(control, root, control.type || "text"));
      return;
    }
    if (control instanceof HTMLTextAreaElement) {
      entries.push(entryFor(control, root, "textarea"));
      return;
    }
    if (control instanceof HTMLSelectElement) {
      entries.push(entryFor(control, root, control.multiple ? "select-multiple" : "select-one"));
      return;
    }
    entries.push(entryFor(control, root, "combobox"));
  });

  return entries;
}
