import { useEffect, useState, useCallback } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from "@/components/ui/dialog"
import { cn, formatDate, formatTime, formatRelativeTime, formatCurrency, getAvatarColor } from "@/lib/utils"
import { dypai } from "@/lib/dypai"
import { toast } from "sonner"
import {
  ArrowLeft, Zap, CalendarDays, DollarSign, Clock, Plus, X,
  Loader2, CheckCheck, Users, CalendarCheck,
} from "lucide-react"

// ---------- Types ----------
interface MemberDetail {
  id: string; name: string; email: string; phone: string
  plan: "Basic" | "Premium" | "VIP"; status: "active" | "expired" | "frozen"
  join_date: string; notes: string; membership_end_date: string | null
  total_checkins: number; enrolled_classes: number
  total_paid: number; days_member: number
}
interface CheckIn { id: string; checked_in_at: string }
interface EnrolledClass {
  id: string; name: string; instructor: string
  day: string; time: string; capacity: number; enrolled: number
}
interface Payment { id: string; amount: number; plan: string; months: number; payment_date: string; notes: string | null }
interface GymClass { id: string; name: string; instructor: string; day: string; time: string; capacity: number; enrolled: number }

// ---------- Constants ----------
const PLAN_PRICES = { Basic: 29.99, Premium: 49.99, VIP: 79.99 } as const
const statusVariant: Record<string, "success" | "secondary" | "warning"> = { active: "success", expired: "secondary", frozen: "warning" }
const planColors: Record<string, string> = {
  Basic: "bg-sky-500/15 text-sky-400 border border-sky-500/20",
  Premium: "bg-orange-500/15 text-orange-400 border border-orange-500/20",
  VIP: "bg-amber-500/15 text-amber-400 border border-amber-500/20",
}

// ---------- Skeletons ----------
function ProfileSkeleton() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <div className="h-8 w-8 rounded skeleton-shimmer" />
        <div className="h-12 w-12 rounded-full skeleton-shimmer" />
        <div className="space-y-2"><div className="h-5 w-40 rounded skeleton-shimmer" /><div className="h-4 w-28 rounded skeleton-shimmer" /></div>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-24 rounded-lg skeleton-shimmer" />)}
      </div>
    </div>
  )
}

// ---------- Component ----------
export function MemberProfile() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const [member, setMember] = useState<MemberDetail | null>(null)
  const [checkins, setCheckins] = useState<CheckIn[]>([])
  const [classes, setClasses] = useState<EnrolledClass[]>([])
  const [payments, setPayments] = useState<Payment[]>([])
  const [loading, setLoading] = useState(true)

  // Check-in
  const [checkingIn, setCheckingIn] = useState(false)

  // Renew modal
  const [renewOpen, setRenewOpen] = useState(false)
  const [renewPlan, setRenewPlan] = useState<"Basic" | "Premium" | "VIP">("Basic")
  const [renewMonths, setRenewMonths] = useState(1)
  const [renewNotes, setRenewNotes] = useState("")
  const [renewing, setRenewing] = useState(false)

  // Enroll modal
  const [enrollOpen, setEnrollOpen] = useState(false)
  const [allClasses, setAllClasses] = useState<GymClass[]>([])
  const [selectedClassId, setSelectedClassId] = useState("")
  const [enrolling, setEnrolling] = useState(false)

  const loadAll = useCallback(async () => {
    if (!id) return
    setLoading(true)
    const [memberRes, checkinsRes, classesRes, paymentsRes] = await Promise.all([
      dypai.api.get("get-member", { params: { id } }),
      dypai.api.get("get-member-checkins", { params: { member_id: id } }),
      dypai.api.get("get-member-classes", { params: { member_id: id } }),
      dypai.api.get("get-member-payments", { params: { member_id: id } }),
    ])
    setMember(memberRes.data ?? null)
    setCheckins(checkinsRes.data ?? [])
    setClasses(classesRes.data ?? [])
    setPayments(paymentsRes.data ?? [])
    setLoading(false)
  }, [id])

  useEffect(() => { loadAll() }, [loadAll])

  const handleCheckIn = async () => {
    setCheckingIn(true)
    const { error } = await dypai.api.post("checkin-member", { member_id: id })
    if (error) { toast.error("Check-in failed"); setCheckingIn(false); return }
    toast.success("Check-in registered!")
    const { data } = await dypai.api.get("get-member-checkins", { params: { member_id: id } })
    setCheckins(data ?? [])
    setCheckingIn(false)
  }

  const handleRenew = async () => {
    const amount = PLAN_PRICES[renewPlan] * renewMonths
    setRenewing(true)
    const { error } = await dypai.api.post("renew-membership", {
      member_id: id, plan: renewPlan, months: renewMonths, amount, notes: renewNotes || null,
    })
    if (error) { toast.error("Renewal failed"); setRenewing(false); return }
    toast.success("Membership renewed!")
    setRenewOpen(false)
    setRenewNotes("")
    loadAll()
  }

  const handleUnenroll = async (classId: string) => {
    const { error } = await dypai.api.delete("unenroll-class", { params: { member_id: id, class_id: classId } })
    if (error) { toast.error("Could not unenroll"); return }
    toast.success("Unenrolled from class")
    const { data } = await dypai.api.get("get-member-classes", { params: { member_id: id } })
    setClasses(data ?? [])
  }

  const openEnroll = async () => {
    const { data } = await dypai.api.get("list-classes")
    const enrolled = new Set(classes.map(c => c.id))
    const available = (Array.isArray(data) ? data : []).filter((c: GymClass) => !enrolled.has(c.id))
    setAllClasses(available)
    setSelectedClassId(available[0]?.id ?? "")
    setEnrollOpen(true)
  }

  const handleEnroll = async () => {
    if (!selectedClassId) return
    setEnrolling(true)
    const { error } = await dypai.api.post("enroll-class", { member_id: id, class_id: selectedClassId })
    if (error) { toast.error("Could not enroll"); setEnrolling(false); return }
    toast.success("Enrolled in class!")
    setEnrollOpen(false)
    const { data } = await dypai.api.get("get-member-classes", { params: { member_id: id } })
    setClasses(data ?? [])
    setEnrolling(false)
  }

  if (loading) return <ProfileSkeleton />
  if (!member) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <Users className="h-10 w-10 text-muted-foreground mb-4" />
        <p className="text-sm font-medium">Member not found</p>
        <Button variant="ghost" size="sm" className="mt-4" onClick={() => navigate("/admin/members")}>
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Members
        </Button>
      </div>
    )
  }

  const renewAmount = PLAN_PRICES[renewPlan] * renewMonths
  const avatarColor = getAvatarColor(member.name)
  const initials = member.name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase()
  const daysLeft = member.membership_end_date
    ? Math.max(0, Math.ceil((new Date(member.membership_end_date).getTime() - Date.now()) / 86400000))
    : null

  return (
    <div className="space-y-6 animate-fade-in">

      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/admin/members")}
            className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-white/[0.06] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div className={cn("flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-bold", avatarColor)}>
            {initials}
          </div>
          <div>
            <h2 className="text-lg font-semibold tracking-tight">{member.name}</h2>
            <div className="flex flex-wrap items-center gap-2 mt-0.5">
              <Badge variant={statusVariant[member.status]}>{member.status}</Badge>
              <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium", planColors[member.plan])}>
                {member.plan}
              </span>
              {daysLeft !== null && (
                <span className={cn("text-xs", daysLeft <= 3 ? "text-red-400 font-semibold" : daysLeft <= 7 ? "text-amber-400" : "text-muted-foreground")}>
                  {member.status === "expired" ? "Expired" : `Expires in ${daysLeft}d`}
                </span>
              )}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => { setRenewPlan(member.plan); setRenewOpen(true) }}>
            <DollarSign className="h-4 w-4 mr-1.5" /> Renew
          </Button>
          <Button size="sm" onClick={handleCheckIn} disabled={checkingIn}>
            {checkingIn ? <Loader2 className="h-4 w-4 mr-1.5 animate-spin" /> : <Zap className="h-4 w-4 mr-1.5" />}
            Check In
          </Button>
        </div>
      </div>

      {/* ── Stats ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Check-ins", value: member.total_checkins, icon: CheckCheck, color: "text-emerald-400 bg-emerald-500/10" },
          { label: "Classes Enrolled", value: member.enrolled_classes, icon: CalendarDays, color: "text-violet-400 bg-violet-500/10" },
          { label: "Total Paid", value: formatCurrency(Number(member.total_paid ?? 0)), icon: DollarSign, color: "text-amber-400 bg-amber-500/10" },
          { label: "Days as Member", value: member.days_member, icon: Clock, color: "text-sky-400 bg-sky-500/10" },
        ].map(({ label, value, icon: Icon, color }) => (
          <Card key={label}>
            <CardContent className="p-5 flex items-center gap-4">
              <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-lg", color)}>
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">{label}</p>
                <p className="text-xl font-bold">{value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* ── Info row ── */}
      <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted-foreground">
        <span>{member.email}</span>
        {member.phone && <span>{member.phone}</span>}
        <span>Joined {formatDate(member.join_date)}</span>
        {member.notes && <span className="italic">"{member.notes}"</span>}
      </div>

      {/* ── Main grid ── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Check-ins */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm">Recent Check-ins</CardTitle>
              <span className="text-xs text-muted-foreground">{checkins.length} total</span>
            </div>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            {checkins.length === 0 ? (
              <div className="flex flex-col items-center py-8 text-center">
                <CalendarCheck className="h-7 w-7 text-muted-foreground mb-2" />
                <p className="text-xs text-muted-foreground">No check-ins yet</p>
              </div>
            ) : (
              <div className="space-y-0">
                {checkins.map((ci, i) => (
                  <div key={ci.id}>
                    <div className="flex items-center gap-3 py-2.5">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-500/10">
                        <Zap className="h-3.5 w-3.5 text-emerald-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium">{formatDate(ci.checked_in_at)}</p>
                        <p className="text-xs text-muted-foreground">{formatTime(ci.checked_in_at)}</p>
                      </div>
                      <span className="text-xs text-muted-foreground">{formatRelativeTime(ci.checked_in_at)}</span>
                    </div>
                    {i < checkins.length - 1 && <Separator className="bg-white/[0.04]" />}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Enrolled Classes */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm">Enrolled Classes</CardTitle>
              <Button variant="ghost" size="sm" className="h-7 px-2 text-xs" onClick={openEnroll}>
                <Plus className="h-3.5 w-3.5 mr-1" /> Add
              </Button>
            </div>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            {classes.length === 0 ? (
              <div className="flex flex-col items-center py-8 text-center">
                <CalendarDays className="h-7 w-7 text-muted-foreground mb-2" />
                <p className="text-xs text-muted-foreground">Not enrolled in any class</p>
                <button className="text-xs text-primary mt-2 hover:underline" onClick={openEnroll}>Enroll now</button>
              </div>
            ) : (
              <div className="space-y-0">
                {classes.map((c, i) => (
                  <div key={c.id}>
                    <div className="flex items-center gap-3 py-2.5 group">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-500/10">
                        <CalendarDays className="h-3.5 w-3.5 text-violet-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium truncate">{c.name}</p>
                        <p className="text-xs text-muted-foreground">{c.day} · {c.time} · {c.instructor}</p>
                      </div>
                      <button
                        onClick={() => handleUnenroll(c.id)}
                        className="h-6 w-6 flex items-center justify-center rounded text-muted-foreground hover:text-red-400 hover:bg-red-500/10 opacity-0 group-hover:opacity-100 transition-all"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    {i < classes.length - 1 && <Separator className="bg-white/[0.04]" />}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Payments */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm">Payment History</CardTitle>
              <Button variant="ghost" size="sm" className="h-7 px-2 text-xs" onClick={() => { setRenewPlan(member.plan); setRenewOpen(true) }}>
                <Plus className="h-3.5 w-3.5 mr-1" /> Renew
              </Button>
            </div>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            {payments.length === 0 ? (
              <div className="flex flex-col items-center py-8 text-center">
                <DollarSign className="h-7 w-7 text-muted-foreground mb-2" />
                <p className="text-xs text-muted-foreground">No payments yet</p>
              </div>
            ) : (
              <div className="space-y-0">
                {payments.map((p, i) => (
                  <div key={p.id}>
                    <div className="flex items-center gap-3 py-2.5">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-500/10">
                        <DollarSign className="h-3.5 w-3.5 text-amber-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold">{formatCurrency(Number(p.amount))}</p>
                        <p className="text-xs text-muted-foreground">{p.plan} · {p.months}mo</p>
                      </div>
                      <span className="text-xs text-muted-foreground">{formatDate(p.payment_date)}</span>
                    </div>
                    {i < payments.length - 1 && <Separator className="bg-white/[0.04]" />}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* ── Renew Modal ── */}
      <Dialog open={renewOpen} onOpenChange={setRenewOpen}>
        <DialogContent onClose={() => setRenewOpen(false)}>
          <DialogHeader>
            <DialogTitle>Renew Membership</DialogTitle>
            <DialogDescription>Extend {member.name}'s membership and register the payment.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Plan</label>
              <select
                value={renewPlan}
                onChange={(e) => setRenewPlan(e.target.value as "Basic" | "Premium" | "VIP")}
                className="flex h-10 w-full rounded-md border border-input bg-white/[0.02] px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <option value="Basic">Basic — $29.99/mo</option>
                <option value="Premium">Premium — $49.99/mo</option>
                <option value="VIP">VIP — $79.99/mo</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Duration</label>
              <div className="grid grid-cols-4 gap-2">
                {[1, 3, 6, 12].map(m => (
                  <button
                    key={m}
                    onClick={() => setRenewMonths(m)}
                    className={cn(
                      "rounded-md border py-2 text-sm font-medium transition-colors",
                      renewMonths === m
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-input text-muted-foreground hover:border-white/20 hover:text-foreground"
                    )}
                  >
                    {m}mo
                  </button>
                ))}
              </div>
            </div>
            <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-4 py-3 flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Total</span>
              <span className="text-lg font-bold">{formatCurrency(renewAmount)}</span>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Notes <span className="text-muted-foreground font-normal">(optional)</span></label>
              <Input placeholder="e.g. Cash payment, promo applied..." value={renewNotes} onChange={(e) => setRenewNotes(e.target.value)} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setRenewOpen(false)} disabled={renewing}>Cancel</Button>
            <Button onClick={handleRenew} disabled={renewing}>
              {renewing ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Processing...</> : `Renew — ${formatCurrency(renewAmount)}`}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ── Enroll Modal ── */}
      <Dialog open={enrollOpen} onOpenChange={setEnrollOpen}>
        <DialogContent onClose={() => setEnrollOpen(false)}>
          <DialogHeader>
            <DialogTitle>Enroll in Class</DialogTitle>
            <DialogDescription>Select a class to enroll {member.name} in.</DialogDescription>
          </DialogHeader>
          {allClasses.length === 0 ? (
            <p className="text-sm text-muted-foreground py-4 text-center">Already enrolled in all available classes.</p>
          ) : (
            <div className="space-y-3">
              {allClasses.map(c => (
                <button
                  key={c.id}
                  onClick={() => setSelectedClassId(c.id)}
                  className={cn(
                    "w-full flex items-center justify-between rounded-lg border px-4 py-3 text-left transition-colors",
                    selectedClassId === c.id
                      ? "border-primary bg-primary/10"
                      : "border-input hover:border-white/20"
                  )}
                >
                  <div>
                    <p className="text-sm font-medium">{c.name}</p>
                    <p className="text-xs text-muted-foreground">{c.day} · {c.time} · {c.instructor}</p>
                  </div>
                  <span className={cn("text-xs", c.enrolled >= c.capacity ? "text-red-400" : "text-muted-foreground")}>
                    {c.enrolled}/{c.capacity}
                  </span>
                </button>
              ))}
            </div>
          )}
          <DialogFooter>
            <Button variant="ghost" onClick={() => setEnrollOpen(false)} disabled={enrolling}>Cancel</Button>
            {allClasses.length > 0 && (
              <Button onClick={handleEnroll} disabled={enrolling || !selectedClassId}>
                {enrolling ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Enrolling...</> : "Enroll"}
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

    </div>
  )
}
