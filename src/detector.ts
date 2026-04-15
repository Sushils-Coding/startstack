import * as fs from "fs";
import * as path from "path";

const SCRIPT_PRIORITY = ["dev", "start", "serve"] as const;

export interface ServiceInfo {
  name: string;
  cwd: string;
  script: string;
  command: string;
}

function getEmoji(folderName: string): string {
  const lower = folderName.toLowerCase();
  if (["frontend", "client", "web", "app"].includes(lower)) {
    return "🚀";
  }
  if (["backend", "server", "api"].includes(lower)) {
    return "🔧";
  }
  return "▶";
}

export function detectService(packageJsonPath: string): ServiceInfo | null {
  try {
    const raw = fs.readFileSync(packageJsonPath, "utf-8");
    const pkg = JSON.parse(raw);
    const scripts: Record<string, string> | undefined = pkg.scripts;

    if (!scripts) {
      return null;
    }

    for (const key of SCRIPT_PRIORITY) {
      if (scripts[key]) {
        const cwd = path.dirname(packageJsonPath);
        const folderName = path.basename(cwd);
        const command =
          key === "start" ? `npm start` : `npm run ${key}`;

        return {
          name: `${folderName} ${getEmoji(folderName)}`,
          cwd,
          script: key,
          command,
        };
      }
    }
  } catch {
    // malformed package.json — skip
  }

  return null;
}

export function detectServices(packageJsonPaths: string[]): ServiceInfo[] {
  return packageJsonPaths
    .map(detectService)
    .filter((s): s is ServiceInfo => s !== null);
}
