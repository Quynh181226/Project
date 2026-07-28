type FormFieldProps = {
  label: string
  name: string
  type?: string
  required?: boolean
  placeholder?: string
  defaultValue?: string
}

export function FormField({ label, name, type = 'text', required, placeholder, defaultValue }: FormFieldProps) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-ink">
      {label}
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        defaultValue={defaultValue}
        className="min-h-12 rounded-lg border border-line bg-white px-4 text-base text-ink outline-none transition placeholder:text-muted/70 focus:border-primary focus:ring-4 focus:ring-primary/10"
      />
    </label>
  )
}

type TextAreaFieldProps = {
  label: string
  name: string
  required?: boolean
  placeholder?: string
  defaultValue?: string
}

export function TextAreaField({ label, name, required, placeholder, defaultValue }: TextAreaFieldProps) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-ink">
      {label}
      <textarea
        name={name}
        required={required}
        placeholder={placeholder}
        defaultValue={defaultValue}
        rows={5}
        className="rounded-lg border border-line bg-white px-4 py-3 text-base text-ink outline-none transition placeholder:text-muted/70 focus:border-primary focus:ring-4 focus:ring-primary/10"
      />
    </label>
  )
}

type SelectFieldProps = {
  label: string
  name: string
  required?: boolean
  options: Array<{ label: string; value: string }>
  defaultValue?: string
}

export function SelectField({ label, name, required, options, defaultValue }: SelectFieldProps) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-ink">
      {label}
      <select
        name={name}
        required={required}
        defaultValue={defaultValue}
        className="min-h-12 rounded-lg border border-line bg-white px-4 text-base text-ink outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}

type SubmitStateProps = {
  status: 'idle' | 'saving' | 'success' | 'error'
  errorMessage?: string
  successMessage: string
}

export function SubmitState({ status, errorMessage, successMessage }: SubmitStateProps) {
  if (status === 'idle') {
    return null
  }

  const stateClass = {
    saving: 'bg-sky-100 text-sky-800',
    success: 'bg-primary/10 text-primary-deep',
    error: 'bg-coral/10 text-coral',
  }[status]

  return (
    <p className={`rounded-lg px-4 py-3 text-sm font-semibold ${stateClass}`}>
      {status === 'saving' ? errorMessage || 'Đang xử lý...' : status === 'success' ? errorMessage || successMessage : errorMessage}
    </p>
  )
}
