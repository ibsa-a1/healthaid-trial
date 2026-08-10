import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

export default function InputField({ icon: Icon, type = 'text', placeholder, value, onChange, isPassword = false }) {
  const [show, setShow] = useState(false)
  const resolvedType = isPassword ? (show ? 'text' : 'password') : type

  return (
    <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-100 transition-colors">
      <Icon size={19} className="text-brand-600 shrink-0" strokeWidth={2} />
      <input
        type={resolvedType}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full bg-transparent text-[15px] text-ink-900 placeholder:text-slate-400 outline-none"
      />
      {isPassword && (
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          className="text-slate-400 shrink-0"
          aria-label={show ? 'Hide password' : 'Show password'}
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      )}
    </div>
  )
}
