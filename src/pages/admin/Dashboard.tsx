import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { formatCurrency, formatRelativeTime } from "@/lib/utils"
import { dypai } from "@/lib/dypai"
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts"
import {
  Users, Activity, CalendarDays, DollarSign,
  ArrowUpRight, ArrowDownRight, Zap, AlertTriangle,
} from "lucide-react"

// ---------- Types ----------
interface Metric {
  label: string
  value: string
  change: string
  trend: "up" | "down"
  icon: React.ElementType
  color: string
}

interface ActivityItem {
  id: string
  title: string
  description: string
  time: string
  status: "success" | "warning" | "default"
}

interface ChartPoint { month: string; members: number }
interface ExpiringMember { id: string; name: string; plan: string; days_left: number }

// ---------- Skeleton ----------
function MetricSkeleton() {
  return (
    <Card className="relative overflow-hidden">
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div className="space-y-3 flex-1">
            <div className="h-3 w-20 rounded skeleton-shimmer" />
            <div className="h-7 w-24 rounded skeleton-shimmer" />
            <div className="h-3 w-16 rounded skeleton-shimmer" />
          </div>
          <div className="h-10 w-10 rounded-lg skeleton-shimmer" />
        </div>
      </CardContent>
    </Card>
  )
}

function ActivitySkeleton() {
  return (
    <div className="flex items-center gap-4 py-3">
      <div className="h-8 w-8 rounded-full skeleton-shimmer shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="h-3 w-48 rounded skeleton-shimmer" />
        <div className="h-3 w-32 rounded skeleton-shimmer" />
      </div>
      <div className="h-3 w-12 rounded skeleton-shimmer" />
    </div>
  )
}

// ---------- Metric Card ----------
function MetricCard({ metric }: { metric: Metric }) {
  const Icon = metric.icon
  const TrendIcon = metric.trend === "up" ? ArrowUpRight : ArrowDownRight

  return (
    <Card className="relative overflow-hidden group hover:border-white/[0.12] transition-colors duration-200">
      {/* Subtle gradient overlay */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: "var(--gradient-subtle)" }}
      />
      <CardContent className="relative p-5">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {metric.label}
            </p>
            <p className="text-2xl font-bold tracking-tight">{metric.value}</p>
            <div className="flex items-center gap-1.5">
              <span className={`flex items-center text-xs font-medium ${
                metric.trend === "up" ? "text-emerald-400" : "text-red-400"
              }`}>
                <TrendIcon className="h-3 w-3 mr-0.5" />
                {metric.change}
              </span>
              <span className="text-xs text-muted-foreground">vs last month</span>
            </div>
          </div>
          <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${metric.color}`}>
            <Icon className="h-5 w-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// ---------- Component ----------
export function Dashboard() {
  const navigate = useNavigate()
  const [metrics, setMetrics] = useState<Metric[]>([])
  const [activity, setActivity] = useState<ActivityItem[]>([])
  const [chartData, setChartData] = useState<ChartPoint[]>([])
  const [expiring, setExpiring] = useState<ExpiringMember[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDashboard()
  }, [])

  const loadDashboard = async () => {
    setLoading(true)
    try {
      // Fetch dashboard data from DYPAI endpoint
      const { data } = await dypai.api.get("get-dashboard")

      if (data) {
        setMetrics([
          { label: "Total Members", value: String(data.total_members ?? 0), change: "—", trend: "up", icon: Users, color: "bg-orange-500/10 text-orange-400" },
          { label: "Active Members", value: String(data.active_members ?? 0), change: "—", trend: "up", icon: Zap, color: "bg-emerald-500/10 text-emerald-400" },
          { label: "Classes Today", value: String(data.classes_today ?? 0), change: "—", trend: "up", icon: CalendarDays, color: "bg-violet-500/10 text-violet-400" },
          { label: "Total Classes", value: String(data.total_classes ?? 0), change: "—", trend: "up", icon: Activity, color: "bg-amber-500/10 text-amber-400" },
        ])
        setActivity(data.activity ?? [])
        setChartData(data.chart_data ?? [])
        setExpiring(data.expiring ?? [])
      } else {
        setMetrics(demoMetrics)
        setActivity(demoActivity)
      }
    } catch {
      setMetrics(demoMetrics)
      setActivity(demoActivity)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Metric cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => <MetricSkeleton key={i} />)
          : metrics.map((metric) => (
              <MetricCard key={metric.label} metric={metric} />
            ))
        }
      </div>

      {/* Expiring alert */}
      {!loading && expiring.length > 0 && (
        <Card className="border-amber-500/20 bg-amber-500/[0.03]">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-400" />
              <CardTitle className="text-sm text-amber-400">
                {expiring.length} membership{expiring.length > 1 ? "s" : ""} expiring within 7 days
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex flex-wrap gap-2">
              {expiring.map(m => (
                <button
                  key={m.id}
                  onClick={() => navigate(`/members/${m.id}`)}
                  className="flex items-center gap-2 rounded-lg border border-amber-500/20 bg-amber-500/5 px-3 py-1.5 text-xs hover:bg-amber-500/10 transition-colors"
                >
                  <span className="font-medium text-foreground">{m.name}</span>
                  <span className="text-amber-400">{m.plan}</span>
                  <span className={m.days_left <= 1 ? "text-red-400 font-semibold" : "text-muted-foreground"}>
                    {m.days_left === 0 ? "today" : `${m.days_left}d left`}
                  </span>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Content grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* New members chart */}
        <Card className="xl:col-span-2">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">New Members</CardTitle>
              <Badge variant="secondary">Last 6 months</Badge>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="h-64 rounded-lg skeleton-shimmer" />
            ) : chartData.length === 0 ? (
              <div className="h-64 rounded-lg border border-dashed border-white/[0.06] flex items-center justify-center">
                <div className="text-center">
                  <Activity className="h-8 w-8 text-muted-foreground mx-auto mb-3" />
                  <p className="text-sm text-muted-foreground">No data yet</p>
                </div>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={256}>
                <BarChart data={chartData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} allowDecimals={false} />
                  <Tooltip
                    contentStyle={{ background: "hsl(224 71% 4%)", border: "1px solid hsl(216 34% 17%)", borderRadius: "8px", fontSize: "12px" }}
                    labelStyle={{ color: "hsl(213 31% 91%)" }}
                    cursor={{ fill: "rgba(255,255,255,0.04)" }}
                  />
                  <Bar dataKey="members" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} maxBarSize={48} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        {/* Recent activity */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-base">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <ActivitySkeleton key={i} />
                ))}
              </div>
            ) : activity.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Activity className="h-8 w-8 text-muted-foreground mb-3" />
                <p className="text-sm text-muted-foreground">
                  No recent activity
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Activity will appear here as members check in
                </p>
              </div>
            ) : (
              <div className="space-y-1">
                {activity.map((item, i) => (
                  <div key={item.id}>
                    <div className="flex items-center gap-3 py-3 group">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/[0.04] border border-white/[0.06] group-hover:border-white/[0.12] transition-colors">
                        <div className={`h-2 w-2 rounded-full ${
                          item.status === "success"
                            ? "bg-emerald-400"
                            : item.status === "warning"
                            ? "bg-amber-400"
                            : "bg-orange-400"
                        }`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">
                          {item.title}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {item.description}
                        </p>
                      </div>
                      <span className="text-xs text-muted-foreground whitespace-nowrap">
                        {formatRelativeTime(item.time)}
                      </span>
                    </div>
                    {i < activity.length - 1 && (
                      <Separator className="bg-white/[0.04]" />
                    )}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

// ---------- Demo data ----------
const demoMetrics: Metric[] = [
  {
    label: "Total Members",
    value: "1,247",
    change: "+12.5%",
    trend: "up",
    icon: Users,
    color: "bg-orange-500/10 text-orange-400",
  },
  {
    label: "Active Now",
    value: "84",
    change: "+8.2%",
    trend: "up",
    icon: Zap,
    color: "bg-emerald-500/10 text-emerald-400",
  },
  {
    label: "Classes Today",
    value: "12",
    change: "+3.1%",
    trend: "up",
    icon: CalendarDays,
    color: "bg-violet-500/10 text-violet-400",
  },
  {
    label: "Monthly Revenue",
    value: formatCurrency(48250),
    change: "+18.7%",
    trend: "up",
    icon: DollarSign,
    color: "bg-amber-500/10 text-amber-400",
  },
]

const now = new Date()
const demoActivity: ActivityItem[] = [
  {
    id: "1",
    title: "New member joined",
    description: "Sarah Chen signed up for Premium plan",
    time: new Date(now.getTime() - 15 * 60000).toISOString(),
    status: "success",
  },
  {
    id: "2",
    title: "Class completed",
    description: "CrossFit with Coach Mike - 24 attendees",
    time: new Date(now.getTime() - 2 * 3600000).toISOString(),
    status: "success",
  },
  {
    id: "3",
    title: "Member check-in",
    description: "James Rodriguez checked in at Front Desk",
    time: new Date(now.getTime() - 5 * 3600000).toISOString(),
    status: "default",
  },
  {
    id: "4",
    title: "Membership expiring",
    description: "Emily Park's VIP membership expires in 3 days",
    time: new Date(now.getTime() - 12 * 3600000).toISOString(),
    status: "warning",
  },
  {
    id: "5",
    title: "Payment received",
    description: "$39.99 from Alex Thompson - Basic renewal",
    time: new Date(now.getTime() - 24 * 3600000).toISOString(),
    status: "success",
  },
]
