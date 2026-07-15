export function validateLoginFields(email, password) {
  if (
    !email ||
    !email.toString().trim() ||
    !password ||
    !password.toString().trim()
  ) {
    return {
      valid: false,
      title: "Campos incompletos",
      message: "Ingresa tu correo y contraseña.",
    };
  }

  return { valid: true };
}
