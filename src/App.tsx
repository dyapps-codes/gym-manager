import { Routes, Route, Navigate, Outlet } from "react-router-dom"
import { Loader2 } from "lucide-react"
import { ProtectedRoute } from "@dypai-ai/client-sdk/react"
import { AppLayout } from "@/components/layout/AppLayout"
import { Home } from "@/pages/public/Home"
import { Login } from "@/pages/auth/Login"
import { ForgotPassword } from "@/pages/auth/ForgotPassword"
import { ResetPassword } from "@/pages/auth/ResetPassword"
import { Dashboard } from "@/pages/admin/Dashboard"
import { Members } from "@/pages/admin/Members"
import { MemberProfile } from "@/pages/admin/MemberProfile"
import { Classes } from "@/pages/admin/Classes"
import { Checkins } from "@/pages/admin/Checkins"
import { Payments } from "@/pages/admin/Payments"
import { Settings } from "@/pages/admin/Settings"

function LoadingScreen() {
  return (
    <div className="flex h-screen items-center justify-center bg-background">
      <Loader2 className="h-6 w-6 animate-spin text-primary" />
    </div>
  )
}

export function App() {
  return (
    <Routes>
      {/* Public site */}
      <Route path="/" element={<Home />} />

      {/* Auth */}
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      {/* Admin (protected) */}
      <Route
        element={
          <ProtectedRoute
            loadingComponent={<LoadingScreen />}
            unauthenticatedComponent={<Navigate to="/login" replace />}
          >
            <Outlet />
          </ProtectedRoute>
        }
      >
        <Route path="/admin" element={<AppLayout appName="GymPro" />}>
          <Route index element={<Dashboard />} />
          <Route path="members" element={<Members />} />
          <Route path="members/:id" element={<MemberProfile />} />
          <Route path="classes" element={<Classes />} />
          <Route path="checkins" element={<Checkins />} />
          <Route path="payments" element={<Payments />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
