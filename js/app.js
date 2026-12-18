import { tasks, fields } from "./task-config.js";
import { buildPrompt } from "./prompt-builder.js";
import { translations } from "./translations.js";

const taskContainer = document.querySelector("#task-options");
const detailsGrid = document.querySelector("#details-grid");
const promptOutput = document.querySelector("#prompt-output");
const copyButton = document.querySelector("#copy-button");
const copyStatus = document.querySelector("#copy-status");
const languageSwitch = document.querySelector("#language-switch");
const languageButtons = [...languageSwitch.querySelectorAll("[data-language]")];
const languageStorageKey = "simple-prompt-generator-language";

function readLanguagePreference() {
  try {
    return window.localStorage.getItem(languageStorageKey) === "tr" ? "tr" : "en";
  } catch {
    return "en";
  }
}

let language = readLanguagePreference();
let selectedTask = tasks.find(task => task.id === "explaining");
const values = Object.fromEntries(fields.map(field => [field.id, ""]));
const selectedSuggestions = Object.fromEntries(fields.map(field => [field.id, null]));
let copyResult = "";
let isCopying = false;

function currentTranslations() {
  return translations[language];
}

function clearCopyStatus() {
  copyResult = "";
  copyStatus.textContent = "";
  copyStatus.removeAttribute("data-state");
}

function renderCopyStatus() {
  const { messages } = currentTranslations();
  const message = copyResult === "success" ? messages.copySuccess : messages.copyError;
  copyStatus.textContent = copyResult ? message : "";
  if (copyResult) copyStatus.dataset.state = copyResult;
  else copyStatus.removeAttribute("data-state");
}

function renderStaticText() {
  const { ui } = currentTranslations();
  document.documentElement.lang = language;
  document.title = ui.title;
  document.querySelector("#intro-title").textContent = ui.title;
  document.querySelector("#intro-description").textContent = ui.description;
  document.querySelector("#task-heading").textContent = ui.taskHeading;
  taskContainer.setAttribute("aria-label", ui.taskGroupLabel);
  document.querySelector("#details-heading").textContent = ui.detailsHeading;
  document.querySelector(".details-heading p").textContent = ui.detailsDescription;
  document.querySelector(".result-section").setAttribute("aria-label", ui.promptLabel);
  copyButton.textContent = ui.copyButton;
  languageSwitch.setAttribute("aria-label", ui.languageGroupLabel);
  languageButtons.forEach(button => {
    const isEnglish = button.dataset.language === "en";
    button.setAttribute("aria-label", isEnglish ? ui.englishLanguage : ui.turkishLanguage);
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });
}

function renderTasks() {
  const { ui, tasks: localizedTasks } = currentTranslations();
  taskContainer.replaceChildren(...tasks.map(task => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "task-button";
    button.textContent = localizedTasks[task.id].label;
    button.setAttribute("aria-pressed", String(task.id === selectedTask.id));
    button.addEventListener("click", () => {
      selectedTask = task;
      clearCopyStatus();
      renderTasks();
      renderFields();
      updatePrompt();
    });
    return button;
  }));
  taskContainer.setAttribute("aria-label", ui.taskGroupLabel);
}

function valuesMatch(first, second) {
  return first.trim().toLocaleLowerCase(language) === second.trim().toLocaleLowerCase(language);
}

function renderFields() {
  const { ui, tasks: localizedTasks } = currentTranslations();
  const localizedTask = localizedTasks[selectedTask.id];

  detailsGrid.replaceChildren(...fields.map(field => {
    const fieldText = ui.fields[field.id];
    const group = document.createElement("section");
    group.className = field.type === "textarea" ? "field-group field-group--wide" : "field-group";

    const heading = document.createElement("h3");
    heading.id = `${field.id}-heading`;
    heading.textContent = fieldText.label;

    const input = document.createElement(field.type === "textarea" ? "textarea" : "input");
    input.className = field.type === "textarea" ? "field-input field-textarea" : "field-input";
    if (field.type !== "textarea") input.type = field.type;
    input.id = `${field.id}-input`;
    input.value = values[field.id];
    input.placeholder = field.id === "context" ? localizedTask.contextPlaceholder : fieldText.placeholder;
    input.setAttribute("aria-labelledby", heading.id);
    input.autocomplete = "off";
    input.addEventListener("input", () => {
      values[field.id] = input.value;
      selectedSuggestions[field.id] = null;
      group.querySelectorAll(".chip").forEach(chip => {
        const suggestion = localizedTask.suggestions[field.id].find(item => item.id === chip.dataset.suggestionId);
        chip.setAttribute("aria-pressed", String(Boolean(suggestion && valuesMatch(suggestion.label, input.value))));
      });
      clearCopyStatus();
      updatePrompt();
    });

    const suggestions = localizedTask.suggestions[field.id] || [];
    if (suggestions.length) {
      const chips = document.createElement("div");
      chips.className = "chips";
      chips.setAttribute("role", "group");
      chips.setAttribute("aria-label", ui.suggestionsLabel.replace("{label}", fieldText.label));
      suggestions.forEach(suggestion => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "chip";
        chip.textContent = suggestion.label;
        chip.dataset.suggestionId = suggestion.id;
        chip.setAttribute("aria-pressed", String(valuesMatch(suggestion.label, input.value)));
        chip.addEventListener("click", () => {
          input.value = suggestion.label;
          values[field.id] = suggestion.label;
          selectedSuggestions[field.id] = { taskId: selectedTask.id, suggestionId: suggestion.id };
          chips.querySelectorAll(".chip").forEach(item => item.setAttribute("aria-pressed", String(item === chip)));
          clearCopyStatus();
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
  const locale = currentTranslations();
  promptOutput.textContent = buildPrompt(locale.tasks[selectedTask.id], values, locale.prompt);
}

function saveLanguagePreference() {
  try {
    window.localStorage.setItem(languageStorageKey, language);
  } catch {
    // Keep language switching available if storage is blocked or unavailable.
  }
}

function translateSelectedSuggestions() {
  for (const field of fields) {
    const selection = selectedSuggestions[field.id];
    if (!selection) continue;
    const suggestions = translations[language].tasks[selection.taskId].suggestions[field.id] || [];
    const translatedSuggestion = suggestions.find(item => item.id === selection.suggestionId);
    if (translatedSuggestion) values[field.id] = translatedSuggestion.label;
  }
}

function setLanguage(nextLanguage) {
  if (!translations[nextLanguage] || nextLanguage === language) return;
  language = nextLanguage;
  translateSelectedSuggestions();
  saveLanguagePreference();
  renderStaticText();
  renderTasks();
  renderFields();
  updatePrompt();
  renderCopyStatus();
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
    copyResult = await copyText(prompt) ? "success" : "error";
  } catch {
    copyResult = "error";
  } finally {
    isCopying = false;
    copyButton.removeAttribute("aria-busy");
    renderCopyStatus();
  }
}

languageButtons.forEach(button => button.addEventListener("click", () => setLanguage(button.dataset.language)));
copyButton.addEventListener("click", handleCopy);

renderStaticText();
renderTasks();
renderFields();
updatePrompt();
