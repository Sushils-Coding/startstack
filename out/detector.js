"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.detectService = detectService;
exports.detectServices = detectServices;
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const SCRIPT_PRIORITY = ["dev", "start", "serve"];
function getEmoji(folderName) {
    const lower = folderName.toLowerCase();
    if (["frontend", "client", "web", "app"].includes(lower)) {
        return "🚀";
    }
    if (["backend", "server", "api"].includes(lower)) {
        return "🔧";
    }
    return "▶";
}
function detectService(packageJsonPath) {
    try {
        const raw = fs.readFileSync(packageJsonPath, "utf-8");
        const pkg = JSON.parse(raw);
        const scripts = pkg.scripts;
        if (!scripts) {
            return null;
        }
        for (const key of SCRIPT_PRIORITY) {
            if (scripts[key]) {
                const cwd = path.dirname(packageJsonPath);
                const folderName = path.basename(cwd);
                const command = key === "start" ? `npm start` : `npm run ${key}`;
                return {
                    name: `${folderName} ${getEmoji(folderName)}`,
                    cwd,
                    script: key,
                    command,
                };
            }
        }
    }
    catch {
        // malformed package.json — skip
    }
    return null;
}
function detectServices(packageJsonPaths) {
    return packageJsonPaths
        .map(detectService)
        .filter((s) => s !== null);
}
//# sourceMappingURL=detector.js.map