const clean = value => typeof value === "string" ? value.trim() : "";

export function buildPrompt(task, values, promptText) {
  const context = clean(values.context);
  const audience = clean(values.audience || "");
  const format = clean(values.format || "");
  const tone = clean(values.tone || "");
  const length = clean(values.length || "");

  const lines = [task.instruction];
  if (context) lines.push(`${task.contextLabel}: ${context}`);
  if (audience) lines.push(`${promptText.audience}: ${audience}`);

  const preferences = [];
  if (format) preferences.push(`${promptText.format}: ${format}`);
  if (tone) preferences.push(`${promptText.tone}: ${tone}`);
  if (length) preferences.push(`${promptText.length}: ${length}`);
  if (preferences.length) lines.push(promptText.preferencesHeading, ...preferences.map(preference => `- ${preference}`));
  lines.push(promptText.clarification);
  return lines.join("\n");
}
