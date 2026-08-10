import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, User, Mail, Phone, Lock } from 'lucide-react'
import InputField from '../components/InputField'
import Logo from '../components/Logo'

const initialForm = { fullName: '', email: '', phone: '', password: '' }

export default function CreateAccount() {
  const navigate = useNavigate()
  const API_URL = import.meta.env.VITE_API_URL || '/api'
  const [form, setForm] = useState(initialForm)
  const [agreed, setAgreed] = useState(true)
  const [status, setStatus] = useState({ state: 'idle', message: '' })

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!agreed) {
      setStatus({ state: 'error', message: 'Please agree to the Terms & Conditions to continue.' })
      return
    }
    setStatus({ state: 'loading', message: '' })
    try {
      const res = await fetch(`${API_URL}/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Something went wrong')
      setStatus({ state: 'success', message: 'Account created. Welcome to HealthAid!' })
      setForm(initialForm)
    } catch (err) {
      setStatus({ state: 'error', message: err.message })
    }
  }

  return (
    <div className="phone-frame">
      <div className="flex items-center justify-between px-6 pt-6">
        <button
          onClick={() => navigate('/onboarding')}
          aria-label="Back"
          className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center text-ink-900"
        >
          <ChevronLeft size={20} />
        </button>
        <p className="text-xs text-slate-500">
          Already have an account? <span className="text-brand-600 font-semibold">Sign In</span>
        </p>
      </div>

      <div className="px-8 pt-4 flex flex-col items-center text-center">
        <Logo size={56} />
        <h1 className="mt-4 text-2xl font-bold text-ink-900">Create Account</h1>
        <p className="mt-1.5 text-sm text-slate-500">Let's get started with your health journey</p>
      </div>

      <form onSubmit={handleSubmit} className="flex-1 flex flex-col px-8 pt-7 gap-3.5">
        <InputField icon={User} placeholder="Full Name" value={form.fullName} onChange={update('fullName')} />
        <InputField icon={Mail} type="email" placeholder="Email Address" value={form.email} onChange={update('email')} />
        <InputField icon={Phone} type="tel" placeholder="Phone Number" value={form.phone} onChange={update('phone')} />
        <InputField icon={Lock} placeholder="Password" value={form.password} onChange={update('password')} isPassword />

        <label className="flex items-start gap-2.5 mt-1 text-[13px] text-slate-500 leading-snug">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-0.5 w-4 h-4 rounded accent-brand-600"
          />
          <span>
            I agree to the <span className="text-brand-600 font-medium">Terms &amp; Conditions</span> and{' '}
            <span className="text-brand-600 font-medium">Privacy Policy</span>
          </span>
        </label>

        {status.state === 'error' && <p className="text-sm text-red-500">{status.message}</p>}
        {status.state === 'success' && <p className="text-sm text-brand-700">{status.message}</p>}

        <button
          type="submit"
          disabled={status.state === 'loading'}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-brand-600 to-brand-500 text-white font-semibold shadow-lg shadow-brand-600/25 active:scale-[0.98] transition-transform disabled:opacity-60"
        >
          {status.state === 'loading' ? 'Creating account…' : 'Sign Up'}
        </button>

        <div className="flex items-center gap-3 my-1">
          <span className="h-px flex-1 bg-slate-200" />
          <span className="text-xs text-slate-400">or</span>
          <span className="h-px flex-1 bg-slate-200" />
        </div>

        <button
          type="button"
          className="w-full py-3.5 rounded-2xl border border-slate-200 flex items-center justify-center gap-2.5 text-[15px] font-medium text-ink-900"
        >
          <GoogleIcon /> Continue with Google
        </button>
        <button
          type="button"
          className="w-full py-3.5 rounded-2xl border border-slate-200 flex items-center justify-center gap-2.5 text-[15px] font-medium text-ink-900 mb-6"
        >
          <AppleIcon /> Continue with Apple
        </button>
      </form>
    </div>
  )
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.6 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34.1 6 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.3-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.6 15.9 18.9 13 24 13c3 0 5.8 1.1 7.9 3l5.7-5.7C34.1 6 29.3 4 24 4c-7.5 0-13.9 4.2-17.7 10.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.4 26.7 36 24 36c-5.3 0-9.6-3.4-11.3-8.1l-6.5 5C9.9 39.7 16.4 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.2-4.2 5.6l6.2 5.2C40.9 36.5 44 30.9 44 24c0-1.3-.1-2.3-.4-3.5z" />
    </svg>
  )
}

function AppleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="#111">
      <path d="M16.365 1.43c0 1.14-.415 2.05-1.246 2.73-.8.65-1.72.98-2.76.92-.05-1.1.42-2.06 1.24-2.75.83-.7 1.76-1.05 2.79-1.02.02.03.02.07-.02.12zM20.6 17.14c-.35.81-.77 1.56-1.28 2.25-.7.94-1.28 1.6-1.73 1.96-.7.6-1.44.9-2.24.91-.57 0-1.26-.16-2.06-.5-.8-.33-1.53-.5-2.2-.5-.7 0-1.45.17-2.26.5-.81.34-1.46.52-1.96.53-.77.03-1.53-.28-2.28-.92-.48-.4-1.09-1.08-1.83-2.06-.79-1.04-1.44-2.24-1.94-3.61-.54-1.48-.81-2.91-.81-4.3 0-1.59.34-2.96 1.03-4.11.54-.92 1.26-1.65 2.16-2.19.9-.53 1.87-.81 2.92-.83.6 0 1.4.19 2.4.55.99.36 1.63.55 1.9.55.2 0 .9-.21 2.1-.63 1.13-.39 2.08-.55 2.86-.49 2.11.17 3.7 1 4.75 2.5-1.89 1.14-2.83 2.75-2.81 4.8.02 1.6.6 2.94 1.73 4 .5.5 1.07.87 1.7 1.13-.14.4-.29.79-.44 1.14z" />
    </svg>
  )
}
