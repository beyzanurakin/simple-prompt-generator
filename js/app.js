import { tasks, fields } from "./task-config.js";
import { buildPrompt } from "./prompt-builder.js";

const taskContainer = document.querySelector("#task-options");
const detailsGrid = document.querySelector("#details-grid");
const promptOutput = document.querySelector("#prompt-output");
const copyButton = document.querySelector("#copy-button");
const copyStatus = document.querySelector("#copy-status");

let selectedTask = tasks.find(task => task.id === "explaining");
const values = Object.fromEntries(fields.map(field => [field.id, ""]));
const inputs = new Map();
let isCopying = false;

function renderTasks() {
  taskContainer.replaceChildren(...tasks.map(task => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "task-button";
    button.textContent = task.label;
    button.setAttribute("aria-pressed", String(task.id === selectedTask.id));
    button.addEventListener("click", () => {
      selectedTask = task;
      copyStatus.textContent = "";
      copyStatus.removeAttribute("data-state");
      renderTasks();
      renderFields();
      updatePrompt();
    });
    return button;
  }));
}

function renderFields() {
  inputs.clear();
  detailsGrid.replaceChildren(...fields.map(field => {
    const group = document.createElement("section");
    group.className = field.type === "textarea" ? "field-group field-group--wide" : "field-group";
    const heading = document.createElement("h3");
    heading.id = `${field.id}-heading`;
    heading.textContent = field.label;
    const input = document.createElement(field.type === "textarea" ? "textarea" : "input");
    input.className = field.type === "textarea" ? "field-input field-textarea" : "field-input";
    if (field.type !== "textarea") input.type = field.type;
    input.id = `${field.id}-input`;
    input.value = values[field.id];
    input.placeholder = field.id === "context" ? selectedTask.contextPlaceholder : (field.placeholder || "");
    input.setAttribute("aria-labelledby", heading.id);
    input.autocomplete = "off";
    input.addEventListener("input", () => {
      values[field.id] = input.value;
      group.querySelectorAll(".chip").forEach(chip => chip.setAttribute("aria-pressed", String(chip.dataset.value.toLowerCase() === input.value.trim().toLowerCase())));
      copyStatus.textContent = "";
      copyStatus.removeAttribute("data-state");
      updatePrompt();
    });
    inputs.set(field.id, input);

    const suggestions = selectedTask.suggestions[field.id] || [];
    if (suggestions.length) {
      const chips = document.createElement("div");
      chips.className = "chips";
      chips.setAttribute("role", "group");
      chips.setAttribute("aria-label", `${field.label} suggestions`);
      suggestions.forEach(suggestion => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "chip";
        chip.textContent = suggestion.trim();
        chip.dataset.value = suggestion.trim();
        chip.setAttribute("aria-pressed", String(suggestion.trim().toLowerCase() === input.value.trim().toLowerCase()));
        chip.addEventListener("click", () => {
          input.value = suggestion.trim();
          values[field.id] = input.value;
          chips.querySelectorAll(".chip").forEach(item => item.setAttribute("aria-pressed", String(item === chip)));
          copyStatus.textContent = "";
          copyStatus.removeAttribute("data-state");
          updatePrompt();
        });
        chips.append(chip);
      });
      group.append(heading, input, chips);
    } else {
      group.append(heading, input);
    }
    return group;
  }));
}

function updatePrompt() {
  promptOutput.textContent = buildPrompt(selectedTask, values);
}

function copyWithExecCommand(text) {
  if (typeof document.execCommand !== "function" || !document.body) return false;

  const previousFocus = document.activeElement;
  const temporaryField = document.createElement("textarea");
  temporaryField.value = text;
  temporaryField.setAttribute("readonly", "");
  temporaryField.setAttribute("aria-hidden", "true");
  temporaryField.style.position = "fixed";
  temporaryField.style.left = "-9999px";
  temporaryField.style.top = "0";
  temporaryField.style.opacity = "0";
  document.body.append(temporaryField);

  try {
    temporaryField.focus();
    temporaryField.select();
    temporaryField.setSelectionRange(0, temporaryField.value.length);
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    temporaryField.remove();
    if (previousFocus && typeof previousFocus.focus === "function") previousFocus.focus();
  }
}

async function copyText(text) {
  if (window.isSecureContext && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Clipboard permission or browser policy can reject a write; try the user-gesture fallback.
    }
  }

  return copyWithExecCommand(text);
}

async function handleCopy() {
  if (isCopying) return;

  isCopying = true;
  copyButton.setAttribute("aria-busy", "true");
  const prompt = promptOutput.textContent;

  try {
    const copied = await copyText(prompt);
    copyStatus.dataset.state = copied ? "success" : "error";
    copyStatus.textContent = copied
      ? "Prompt copied to clipboard."
      : "Copy failed. Select the prompt and copy it manually.";
  } catch {
    copyStatus.dataset.state = "error";
    copyStatus.textContent = "Copy failed. Select the prompt and copy it manually.";
  } finally {
    isCopying = false;
    copyButton.removeAttribute("aria-busy");
  }
}

copyButton.addEventListener("click", handleCopy);

renderTasks();
renderFields();
updatePrompt();
