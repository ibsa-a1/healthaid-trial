import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import DoctorIllustration from "../components/DoctorIllustration";

export default function Onboarding() {
  const navigate = useNavigate();

  return (
    <div className="phone-frame">
      <div className="flex justify-end px-6 pt-6">
        <button
          onClick={() => navigate("/signup")}
          className="text-sm text-slate-500 font-medium"
        >
          Skip
        </button>
      </div>

      <div className="px-8 pt-4">
        <h1 className="text-[28px] leading-tight font-bold text-ink-900">
          Welcome to <span className="block text-brand-600">HealthAid</span>
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-slate-500">
          Your personal health companion. Track, consult and take control of
          your well-being.
        </p>
      </div>

      <div className="flex-1 flex items-center justify-center px-10 mt-2">
        <div className="w-full max-w-[280px] aspect-square">
          <DoctorIllustration />
        </div>
      </div>

      <div className="px-8 pb-9">
        <div className="relative flex items-center justify-end">
          <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-brand-600" />
            <span className="w-2 h-2 rounded-full bg-slate-300" />
            <span className="w-2 h-2 rounded-full bg-slate-300" />
          </div>
          <button
            onClick={() => navigate("/signup")}
            aria-label="Next"
            className="w-14 h-14 rounded-full bg-gradient-to-br from-brand-600 to-brand-500 text-white flex items-center justify-center shadow-lg shadow-brand-600/30 active:scale-95 transition-transform"
          >
            <ArrowRight size={22} strokeWidth={2.4} />
          </button>
        </div>
      </div>
    </div>
  );
}
