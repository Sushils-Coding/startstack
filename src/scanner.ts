import * as vscode from "vscode";
import * as path from "path";

const IGNORED_DIRS = ["node_modules", ".git", "dist", "build"];

export async function findPackageJsonFiles(): Promise<string[]> {
  const workspaceFolders = vscode.workspace.workspaceFolders;
  if (!workspaceFolders) {
    return [];
  }

  const files = await vscode.workspace.findFiles(
    "**/package.json",
    `{${IGNORED_DIRS.map((d) => `**/${d}/**`).join(",")}}`
  );

  const rootPaths = workspaceFolders.map((f) => f.uri.fsPath);

  return files
    .map((f) => f.fsPath)
    .filter((filePath) => {
      const dir = path.dirname(filePath);
      return !rootPaths.includes(dir);
    });
}
