import { validationRules, validationMessages } from '../constants/validation';

export interface ValidationError {
  field: string;
  message: string;
}

export const validateName = (name: string): string | null => {
  if (!name.trim()) {
    return validationMessages.name.required;
  }
  if (name.trim().length < validationRules.name.minLength) {
    return validationMessages.name.minLength;
  }
  if (name.trim().length > validationRules.name.maxLength) {
    return validationMessages.name.maxLength;
  }
  if (!validationRules.name.pattern.test(name)) {
    return validationMessages.name.pattern;
  }
  return null;
};

export const validateEmail = (email: string): string | null => {
  if (!email.trim()) {
    return validationMessages.email.required;
  }
  if (!validationRules.email.pattern.test(email)) {
    return validationMessages.email.pattern;
  }
  return null;
};

export const validatePassword = (password: string): string | null => {
  if (!password) {
    return validationMessages.password.required;
  }
  if (password.length < validationRules.password.minLength) {
    return validationMessages.password.minLength;
  }
  if (password.length > validationRules.password.maxLength) {
    return validationMessages.password.maxLength;
  }
  return null;
};

export const validateConfirmPassword = (password: string, confirmPassword: string): string | null => {
  if (!confirmPassword) {
    return validationMessages.confirmPassword.required;
  }
  if (password !== confirmPassword) {
    return validationMessages.confirmPassword.match;
  }
  return null;
};

export const validateForm = <T extends Record<string, any>>(
  data: T,
  validations: Record<keyof T, (value: any) => string | null>
): ValidationError[] => {
  const errors: ValidationError[] = [];
  
  (Object.keys(validations) as Array<keyof T>).forEach((field) => {
    const error = validations[field](data[field]);
    if (error) {
      errors.push({ field: field as string, message: error });
    }
  });
  
  return errors;
};