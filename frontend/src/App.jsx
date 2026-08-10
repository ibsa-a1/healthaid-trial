import { Routes, Route, Navigate } from 'react-router-dom'
import Splash from './screens/Splash'
import Onboarding from './screens/Onboarding'
import CreateAccount from './screens/CreateAccount'

export default function App() {
  return (
    <div className="app-shell">
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/signup" element={<CreateAccount />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}
