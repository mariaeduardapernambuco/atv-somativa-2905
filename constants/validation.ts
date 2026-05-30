export const validationRules = {
  name: {
    minLength: 3,
    maxLength: 50,
    pattern: /^[a-zA-ZÀ-ÿ\s]+$/,
  },
  email: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },
  password: {
    minLength: 6,
    maxLength: 50,
  },
} as const;

export const validationMessages = {
  name: {
    required: 'Nome é obrigatório',
    minLength: 'Nome deve ter pelo menos 3 caracteres',
    maxLength: 'Nome deve ter no máximo 50 caracteres',
    pattern: 'Nome deve conter apenas letras',
  },
  email: {
    required: 'Email é obrigatório',
    pattern: 'Email inválido',
  },
  password: {
    required: 'Senha é obrigatória',
    minLength: 'Senha deve ter pelo menos 6 caracteres',
    maxLength: 'Senha deve ter no máximo 50 caracteres',
  },
  confirmPassword: {
    required: 'Confirmação de senha é obrigatória',
    match: 'As senhas não coincidem',
  },
} as const;