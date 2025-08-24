const Ajv = require("ajv");
const readline = require("readline");

// Create an instance of Ajv
const ajv = new Ajv();

// Define your JSON schema
const schema = {
    type: "object",
    properties: {
        name: { type: "string", pattern: "^[A-Za-z]+$" },
        age: { type: "integer", minimum: 0 },
        gender: { type: "string", enum: ["male", "female", "other"] }
    },
    required: ["name", "age", "gender"],
    additionalProperties: false
};

// Set up readline interface for user input
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Prompt the user for each field
rl.question("Enter your name: ", (name) => {
    rl.question("Enter your age: ", (age) => {
        rl.question("Enter your gender (male, female, other): ", (gender) => {
            // Convert age to integer
            age = parseInt(age, 10);

            // Create the data object with the user input
            const data = {
                name: name,
                age: age,
                gender: gender
            };

            // Validate the data against the schema
            const validate = ajv.compile(schema);
            const valid = validate(data);

            // Output validation result
            if (valid) {
                console.log("JSON is valid!");
            } else {
                console.log("JSON is invalid:", validate.errors);
            }

            // Close the readline interface
            rl.close();
        });
    });
});