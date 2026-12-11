import { afterEach, describe, expect, it, vi } from "vitest";
import { writeCombobox } from "../src/widgets/combobox";

function renderWidget() {
  document.body.innerHTML = `
    <div role="combobox" id="c" aria-controls="lb" aria-expanded="false"></div>
    <ul role="listbox" id="lb" hidden>
      <li role="option" id="man">Man</li>
      <li role="option" id="woman">Woman</li>
    </ul>`;
  const control = document.getElementById("c") as HTMLElement;
  const listbox = document.getElementById("lb") as HTMLUListElement;
  control.addEventListener("click", () => {
    listbox.hidden = false;
    control.setAttribute("aria-expanded", "true");
  });
  control.addEventListener("keydown", (e) => {
    if ((e as KeyboardEvent).key === "Escape") {
      listbox.hidden = true;
      control.setAttribute("aria-expanded", "false");
    }
  });
  listbox.querySelectorAll<HTMLElement>('[role="option"]').forEach((option) => {
    option.addEventListener("click", () => {
      control.textContent = option.textContent;
      listbox.hidden = true;
      control.setAttribute("aria-expanded", "false");
    });
  });
  return { control, listbox, man: document.getElementById("man")!, woman: document.getElementById("woman")! };
}

afterEach(() => {
  document.body.innerHTML = "";
});

describe("ARIA combobox writer", () => {
  it("a role=combobox control opens, chooses the option whose text exactly equals the stored value, and closes; with no exact option it stays unchanged and no option is clicked", () => {
    const { control, listbox, man, woman } = renderWidget();
    const onManClick = vi.fn();
    const onWomanClick = vi.fn();
    man.addEventListener("click", onManClick);
    woman.addEventListener("click", onWomanClick);

    expect(writeCombobox(control, "Man")).toBe(true);
    expect(control.textContent).toBe("Man");
    expect(onManClick).toHaveBeenCalledTimes(1);
    expect(onWomanClick).not.toHaveBeenCalled();
    expect(control.getAttribute("aria-expanded")).toBe("false");
    expect(listbox.hidden).toBe(true);

    control.textContent = "";
    onManClick.mockClear();
    expect(writeCombobox(control, "Other")).toBe(false);
    expect(control.textContent).toBe("");
    expect(onManClick).not.toHaveBeenCalled();
    expect(onWomanClick).not.toHaveBeenCalled();
    expect(control.getAttribute("aria-expanded")).toBe("false");
  });
});
