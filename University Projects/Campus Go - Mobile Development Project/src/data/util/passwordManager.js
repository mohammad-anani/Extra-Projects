import * as Crypto from "expo-crypto";

export function validatePasswordWithMessage(password) {
  if (typeof password !== "string") return "Password is not a string";

  if (!password?.length) return "Password Required";
  if (password?.length < 8) return "Minimum password length is 8";

  let hasUppercase = false;
  let hasLowerCase = false;
  let hasDigit = false;
  let hasSpecial = false;

  for (const char of password) {
    if (hasUppercase && hasLowerCase && hasDigit && hasSpecial) break;

    if (char >= "a" && char <= "z") {
      hasLowerCase = true;
      continue;
    }

    if (char >= "A" && char <= "Z") {
      hasUppercase = true;
      continue;
    }

    if (char >= "0" && char <= "9") {
      hasDigit = true;
      continue;
    }

    hasSpecial = true;
  }

  if (!hasUppercase) return "Password must have an uppercase letter";
  if (!hasLowerCase) return "Password must have a lowercase letter";
  if (!hasDigit) return "Password must have a digit";
  if (!hasSpecial) return "Password must have a special character";

  return "Valid";
}

export function validatePassword(password) {
  return validatePasswordWithMessage(password) === "Valid";
}

export async function hashPassword(password) {
  const salt = Crypto.randomUUID();
  const hash = await Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    salt + password,
  );
  return `${salt}$${hash}`;
}

export async function verifyPassword(password, hashedPassword) {
  const [salt, hash] = hashedPassword.split("$");
  const newHash = await Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    salt + password,
  );
  return newHash === hash;
}
