import { useNavigate } from 'react-router-dom'
import { Shield, Stethoscope } from 'lucide-react'
import Logo from '../components/Logo'

export default function Splash() {
  const navigate = useNavigate()

  return (
    <div className="phone-frame">
      <div className="flex-1 flex flex-col items-center px-8 pt-14">
        <Logo size={76} />

        <h1 className="mt-6 text-3xl font-bold text-ink-900">
          Health<span className="text-brand-600">Aid</span>
        </h1>
        <p className="mt-2 text-sm text-slate-500">Your Health, Our Priority</p>

        <div className="mt-10 w-full flex-1 flex items-center justify-center relative">
          <div className="absolute inset-0 bg-gradient-to-b from-brand-50 to-transparent rounded-full blur-2xl opacity-70" />
          <svg viewBox="0 0 280 60" className="w-full relative z-10 text-brand-500">
            <polyline
              points="0,30 50,30 65,10 80,50 95,15 110,30 160,30 175,5 190,55 205,30 280,30"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div className="absolute bottom-4 flex items-center gap-8">
            <Shield size={34} className="text-brand-600" strokeWidth={1.6} fill="#ecfdf5" />
            <Stethoscope size={40} className="text-brand-500" strokeWidth={1.6} />
          </div>
        </div>

        <div className="flex items-center gap-2 mb-6">
          <span className="w-2 h-2 rounded-full bg-brand-600" />
          <span className="w-2 h-2 rounded-full bg-slate-300" />
          <span className="w-2 h-2 rounded-full bg-slate-300" />
        </div>
      </div>

      <div className="px-8 pb-9">
        <button
          onClick={() => navigate('/onboarding')}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-brand-600 to-brand-500 text-white font-semibold shadow-lg shadow-brand-600/25 active:scale-[0.98] transition-transform"
        >
          Get Started
        </button>
        <p className="text-center text-sm text-slate-500 mt-4">
          Already have an account?{' '}
          <button onClick={() => navigate('/signup')} className="text-brand-600 font-semibold">
            Sign In
          </button>
        </p>
      </div>
    </div>
  )
}
