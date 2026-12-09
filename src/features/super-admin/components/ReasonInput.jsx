function ReasonInput({ value, onChange, required = true }) {
  return <label className="grid gap-2 text-sm">Alasan administratif<textarea className="min-h-20 rounded-md border border-border bg-background p-3" minLength={3} onChange={(event) => onChange(event.target.value)} required={required} value={value} /></label>
}

export { ReasonInput }
