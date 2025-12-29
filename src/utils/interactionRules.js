export function validateAction(step, actionData) {
  if (step.action !== actionData.type) {
    return {
      correct: false,
      message: "Wrong type of action for this step."
    };
  }

  if (step.action === "click" && actionData.target !== step.target) {
    return {
      correct: false,
      message: `Try interacting with the ${step.target}.`
    };
  }

  if (step.action === "drag") {
    if (
      actionData.source !== step.source ||
      actionData.target !== step.target
    ) {
      return {
        correct: false,
        message: `Drag ${step.source} to ${step.target}.`
      };
    }
  }

  return {
    correct: true,
    message: step.explanation
  };
}
