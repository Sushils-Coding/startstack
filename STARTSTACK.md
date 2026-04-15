# StartStack — what this is

**StartStack** is a VS Code extension that scans your workspace for multiple Node.js apps (each with its own `package.json`), then starts them in **separate named terminals** with the right working directory and npm script.

It was implemented in TypeScript with four modules:

| File | Role |
|------|------|
| `src/extension.ts` | Registers the command, runs a scan on activation, and auto-starts only when **2+** runnable services exist. |
| `src/scanner.ts` | Finds every `package.json` under the workspace, excluding `node_modules`, `.git`, `dist`, and `build`. Ignores the **root** `package.json` so opening only a single app folder does nothing. |
| `src/detector.ts` | For each folder, picks the first script in order: `dev` → `start` → `serve`. Names terminals `folderName + emoji` (e.g. client → 🚀, server/api → 🔧, else ▶). |
| `src/terminalManager.ts` | Creates one terminal per service, reuses a terminal if one with the **same name** already exists. |

The manifest is `package.json` (command `StartStack: Start Project`, icon `assets/startstack.png`). Build output goes to `out/` via `npm run compile`.

---

## How to use it in an **existing** project

### 1. Install the extension

**While developing the extension**

- Open this `StartStack` folder in VS Code.
- Run `npm install` and `npm run compile` if you changed code.
- Press **F5** to open the **Extension Development Host**. In *that* window, open your real project folder.

**As a packaged extension**

- From this folder: `npx @vscode/vsce package` (install `vsce` globally if you prefer).
- In VS Code: **Extensions** → **⋯** → **Install from VSIX…** → pick the generated `.vsix`.

### 2. What your repo must look like

- Open the **repository root** that **contains** more than one Node package (not a single subfolder like `client` only).
- You need **at least two** nested `package.json` files (not counting the root), each with at least one of: **`dev`**, **`start`**, or **`serve`** in `scripts`.

Example layout that works:

```text
my-monorepo/
  package.json          ← optional; ignored for “counting” services
  apps/
    web/
      package.json      ← scripts.dev: "vite"
    api/
      package.json      ← scripts.start: "node index.js"
```

If you open only `apps/web`, StartStack will **not** auto-start (it needs multiple nested packages under the opened folder).

### 3. What happens when it runs

- **On load:** If the extension activates and finds **2+** runnable services, it starts them automatically.
- **Manual:** Command Palette (**Ctrl+Shift+P**) → **StartStack: Start Project** — same scan; if fewer than 2 services, you get an info message instead of starting.

### 4. Terminal behavior

- **One terminal per service**, `cwd` = that package’s folder.
- Commands: `npm run dev`, `npm start`, or `npm run serve` depending on which script was chosen.
- If a terminal with the **same name** already exists, it is **shown and reused** (no duplicate tab for the same service name).

### 5. Quick checklist for an existing monorepo

1. Clone/open the **top-level** folder in VS Code (with StartStack installed or F5 host).
2. Confirm at least **two** subprojects each have `package.json` with `dev`, `start`, or `serve`.
3. Reload the window or run **StartStack: Start Project** if auto-start did not fire (e.g. first open before files indexed).

---

## Build commands (from this repo)

```bash
npm install
npm run compile    # production build
npm run watch      # watch mode while editing
```

---

## Summary

| Situation | Behavior |
|-----------|----------|
| Workspace root has **2+** nested packages with runnable scripts | Auto-start on activation + command works |
| Only **one** nested runnable package | No auto-start; command shows a message |
| You open **only** a single package folder as the workspace | No services counted at root level → **nothing** runs |

This matches the design: multi-service repos get one terminal per app; single-app folders stay quiet.
