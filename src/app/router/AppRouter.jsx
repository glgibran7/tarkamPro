import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { LandingPage } from '../../features/auth/pages/LandingPage.jsx'
import { UIPreviewPage } from '../../features/ui-preview/pages/UIPreviewPage.jsx'

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        {import.meta.env.DEV && <Route path="/dev/ui-preview" element={<UIPreviewPage />} />}
      </Routes>
    </BrowserRouter>
  )
}
