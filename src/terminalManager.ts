import * as vscode from "vscode";
import { ServiceInfo } from "./detector";

function findExistingTerminal(name: string): vscode.Terminal | undefined {
  return vscode.window.terminals.find((t) => t.name === name);
}

export function startService(service: ServiceInfo): vscode.Terminal {
  const existing = findExistingTerminal(service.name);
  if (existing) {
    existing.show(true);
    return existing;
  }

  const terminal = vscode.window.createTerminal({
    name: service.name,
    cwd: service.cwd,
  });

  terminal.show(true);
  terminal.sendText(service.command);

  return terminal;
}

export function startAllServices(services: ServiceInfo[]): void {
  for (const service of services) {
    startService(service);
  }
}
