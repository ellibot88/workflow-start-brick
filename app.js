/*
 * Developer Best Practices & Security Guidelines
 *
 * 1. Code Quality:
 *    - Follow SOLID principles for clean and maintainable code.
 *    - Use consistent naming conventions and meaningful variable names.
 *    - Keep your code DRY (Don’t Repeat Yourself) by reusing logic.
 *    - Write unit tests to ensure code reliability and maintain high coverage.
 *
 * 2. Security:
 *    - Validate and sanitize all user inputs to prevent common attacks.
 *    - Implement secure authentication and session management practices.
 *    - Encrypt sensitive data both at rest and in transit.
 *    - Follow the principle of least privilege in access control.
 *    - Regularly update dependencies and apply security patches.
 *
 * 3. Performance:
 *    - Optimize critical code paths for performance.
 *    - Implement caching and lazy loading to improve responsiveness.
 *
 * 4. Version Control:
 *    - Follow a clear branching strategy (e.g., Git Flow).
 *    - Use descriptive commit messages and conduct code reviews before merging.
 *
 * For more information on secure coding practices, visit: https://owasp.org/
 */

// Constants
const START_BUTTON_LABEL = "Start Workflow";
const WORKFLOW_ID = "084fcda6-aec7-4b14-bc19-634df5c014d1";
const WORKFLOW_VERSION = "1.0.0";
const WORKFLOW_START_METHOD = "doubleAdditionStart";
const WORKFLOW_PARAMETERS = {
  number1: 7,
  number2: 5,
};

// Available globals
const DATASETS = ["dataset0"];
const startButton = document.getElementById("startWorkflowButton");
const output = document.getElementById("output");

// Initialize start button
startButton.innerText = START_BUTTON_LABEL;
startButton.onclick = startWorkflow;

// Function to start the workflow
async function startWorkflow() {
  const startURL = `/domo/workflow/v1/models/${WORKFLOW_ID}/versions/${WORKFLOW_VERSION}/${WORKFLOW_START_METHOD}/start`;
  try {
    const data = await domo.post(startURL, WORKFLOW_PARAMETERS);
    console.log(data);
    output.innerText = `Start: Success! - ${data.id}`;
  } catch (err) {
    console.error(err);
    output.innerText = `Start: Failed`;
  }
}
