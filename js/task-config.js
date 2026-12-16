export const tasks = [
  {
    id: "drafting",
    label: "Drafting",
    instruction: "Create new content based on the user's brief.",
    contextLabel: "Brief",
    contextPlaceholder: "Describe what you want written and include any key details.",
    suggestions: {
      audience: ["My team", "A new team member", "Customers"],
      format: ["Email", "Announcement", "Message"],
      tone: ["Friendly", "Professional", "Conversational"],
      length: ["50 words", "100 words", "200 words"]
    }
  },
  {
    id: "summarizing",
    label: "Summarizing",
    instruction: "Summarize supplied source material, preserving key facts without inventing information.",
    contextLabel: "Source material or summary goal",
    contextPlaceholder: "Paste source material or describe what should be summarized.",
    suggestions: {
      audience: ["My team", "Executives", "A general audience"],
      format: ["Bullet points", "Short paragraph", "Key takeaways"],
      tone: ["Clear", "Professional", "Simple"],
      length: ["50 words", "100 words", "200 words"]
    }
  },
  {
    id: "explaining",
    label: "Explaining",
    instruction: "Explain the topic at a level appropriate for the specified audience.",
    contextLabel: "Topic or concept",
    contextPlaceholder: "What topic or concept should be explained?",
    suggestions: {
      audience: ["My team", "A new team member", "Customers"],
      format: ["Email", "Bullet points", "Checklist", "Short explanation"],
      tone: ["Friendly", "Professional", "Conversational"],
      length: ["50 words", "100 words", "200 words"]
    }
  },
  {
    id: "planning",
    label: "Planning",
    instruction: "Create actionable, logically ordered steps based on the user's goal and constraints.",
    contextLabel: "Goal and constraints",
    contextPlaceholder: "Describe the goal and any constraints or deadlines.",
    suggestions: {
      audience: ["Myself", "My team", "A project group"],
      format: ["Step-by-step plan", "Timeline", "Checklist"],
      tone: ["Practical", "Professional", "Encouraging"],
      length: ["Brief", "Detailed", "Around 100 words"]
    }
  },
  {
    id: "brainstorming",
    label: "Brainstorming",
    instruction: "Generate distinct, relevant ideas and organize them clearly.",
    contextLabel: "Topic or challenge",
    contextPlaceholder: "What topic, opportunity, or challenge should we explore?",
    suggestions: {
      audience: ["My team", "Customers", "A general audience"],
      format: ["List of ideas", "Grouped themes", "Pros and cons"],
      tone: ["Creative", "Playful", "Practical"],
      length: ["5 ideas", "10 ideas", "15 ideas"]
    }
  },
  {
    id: "organizing",
    label: "Organizing",
    instruction: "Structure supplied information while preserving its original meaning.",
    contextLabel: "Information to organize",
    contextPlaceholder: "Paste or describe the information you want organized.",
    suggestions: {
      audience: ["Myself", "My team", "A project group"],
      format: ["Table", "Bullet points", "Checklist"],
      tone: ["Clear", "Concise", "Professional"],
      length: ["Brief", "Detailed", "Around 100 words"]
    }
  },
  {
    id: "other",
    label: "Other",
    instruction: "Use the user's task description as the primary instruction and complete that task.",
    contextLabel: "Task description",
    contextPlaceholder: "Describe the task you want completed.",
    suggestions: {
      audience: ["Myself", "My team", "Customers"],
      format: ["Bullet points", "Email", "Short explanation"],
      tone: ["Friendly", "Professional", "Conversational"],
      length: ["Brief", "Around 100 words", "Detailed"]
    }
  }
];

export const fields = [
  { id: "context", label: "What do you want to accomplish?", type: "textarea" },
  { id: "audience", label: "Audience", type: "text", placeholder: "e.g., customers" },
  { id: "format", label: "Format", type: "text", placeholder: "e.g., a short explanation" },
  { id: "tone", label: "Tone", type: "text", placeholder: "e.g., professional" },
  { id: "length", label: "Length", type: "text", placeholder: "e.g., around 100 words" }
];
