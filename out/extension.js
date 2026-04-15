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
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = __importStar(require("vscode"));
const scanner_1 = require("./scanner");
const detector_1 = require("./detector");
const terminalManager_1 = require("./terminalManager");
async function scanAndStart(isAutoStart) {
    const packageJsonPaths = await (0, scanner_1.findPackageJsonFiles)();
    const services = (0, detector_1.detectServices)(packageJsonPaths);
    if (services.length < 2) {
        if (!isAutoStart) {
            const count = services.length;
            vscode.window.showInformationMessage(count === 0
                ? "StartStack: No runnable services found."
                : "StartStack: Only 1 service found — skipping (need 2+).");
        }
        return;
    }
    const names = services.map((s) => s.name).join(", ");
    vscode.window.showInformationMessage(`StartStack: Starting ${services.length} services — ${names}`);
    (0, terminalManager_1.startAllServices)(services);
}
function activate(context) {
    const command = vscode.commands.registerCommand("startstack.start", () => {
        scanAndStart(false);
    });
    context.subscriptions.push(command);
    scanAndStart(true);
}
function deactivate() { }
//# sourceMappingURL=extension.js.map