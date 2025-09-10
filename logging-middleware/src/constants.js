"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllowedPackages = exports.SHARED_PACKAGES = exports.FRONTEND_PACKAGES = exports.BACKEND_PACKAGES = exports.ALLOWED_STACKS = exports.ALLOWED_LEVELS = void 0;
exports.ALLOWED_LEVELS = ["debug", "info", "warn", "error", "fatal"];
exports.ALLOWED_STACKS = ["backend", "frontend"];
exports.BACKEND_PACKAGES = [
    "cache",
    "controller",
    "cron_job",
    "db",
    "domain",
    "handler",
    "repository",
    "route",
    "service",
];
exports.FRONTEND_PACKAGES = ["api", "component", "hook", "page", "state", "style"];
exports.SHARED_PACKAGES = ["auth", "config", "middleware", "utils"];
const getAllowedPackages = (stack) => {
    if (stack === "backend") {
        return [...exports.BACKEND_PACKAGES, ...exports.SHARED_PACKAGES];
    }
    if (stack === "frontend") {
        return [...exports.FRONTEND_PACKAGES, ...exports.SHARED_PACKAGES];
    }
    return [];
};
exports.getAllowedPackages = getAllowedPackages;
//# sourceMappingURL=constants.js.map