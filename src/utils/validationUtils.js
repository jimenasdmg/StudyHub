export function isValidEmail(value) {
  if (!value) return false;
  const email = value.toString().trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function isStrongPassword(value) {
  if (!value) return false;
  // At least 8 chars, one uppercase, one digit
  const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
  return passwordRegex.test(value);
}
