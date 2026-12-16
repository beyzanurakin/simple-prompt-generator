const clean = value => typeof value === "string" ? value.trim() : "";

export function buildPrompt(task, values) {
  const context = clean(values.context);
  const audience = clean(values.audience || "");
  const format = clean(values.format || "");
  const tone = clean(values.tone || "");
  const length = clean(values.length || "");

  const lines = [task.instruction];
  if (context) lines.push(`${task.contextLabel}: ${context}`);
  if (audience) lines.push(`Audience: ${audience}`);

  const preferences = [];
  if (format) preferences.push(`Format: ${format}`);
  if (tone) preferences.push(`Tone: ${tone}`);
  if (length) preferences.push(`Length: ${length}`);
  if (preferences.length) lines.push("Response preferences:", ...preferences.map(preference => `- ${preference}`));
  lines.push("Ask concise clarifying questions only if essential information is missing. Do not invent facts, context, or constraints.");
  return lines.join("\n");
}
