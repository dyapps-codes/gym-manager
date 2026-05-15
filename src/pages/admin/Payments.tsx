import { useEffect, useState, useCallback } from "react"
import { useNavigate } from "react-router-dom"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { cn, formatDate, formatCurrency, getAvatarColor, exportToCsv } from "@/lib/utils"
import { dypai } from "@/lib/dypai"
import {
  DollarSign, TrendingUp, TrendingDown, CreditCard,
  Search, Download, ChevronLeft, ChevronRight,
} from "lucide-react"

// ---------- Types ----------
interface Payment {
  id: string; amount: number; plan: string; months: number
  payment_date: string; notes: string | null
  member_id: string; member_name: string
}
interface Stats {
  total_revenue: number; revenue_this_month: number
  revenue_last_month: number; total_count: number
}

const PAGE_SIZE = 20
const planColors: Record<string, string> = {
  Basic: "bg-sky-500/15 text-sky-400 border border-sky-500/20",
  Premium: "bg-orange-500/15 text-orange-400 border border-orange-500/20",
  VIP: "bg-amber-500/15 text-amber-400 border border-amber-500/20",
}

// ---------- Skeleton ----------
function TableSkeleton() {
  return (
    <div>
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 px-4 py-3.5">
          <div className="h-8 w-8 rounded-full skeleton-shimmer shrink-0" />
          <div className="flex-1 space-y-2"><div className="h-3 w-32 rounded skeleton-shimmer" /></div>
          <div className="h-5 w-16 rounded-full skeleton-shimmer" />
          <div className="h-4 w-16 rounded skeleton-shimmer" />
          <div className="h-4 w-24 rounded skeleton-shimmer" />
        </div>
      ))}
    </div>
  )
}

// ---------- Component ----------
export function Payments() {
  const navigate = useNavigate()
  const [payments, setPayments] = useState<Payment[]>([])
  const [stats, setStats] = useState<Stats>({ total_revenue: 0, revenue_this_month: 0, revenue_last_month: 0, total_count: 0 })
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [planFilter, setPlanFilter] = useState("")
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)

  const loadPayments = useCallback(async () => {
    setLoading(true)
    const { data } = await dypai.api.get("list-payments", {
      params: {
        search: search || null,
        plan: planFilter || null,
        limit: PAGE_SIZE,
        offset: (page - 1) * PAGE_SIZE,
      },
    })
    if (data) {
      setPayments(data.payments ?? [])
      setStats(data.stats ?? stats)
      setTotal(data.total ?? 0)
    }
    setLoading(false)
  }, [search, planFilter, page])

  useEffect(() => { loadPayments() }, [loadPayments])

  const handleSearch = (v: string) => { setSearch(v); setPage(1) }
  const handlePlanFilter = (v: string) => { setPlanFilter(v); setPage(1) }

  const totalPages = Math.ceil(total / PAGE_SIZE) || 1

  const monthTrend = stats.revenue_last_month > 0
    ? ((stats.revenue_this_month - stats.revenue_last_month) / stats.revenue_last_month) * 100
    : 0
  const trendUp = monthTrend >= 0

  const handleExport = () => {
    exportToCsv("payments.csv", payments.map(p => ({
      Member: p.member_name,
      Plan: p.plan,
      Amount: p.amount,
      Months: p.months,
      Date: formatDate(p.payment_date),
      Notes: p.notes ?? "",
    })))
  }

  return (
    <div className="space-y-6 animate-fade-in">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">Revenue Overview</h2>
          <p className="text-sm text-muted-foreground">Track all membership payments</p>
        </div>
        <Button variant="outline" size="sm" onClick={handleExport} disabled={payments.length === 0}>
          <Download className="h-4 w-4 mr-2" /> Export CSV
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10">
              <DollarSign className="h-5 w-5 text-emerald-400" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Total Revenue</p>
              <p className="text-xl font-bold">{formatCurrency(Number(stats.total_revenue))}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <CreditCard className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">This Month</p>
              <p className="text-xl font-bold">{formatCurrency(Number(stats.revenue_this_month))}</p>
              {stats.revenue_last_month > 0 && (
                <div className={cn("flex items-center gap-0.5 text-xs font-medium mt-0.5", trendUp ? "text-emerald-400" : "text-red-400")}>
                  {trendUp ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                  {Math.abs(monthTrend).toFixed(1)}% vs last month
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet-500/10">
              <DollarSign className="h-5 w-5 text-violet-400" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Last Month</p>
              <p className="text-xl font-bold">{formatCurrency(Number(stats.revenue_last_month))}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/10">
              <CreditCard className="h-5 w-5 text-amber-400" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Transactions</p>
              <p className="text-xl font-bold">{stats.total_count}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by member..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex gap-2">
          {["", "Basic", "Premium", "VIP"].map((plan) => (
            <button
              key={plan}
              onClick={() => handlePlanFilter(plan)}
              className={cn(
                "px-3 py-1.5 rounded-md text-xs font-medium border transition-colors",
                planFilter === plan
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-white/[0.06] text-muted-foreground hover:text-foreground hover:border-white/20"
              )}
            >
              {plan || "All"}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <Card className="overflow-hidden">
        <div className="hidden sm:flex items-center gap-4 px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider bg-white/[0.02]">
          <div className="flex-1">Member</div>
          <div className="w-24">Plan</div>
          <div className="w-24 text-right">Amount</div>
          <div className="w-16 text-center">Months</div>
          <div className="w-32">Date</div>
          <div className="flex-1 hidden lg:block">Notes</div>
        </div>
        <Separator className="bg-white/[0.04]" />

        {loading ? (
          <TableSkeleton />
        ) : payments.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <DollarSign className="h-8 w-8 text-muted-foreground mb-3" />
            <p className="text-sm font-medium">No payments found</p>
            <p className="text-xs text-muted-foreground mt-1">
              {search || planFilter ? "Try adjusting your filters" : "Payments will appear here after renewals"}
            </p>
          </div>
        ) : (
          <div>
            {payments.map((p, i) => {
              const color = getAvatarColor(p.member_name)
              const initials = p.member_name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase()
              return (
                <div key={p.id}>
                  <div
                    className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 px-4 py-3.5 hover:bg-white/[0.02] transition-colors cursor-pointer group"
                    onClick={() => navigate(`/members/${p.member_id}`)}
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold", color)}>
                        {initials}
                      </div>
                      <p className="text-sm font-medium truncate group-hover:text-primary transition-colors">
                        {p.member_name}
                      </p>
                    </div>
                    <div className="w-24">
                      <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", planColors[p.plan] ?? "bg-white/10 text-muted-foreground")}>
                        {p.plan}
                      </span>
                    </div>
                    <div className="w-24 text-right">
                      <p className="text-sm font-semibold text-emerald-400">{formatCurrency(Number(p.amount))}</p>
                    </div>
                    <div className="w-16 text-center">
                      <Badge variant="secondary">{p.months}mo</Badge>
                    </div>
                    <div className="w-32 text-sm text-muted-foreground">{formatDate(p.payment_date)}</div>
                    <div className="flex-1 hidden lg:block text-sm text-muted-foreground truncate">
                      {p.notes ?? <span className="text-white/20">—</span>}
                    </div>
                  </div>
                  {i < payments.length - 1 && <Separator className="bg-white/[0.04]" />}
                </div>
              )
            })}
          </div>
        )}

        {/* Pagination */}
        {!loading && payments.length > 0 && (
          <>
            <Separator className="bg-white/[0.04]" />
            <div className="flex items-center justify-between px-4 py-3">
              <p className="text-xs text-muted-foreground">
                {total} transaction{total !== 1 ? "s" : ""} · Page {page} of {totalPages}
              </p>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="h-8 w-8" disabled={page <= 1} onClick={() => setPage(p => p - 1)}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8" disabled={page >= totalPages} onClick={() => setPage(p => p + 1)}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </>
        )}
      </Card>

    </div>
  )
}
