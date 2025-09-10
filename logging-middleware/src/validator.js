"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateLogInput = exports.ValidationError = void 0;
const constants_1 = require("./constants");
class ValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = "ValidationError";
    }
}
exports.ValidationError = ValidationError;
const validateLogInput = (stack, level, packageName, message) => {
    // Validate stack
    if (!constants_1.ALLOWED_STACKS.includes(stack)) {
        throw new ValidationError(`Invalid stack: ${stack}. Allowed values: ${constants_1.ALLOWED_STACKS.join(", ")}`);
    }
    // Validate level
    if (!constants_1.ALLOWED_LEVELS.includes(level)) {
        throw new ValidationError(`Invalid level: ${level}. Allowed values: ${constants_1.ALLOWED_LEVELS.join(", ")}`);
    }
    // Validate package
    const allowedPackages = (0, constants_1.getAllowedPackages)(stack);
    if (!allowedPackages.includes(packageName)) {
        throw new ValidationError(`Invalid package: ${packageName} for stack: ${stack}. Allowed values: ${allowedPackages.join(", ")}`);
    }
    // Validate message
    if (!message || typeof message !== "string" || message.trim().length === 0) {
        throw new ValidationError("Message is required and must be a non-empty string");
    }
    return {
        stack: stack,
        level: level,
        package: packageName,
        message: message.trim(),
    };
};
exports.validateLogInput = validateLogInput;
//# sourceMappingURL=validator.js.map