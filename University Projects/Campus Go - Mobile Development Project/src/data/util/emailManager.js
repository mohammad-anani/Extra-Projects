export function validateEmailWithMessage(email) {
  if (typeof email !== "string") return "Email is not a string";
  if (!email?.length) return "Email required";

  const domain = "@ua.edu.lb";

  if (!email.endsWith(domain)) {
    return "Email must end with @ua.edu.lb";
  }

  const username = email.substring(0, email?.length - domain?.length);

  if (username?.length !== 9) {
    return "Email must contain exactly 9 digits before @ua.edu.lb";
  }

  if (Number.isNaN(Number(username))) {
    return "Email username must contain only numbers";
  }

  return "Valid";
}

export function validateEmail(email) {
  return validateEmailWithMessage(email) === "Valid";
}
