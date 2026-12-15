import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/Button'
import { CATEGORIES, STATUSES, validateInput, type InputErrors, type RecordInput } from '@/demos/management/logic'
import { categoryLabel, errorLabel, statusLabel, type ManagementStrings } from '@/demos/management/strings'
import { Field, SelectInput, TextInput } from '@/components/ui/Form'

interface Props {
  initial: RecordInput
  t: ManagementStrings
  onSubmit: (input: RecordInput) => void
  onCancel: () => void
}

export function RecordForm({ initial, t, onSubmit, onCancel }: Props) {
  const [values, setValues] = useState<RecordInput>(initial)
  const [errors, setErrors] = useState<InputErrors>({})

  const set = <K extends keyof RecordInput>(key: K, value: RecordInput[K]) => setValues((v) => ({ ...v, [key]: value }))
  const err = (key: keyof RecordInput) => (errors[key] ? errorLabel(t, errors[key]) : undefined)
  const aria = (key: keyof RecordInput) => ({
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': errors[key] ? `rec-${key}-error` : undefined,
  })

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const found = validateInput(values)
    setErrors(found)
    if (Object.keys(found).length === 0) onSubmit(values)
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <Field label={t.colName} htmlFor="rec-name" error={err('name')}>
        <TextInput id="rec-name" value={values.name} onChange={(e) => set('name', e.target.value)} {...aria('name')} />
      </Field>
      <Field label={t.owner} htmlFor="rec-owner" error={err('owner')}>
        <TextInput id="rec-owner" value={values.owner} onChange={(e) => set('owner', e.target.value)} {...aria('owner')} />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t.category} htmlFor="rec-category">
          <SelectInput id="rec-category" value={values.category} onChange={(e) => set('category', e.target.value as RecordInput['category'])}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{categoryLabel(t, c)}</option>
            ))}
          </SelectInput>
        </Field>
        <Field label={t.status} htmlFor="rec-status">
          <SelectInput id="rec-status" value={values.status} onChange={(e) => set('status', e.target.value as RecordInput['status'])}>
            {STATUSES.map((s) => (
              <option key={s} value={s}>{statusLabel(t, s)}</option>
            ))}
          </SelectInput>
        </Field>
        <Field label={t.value} htmlFor="rec-value" error={err('value')}>
          <TextInput id="rec-value" inputMode="decimal" value={values.value} onChange={(e) => set('value', e.target.value)} {...aria('value')} />
        </Field>
        <Field label={t.date} htmlFor="rec-date" error={err('date')}>
          <TextInput id="rec-date" type="date" value={values.date} onChange={(e) => set('date', e.target.value)} {...aria('date')} />
        </Field>
      </div>
      <div className="flex justify-end gap-3 pt-2">
        <Button variant="ghost" onClick={onCancel}>{t.cancel}</Button>
        <Button type="submit">{t.save}</Button>
      </div>
    </form>
  )
}
