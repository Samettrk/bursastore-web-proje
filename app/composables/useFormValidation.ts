import { shallowRef } from 'vue'
export function useFormValidation<T extends Record<string, unknown>>(values: T) {
  type Name = Extract<keyof T, string>
  const errors = shallowRef<Partial<Record<Name,string>>>({})
  function validate(rules: Partial<Record<Name,(values: T) => string>>) {
    const next: Partial<Record<Name,string>> = {}
    for (const key of Object.keys(rules) as Name[]) {
      const problem = rules[key]?.(values)
      if (problem) next[key] = problem
    }
    errors.value = next
    return Object.keys(next).length === 0
  }
  return { errors, validate }
}
export const validEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
export const validPhone = (value: string) => /^(?:90)?5\d{9}$/.test(value.replace(/\D/g,'').replace(/^0/,''))
