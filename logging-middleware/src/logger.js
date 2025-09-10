"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Log = exports.initializeLogger = exports.Logger = void 0;
const validator_1 = require("./validator");
class Logger {
    constructor(config) {
        this.config = config;
    }
    async log(stack, level, packageName, message) {
        try {
            // Validate inputs
            const validatedInput = (0, validator_1.validateLogInput)(stack, level, packageName, message);
            // Prepare request body
            const requestBody = {
                stack: validatedInput.stack,
                level: validatedInput.level,
                package: validatedInput.package,
                message: validatedInput.message,
            };
            // Make API call
            const response = await fetch(`${this.config.apiUrl}/logs`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${this.config.accessToken}`,
                },
                body: JSON.stringify(requestBody),
            });
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const result = await response.json();
            return result;
        }
        catch (error) {
            if (error instanceof validator_1.ValidationError) {
                throw error;
            }
            throw new Error(`Failed to send log: ${error instanceof Error ? error.message : "Unknown error"}`);
        }
    }
}
exports.Logger = Logger;
// Global logger instance
let globalLogger = null;
const initializeLogger = (config) => {
    globalLogger = new Logger(config);
};
exports.initializeLogger = initializeLogger;
const Log = async (stack, level, packageName, message) => {
    try {
        if (!globalLogger) {
            console.warn("[Logger] Logger not initialized. Skipping log entry.");
            return null;
        }
        return await globalLogger.log(stack, level, packageName, message);
    }
    catch (error) {
        console.warn("[Logger] Failed to send log:", error instanceof Error ? error.message : "Unknown error");
        return null;
    }
};
exports.Log = Log;
//# sourceMappingURL=logger.js.map