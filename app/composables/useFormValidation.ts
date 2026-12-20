import { shallowRef } from 'vue'
import type { FormFieldName } from '~/types/form'

export function useFormValidation<T extends Record<string, unknown>>(values: T) {
  const errors = shallowRef<Partial<Record<FormFieldName<T>, string>>>({})
  function validate(rules: Partial<Record<FormFieldName<T>, (values: T) => string>>) {
    const next: Partial<Record<FormFieldName<T>, string>> = {}
    for (const key of Object.keys(rules) as FormFieldName<T>[]) {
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
