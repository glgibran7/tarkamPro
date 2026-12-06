import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { LandingPage } from '../../features/auth/pages/LandingPage.jsx'

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
      </Routes>
    </BrowserRouter>
  )
}
