export type ValidationFieldName =
  | 'first_name'
  | 'second_name'
  | 'login'
  | 'email'
  | 'password'
  | 'phone'

interface ValidationRule {
  regExp: RegExp
  error: string
}

export const VALIDATION_RULES: Record<ValidationFieldName, ValidationRule> = {
  first_name: {
    regExp: /^[A-ZА-ЯЁ][a-zа-яё-]*$/,
    error:
      'Первая буква заглавная, только латиница или кириллица, допустим дефис',
  },
  second_name: {
    regExp: /^[A-ZА-ЯЁ][a-zа-яё-]*$/,
    error:
      'Первая буква заглавная, только латиница или кириллица, допустим дефис',
  },
  login: {
    regExp: /^(?=.*[a-zA-Z])[a-zA-Z0-9_-]{3,20}$/,
    error: 'От 3 до 20 символов, латиница, цифры, дефис и подчёркивание',
  },
  email: {
    regExp: /^[a-zA-Z0-9_-]+@[a-zA-Z]+\.[a-zA-Z]+$/,
    error: 'Некорректный email (пример: user@mail.ru)',
  },
  password: {
    regExp: /^(?=.*[A-Z])(?=.*\d)[a-zA-Z\d\W_]{8,40}$/,
    error: 'От 8 до 40 символов, минимум одна заглавная буква и одна цифра',
  },
  phone: {
    regExp: /^\+?\d{10,15}$/,
    error: 'От 10 до 15 цифр, может начинаться с плюса',
  },
}

const FIELD_RULE_MAP: Record<string, ValidationFieldName> = {
  first_name: 'first_name',
  second_name: 'second_name',
  login: 'login',
  email: 'email',
  password: 'password',
  oldPassword: 'password',
  newPassword: 'password',
  phone: 'phone',
}

export function validateField(name: string, value: string): string {
  const ruleKey = FIELD_RULE_MAP[name]
  if (!ruleKey) {
    return ''
  }

  const rule = VALIDATION_RULES[ruleKey]
  return rule.regExp.test(value || '') ? '' : rule.error
}

export const antdValidator =
  (fieldName: string) => (_: unknown, value: string) => {
    const error = validateField(fieldName, value)
    return error ? Promise.reject(new Error(error)) : Promise.resolve()
  }
