export function validateName(name) {
  if (!name || name.toString().trim().length < 3) {
    return {
      valid: false,
      title: "Nombre inválido",
      message: "Ingresa tu nombre completo.",
    };
  }
  return { valid: true };
}

import { isValidEmail, isStrongPassword } from "../../utils/validationUtils";

export function validateEmail(email) {
  if (!isValidEmail(email)) {
    return {
      valid: false,
      title: "Correo inválido",
      message: "Ingresa un correo electrónico válido.",
    };
  }
  return { valid: true };
}

export function validatePassword(password) {
  if (!isStrongPassword(password)) {
    return {
      valid: false,
      title: "Contraseña insegura",
      message: "Debe tener al menos 8 caracteres, una mayúscula y un número.",
    };
  }
  return { valid: true };
}

export function validateConfirmPassword(password, confirm) {
  if (password !== confirm) {
    return {
      valid: false,
      title: "Contraseñas diferentes",
      message: "Las contraseñas no coinciden.",
    };
  }
  return { valid: true };
}
