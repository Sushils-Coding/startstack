# StartStack

StartStack is a VS Code extension that scans your workspace for multiple Node.js apps, then starts each runnable service in its own terminal with the correct working directory and npm script.

## Features

- Finds nested `package.json` files in the current workspace.
- Ignores `node_modules`, `.git`, `dist`, and `build` folders.
- Skips the root `package.json` so single-package folders stay quiet.
- Chooses the first available script in this order: `dev`, `start`, `serve`.
- Reuses an existing terminal if a service with the same name is already open.
- Auto-starts only when it finds 2 or more runnable services.

## Commands

- `StartStack: Start Project`

## How it works

When the extension activates, it scans the opened workspace for runnable Node.js services. If it finds at least two, it starts them automatically in separate named terminals. You can also run the command manually from the Command Palette.

## Requirements

- Open the repository root, not a single app folder.
- Have at least two nested `package.json` files with one of these scripts: `dev`, `start`, or `serve`.

## Example

```text
my-monorepo/
  package.json
  apps/
    web/
      package.json
    api/
      package.json
```

## Build

```bash
npm install
npm run compile
npm run watch
```

## Publishing

To publish on the VS Code Marketplace, package the extension with `vsce`, then publish it using a Marketplace publisher account and personal access token.
