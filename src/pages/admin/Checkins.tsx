import { useEffect, useState, useCallback } from "react"
import { useNavigate } from "react-router-dom"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { cn, formatTime, formatRelativeTime, getAvatarColor } from "@/lib/utils"
import { dypai } from "@/lib/dypai"
import { toast } from "sonner"
import {
  CheckCheck, Search, Zap, Users, CalendarDays, Loader2,
  ScanLine, Clock,
} from "lucide-react"

// ---------- Types ----------
interface CheckInRecord {
  id: string; checked_in_at: string
  member_id: string; name: string; plan: string; status: string
}
interface Stats { total_today: number; unique_today: number; total_week: number; total_month: number }
interface Member { id: string; name: string; plan: string; status: string; email: string }

const planColors: Record<string, string> = {
  Basic: "bg-sky-500/15 text-sky-400",
  Premium: "bg-orange-500/15 text-orange-400",
  VIP: "bg-amber-500/15 text-amber-400",
}

// ---------- Skeleton ----------
function RowSkeleton() {
  return (
    <div className="flex items-center gap-4 px-4 py-3.5">
      <div className="h-8 w-8 rounded-full skeleton-shimmer shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="h-3 w-32 rounded skeleton-shimmer" />
        <div className="h-3 w-20 rounded skeleton-shimmer" />
      </div>
      <div className="h-3 w-14 rounded skeleton-shimmer" />
    </div>
  )
}

// ---------- Component ----------
export function Checkins() {
  const navigate = useNavigate()
  const [checkins, setCheckins] = useState<CheckInRecord[]>([])
  const [stats, setStats] = useState<Stats>({ total_today: 0, unique_today: 0, total_week: 0, total_month: 0 })
  const [loading, setLoading] = useState(true)

  // Quick check-in
  const [memberSearch, setMemberSearch] = useState("")
  const [searchResults, setSearchResults] = useState<Member[]>([])
  const [searching, setSearching] = useState(false)
  const [checkingIn, setCheckingIn] = useState<string | null>(null)

  const loadCheckins = useCallback(async () => {
    setLoading(true)
    const { data } = await dypai.api.get("get-checkins-today")
    if (data) {
      setCheckins(data.checkins ?? [])
      setStats(data.stats ?? { total_today: 0, unique_today: 0, total_week: 0, total_month: 0 })
    }
    setLoading(false)
  }, [])

  useEffect(() => { loadCheckins() }, [loadCheckins])

  // Debounced member search
  useEffect(() => {
    if (!memberSearch.trim()) { setSearchResults([]); return }
    const timer = setTimeout(async () => {
      setSearching(true)
      const { data } = await dypai.api.get("search-members", {
        params: { q: memberSearch },
      })
      setSearchResults(Array.isArray(data) ? data : [])
      setSearching(false)
    }, 280)
    return () => clearTimeout(timer)
  }, [memberSearch])

  const handleCheckIn = async (member: Member) => {
    setCheckingIn(member.id)
    const { error } = await dypai.api.post("checkin-member", { member_id: member.id })
    if (error) { toast.error("Check-in failed"); setCheckingIn(null); return }
    toast.success(`${member.name} checked in!`)
    setCheckingIn(null)
    setMemberSearch("")
    setSearchResults([])
    loadCheckins()
  }

  const today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })

  return (
    <div className="space-y-6 animate-fade-in">

      {/* Date header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">{today}</h2>
          <p className="text-sm text-muted-foreground">Live check-in control</p>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-medium text-emerald-400">Live</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Today", value: stats.total_today, icon: CheckCheck, color: "bg-emerald-500/10 text-emerald-400" },
          { label: "Unique Members", value: stats.unique_today, icon: Users, color: "bg-violet-500/10 text-violet-400" },
          { label: "This Week", value: stats.total_week, icon: CalendarDays, color: "bg-sky-500/10 text-sky-400" },
          { label: "This Month", value: stats.total_month, icon: Zap, color: "bg-amber-500/10 text-amber-400" },
        ].map(({ label, value, icon: Icon, color }) => (
          <Card key={label}>
            <CardContent className="p-5 flex items-center gap-4">
              <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-lg", color)}>
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">{label}</p>
                <p className="text-2xl font-bold">{value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Today's check-in list */}
        <Card className="xl:col-span-2">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Today's Check-ins</CardTitle>
              <Badge variant="secondary">{checkins.length}</Badge>
            </div>
          </CardHeader>
          <div>
            <Separator className="bg-white/[0.04]" />
            {loading ? (
              <div>{Array.from({ length: 6 }).map((_, i) => <RowSkeleton key={i} />)}</div>
            ) : checkins.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <ScanLine className="h-8 w-8 text-muted-foreground mb-3" />
                <p className="text-sm font-medium">No check-ins yet today</p>
                <p className="text-xs text-muted-foreground mt-1">Use the panel on the right to register entries</p>
              </div>
            ) : (
              <div>
                {checkins.map((ci, i) => {
                  const color = getAvatarColor(ci.name)
                  const initials = ci.name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase()
                  return (
                    <div key={ci.id}>
                      <button
                        className="w-full flex items-center gap-4 px-4 py-3.5 hover:bg-white/[0.02] transition-colors text-left group"
                        onClick={() => navigate(`/members/${ci.member_id}`)}
                      >
                        <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold", color)}>
                          {initials}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium group-hover:text-primary transition-colors truncate">
                            {ci.name}
                          </p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium", planColors[ci.plan] ?? "bg-white/10 text-muted-foreground")}>
                              {ci.plan}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-right shrink-0">
                          <div>
                            <p className="text-sm font-medium">{formatTime(ci.checked_in_at)}</p>
                            <p className="text-xs text-muted-foreground">{formatRelativeTime(ci.checked_in_at)}</p>
                          </div>
                          <CheckCheck className="h-4 w-4 text-emerald-400 shrink-0" />
                        </div>
                      </button>
                      {i < checkins.length - 1 && <Separator className="bg-white/[0.04]" />}
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </Card>

        {/* Quick check-in panel */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Quick Check-in</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search member..."
                value={memberSearch}
                onChange={(e) => setMemberSearch(e.target.value)}
                className="pl-9"
                autoFocus
              />
              {searching && (
                <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground animate-spin" />
              )}
            </div>

            {searchResults.length > 0 ? (
              <div className="space-y-1">
                {searchResults.map((m) => {
                  const color = getAvatarColor(m.name)
                  const initials = m.name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase()
                  const isCheckingIn = checkingIn === m.id
                  return (
                    <div
                      key={m.id}
                      className="flex items-center gap-3 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2.5 hover:bg-white/[0.04] transition-colors"
                    >
                      <div className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold", color)}>
                        {initials}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{m.name}</p>
                        <span className={cn("inline-flex items-center rounded-full px-1.5 py-0 text-[10px] font-medium", planColors[m.plan] ?? "")}>
                          {m.plan}
                        </span>
                      </div>
                      <Button
                        size="sm"
                        className="h-7 px-2.5 text-xs shrink-0"
                        disabled={isCheckingIn || m.status === "expired"}
                        onClick={() => handleCheckIn(m)}
                      >
                        {isCheckingIn
                          ? <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          : <><Zap className="h-3.5 w-3.5 mr-1" />In</>
                        }
                      </Button>
                    </div>
                  )
                })}
              </div>
            ) : memberSearch && !searching ? (
              <p className="text-center text-sm text-muted-foreground py-6">No members found</p>
            ) : !memberSearch ? (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/[0.04] border border-white/[0.06] mb-3">
                  <ScanLine className="h-6 w-6 text-muted-foreground" />
                </div>
                <p className="text-sm text-muted-foreground">Type a name to find a member</p>
                <p className="text-xs text-muted-foreground mt-1">Then hit the button to register entry</p>
              </div>
            ) : null}

            {/* Last checked in */}
            {!memberSearch && checkins.length > 0 && (
              <div className="rounded-lg border border-emerald-500/15 bg-emerald-500/5 p-3">
                <p className="text-xs text-muted-foreground mb-1.5 flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" /> Last check-in
                </p>
                <div className="flex items-center gap-2">
                  <div className={cn("flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold", getAvatarColor(checkins[0].name))}>
                    {checkins[0].name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium truncate">{checkins[0].name}</p>
                  </div>
                  <span className="text-xs text-emerald-400 shrink-0">{formatTime(checkins[0].checked_in_at)}</span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

      </div>
    </div>
  )
}
