import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { LandingPage } from '../../features/auth/pages/LandingPage.jsx'
import { LoginPage } from '../../features/auth/pages/LoginPage.jsx'
import { ForgotPasswordPage } from '../../features/auth/pages/ForgotPasswordPage.jsx'
import { ResetPasswordPage } from '../../features/auth/pages/ResetPasswordPage.jsx'
import { AccessDashboardPage } from '../../features/auth/pages/AccessDashboardPage.jsx'
import { ProvisionOrganizerPage } from '../../features/organizers/pages/ProvisionOrganizerPage.jsx'
import { UIPreviewPage } from '../../features/ui-preview/pages/UIPreviewPage.jsx'
import { RequireAuth } from './RequireAuth.jsx'
import { RequireRole } from './RequireRole.jsx'
import { AdminShell } from '../../features/super-admin/components/AdminShell.jsx'
import { SuperAdminDashboardPage } from '../../features/super-admin/pages/SuperAdminDashboardPage.jsx'
import { OrganizersPage } from '../../features/super-admin/pages/OrganizersPage.jsx'
import { OrganizerDetailPage } from '../../features/super-admin/pages/OrganizerDetailPage.jsx'
import { SubscriptionsPage } from '../../features/super-admin/pages/SubscriptionsPage.jsx'
import { TournamentsPage } from '../../features/super-admin/pages/TournamentsPage.jsx'
import { ActivityPage } from '../../features/super-admin/pages/ActivityPage.jsx'

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route element={<RequireAuth />}>
          <Route path="/super-admin" element={<RequireRole allowedRoles={['super_admin']} />}>
            <Route element={<AdminShell />}>
              <Route index element={<SuperAdminDashboardPage />} />
              <Route path="organizers" element={<OrganizersPage />} />
              <Route path="organizers/:organizerId" element={<OrganizerDetailPage />} />
              <Route path="subscriptions" element={<SubscriptionsPage />} />
              <Route path="tournaments" element={<TournamentsPage />} />
              <Route path="activity" element={<ActivityPage />} />
            </Route>
            <Route path="organizers/new" element={<ProvisionOrganizerPage />} />
          </Route>
          <Route path="/organizer" element={<RequireRole allowedRoles={['organizer']} />}>
            <Route index element={<AccessDashboardPage role="organizer" />} />
          </Route>
        </Route>
        {import.meta.env.DEV && <Route path="/dev/ui-preview" element={<UIPreviewPage />} />}
      </Routes>
    </BrowserRouter>
  )
}
