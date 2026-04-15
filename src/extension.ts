import * as vscode from "vscode";
import { findPackageJsonFiles } from "./scanner";
import { detectServices, ServiceInfo } from "./detector";
import { startAllServices } from "./terminalManager";

async function scanAndStart(isAutoStart: boolean): Promise<void> {
  const packageJsonPaths = await findPackageJsonFiles();
  const services: ServiceInfo[] = detectServices(packageJsonPaths);

  if (services.length < 2) {
    if (!isAutoStart) {
      const count = services.length;
      vscode.window.showInformationMessage(
        count === 0
          ? "StartStack: No runnable services found."
          : "StartStack: Only 1 service found — skipping (need 2+)."
      );
    }
    return;
  }

  const names = services.map((s) => s.name).join(", ");
  vscode.window.showInformationMessage(
    `StartStack: Starting ${services.length} services — ${names}`
  );

  startAllServices(services);
}

export function activate(context: vscode.ExtensionContext): void {
  const command = vscode.commands.registerCommand("startstack.start", () => {
    scanAndStart(false);
  });

  context.subscriptions.push(command);

  scanAndStart(true);
}

export function deactivate(): void {}
