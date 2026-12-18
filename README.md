# Simple Prompt Generator

Simple Prompt Generator is a responsive, bilingual browser-based tool for creating task-focused prompts for ChatGPT in English or Turkish. Choose a task, add context and optional response preferences, then copy the generated prompt.

## Features

- Seven task categories with task-specific instructions and suggestions.
- English and Turkish interface and generated prompt languages, with the choice saved in the browser.
- Empty-by-default fields for task details, audience, format, tone, and length.
- Suggestions can be selected as chips or replaced with custom input.
- Prompt preview updates as details change; entered values are retained when switching tasks.
- Copy feedback with the Clipboard API and a `document.execCommand("copy")` fallback where supported.
- Responsive desktop and mobile layouts, keyboard-accessible controls, and visible focus states.

## Supported task categories

- Drafting
- Summarizing
- Explaining
- Planning
- Brainstorming
- Organizing
- Other

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript using native ES modules

There is no backend, framework, external API, or runtime dependency.

## Project structure

```text
.
├── assets/
│   └── favicon.svg
├── css/
│   └── styles.css
├── js/
│   ├── app.js
│   ├── prompt-builder.js
│   ├── task-config.js
│   └── translations.js
├── index.html
├── README.md
└── AGENTS.md
```

## Run locally with VS Code Live Server

1. Open the project folder in Visual Studio Code.
2. Install the **Live Server** extension if it is not already available.
3. Open `index.html`, then choose **Go Live** from the status bar or use **Open with Live Server** from the editor context menu.
4. Use the local URL opened by Live Server.

The app uses JavaScript modules, so serve it over HTTP instead of opening `index.html` directly with a `file://` URL.

## How prompt generation works

`js/task-config.js` defines stable task and field IDs. `js/translations.js` contains localized interface strings, task instructions, placeholders, and suggestions. `js/prompt-builder.js` assembles the selected task's localized instruction with the user's non-empty context and optional preferences. `js/app.js` connects the interface, preserves custom field values and selected suggestion meaning when switching languages, stores the language preference in `localStorage`, and updates the preview. No prompt is sent to a server or external API.

## Responsive design and mobile browsers

The CSS keeps a centered desktop layout, switches preference fields to one column on smaller screens, and allows task buttons and suggestion chips to wrap. The application uses standard HTML, CSS, and JavaScript APIs and includes a clipboard fallback for browsers where the Clipboard API is unavailable or restricted. Mobile browser behavior should be verified on the target devices before release; no physical device testing is claimed here.

## Clipboard

Copying first uses `navigator.clipboard.writeText()` in a secure context when available. If that path is unavailable or fails, the app attempts a temporary-textarea `document.execCommand("copy")` fallback. It reports success or failure in the page. The fallback may not work in every browser or security context.

## Future improvements

- Add automated unit and browser interaction tests.
- Verify layout and clipboard behavior on a wider range of browsers and physical mobile devices.
- Add a license after choosing the intended reuse terms.

## License

No license has been selected. Until a `LICENSE` file is added, reuse and redistribution are not granted by this project.
