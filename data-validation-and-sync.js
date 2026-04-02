// data-validation-and-sync.js

// Comprehensive data validation and conflict resolution for multi-user scenarios

// 1. Validation Rules for Form Inputs
function validateFormInput(input) {
    const errors = [];

    // Example validation rules
    if (!input.name || input.name.length < 3) {
        errors.push("Name must be at least 3 characters long.");
    }
    if (!input.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) {
        errors.push("Email is not valid.");
    }
    if (input.age && (input.age < 0 || input.age > 120)) {
        errors.push("Age must be a positive number and less than 120.");
    }

    return errors;
}

// 2. Conflict Detection
function detectConflict(existingData, newData) {
    // Example conflict detection logic
    return existingData.some(existing => existing.id === newData.id && existing.value !== newData.value);
}

// 3. Automatic Resolution Strategies
function resolveConflict(existingData, newData) {
    // Example resolution strategy: keep the latest
    return newData.timestamp > existingData.timestamp ? newData : existingData;
}

// 4. Audit Logging
function logAudit(action, userDetails) {
    const timestamp = new Date().toISOString();
    const logEntry = `${timestamp} - User: ${userDetails.login}, Action: ${action}`;
    console.log(logEntry); // Replace with a logging service in production
}

// Example usage
const userInput = { name: "John", email: "john@example.com", age: 25 };  
const validationErrors = validateFormInput(userInput);
if (validationErrors.length) {
    console.error("Validation Errors:", validationErrors);
} else {
    // Proceed with the operation
}

