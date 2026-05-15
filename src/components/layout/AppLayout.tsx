import { Outlet, useLocation, useNavigate } from "react-router-dom"
import { Sidebar } from "./Sidebar"
import { ChevronRight } from "lucide-react"
import { useAuth } from "@dypai-ai/client-sdk/react"
import { getAvatarColor } from "@/lib/utils"

const pageTitles: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/members": "Members",
  "/admin/classes": "Classes",
  "/admin/checkins": "Check-ins",
  "/admin/payments": "Payments",
  "/admin/settings": "Settings",
}

function getPageInfo(pathname: string) {
  if (pathname.startsWith("/admin/members/")) {
    return {
      title: "Member Profile",
      breadcrumbs: [
        { label: "Home", href: "/admin" },
        { label: "Members", href: "/admin/members" },
        { label: "Profile", href: pathname },
      ],
    }
  }
  const title = pageTitles[pathname] ?? "Page"
  return {
    title,
    breadcrumbs: pathname === "/admin"
      ? [{ label: "Dashboard", href: "/admin" }]
      : [{ label: "Home", href: "/admin" }, { label: title, href: pathname }],
  }
}

interface AppLayoutProps {
  appName?: string
}

export function AppLayout({ appName }: AppLayoutProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, signOut } = useAuth()

  const { title: pageTitle, breadcrumbs } = getPageInfo(location.pathname)
  const userEmail = user?.email ?? ""

  const handleLogout = async () => {
    await signOut()
    navigate("/login")
  }

  const avatarColor = getAvatarColor(userEmail || "A")
  const initials = userEmail ? userEmail.charAt(0).toUpperCase() : "A"

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar onLogout={handleLogout} appName={appName} userEmail={userEmail} />

      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Top bar */}
        <header className="flex items-center justify-between h-16 px-6 lg:px-8 border-b border-border shrink-0">
          <div className="pl-12 lg:pl-0">
            <nav className="flex items-center gap-1.5 text-xs text-muted-foreground mb-0.5">
              {breadcrumbs.map((crumb, i) => (
                <span key={crumb.href} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight className="h-3 w-3" />}
                  <span className={i === breadcrumbs.length - 1 ? "text-foreground" : ""}>
                    {crumb.label}
                  </span>
                </span>
              ))}
            </nav>
            <h1 className="text-lg font-semibold tracking-tight">{pageTitle}</h1>
          </div>

          <div className="flex items-center gap-3">
            <div className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ${avatarColor}`}>
              {initials}
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">
          <div className="p-6 lg:p-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
