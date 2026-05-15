import { useEffect, useState, useCallback } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { cn, formatDate } from "@/lib/utils"
import { dypai } from "@/lib/dypai"
import { toast } from "sonner"
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Loader2,
  Users,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

// ---------- Types ----------
interface Member {
  id: string
  name: string
  email: string
  phone: string
  plan: "Basic" | "Premium" | "VIP"
  status: "active" | "expired" | "frozen"
  join_date: string
}

interface MemberFormData {
  name: string
  email: string
  phone: string
  plan: "Basic" | "Premium" | "VIP"
  start_date: string
  notes: string
}

const emptyForm: MemberFormData = {
  name: "",
  email: "",
  phone: "",
  plan: "Basic",
  start_date: "",
  notes: "",
}

const PAGE_SIZE = 10

const statusVariant: Record<string, "success" | "secondary" | "warning"> = {
  active: "success",
  expired: "destructive" as "secondary",
  frozen: "warning",
}

const planColors: Record<string, string> = {
  Basic: "bg-sky-500/15 text-sky-400 border border-sky-500/20",
  Premium: "bg-orange-500/15 text-orange-400 border border-orange-500/20",
  VIP: "bg-amber-500/15 text-amber-400 border border-amber-500/20",
}

// ---------- Skeletons ----------
function TableSkeleton() {
  return (
    <div className="space-y-0">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 px-4 py-3.5">
          <div className="h-4 w-32 rounded skeleton-shimmer" />
          <div className="hidden sm:block h-4 w-40 rounded skeleton-shimmer" />
          <div className="hidden md:block h-4 w-28 rounded skeleton-shimmer" />
          <div className="h-5 w-16 rounded-full skeleton-shimmer" />
          <div className="h-5 w-16 rounded-full skeleton-shimmer" />
          <div className="hidden sm:block h-4 w-24 rounded skeleton-shimmer" />
          <div className="h-4 w-16 rounded skeleton-shimmer ml-auto" />
        </div>
      ))}
    </div>
  )
}

// ---------- Component ----------
export function Members() {
  const navigate = useNavigate()
  const [members, setMembers] = useState<Member[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  // Dialog state
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingMember, setEditingMember] = useState<Member | null>(null)
  const [form, setForm] = useState<MemberFormData>(emptyForm)
  const [saving, setSaving] = useState(false)

  // Delete state
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [deletingMember, setDeletingMember] = useState<Member | null>(null)
  const [deleting, setDeleting] = useState(false)

  const loadMembers = useCallback(async () => {
    setLoading(true)
    try {
      const { data } = await dypai.api.get("list-members", {
        params: { search, page, pageSize: PAGE_SIZE },
      })

      if (data) {
        setMembers(data.members ?? [])
        setTotalPages(Math.ceil((data.total ?? 0) / PAGE_SIZE) || 1)
      } else {
        // Demo data fallback
        setMembers(demoMembers)
        setTotalPages(2)
      }
    } catch {
      setMembers(demoMembers)
      setTotalPages(2)
    } finally {
      setLoading(false)
    }
  }, [search, page])

  useEffect(() => {
    loadMembers()
  }, [loadMembers])

  // ---------- Handlers ----------
  const openCreate = () => {
    setEditingMember(null)
    setForm(emptyForm)
    setDialogOpen(true)
  }

  const openEdit = (member: Member) => {
    setEditingMember(member)
    setForm({
      name: member.name,
      email: member.email,
      phone: member.phone,
      plan: member.plan,
      start_date: member.join_date.split("T")[0],
      notes: "",
    })
    setDialogOpen(true)
  }

  const openDelete = (member: Member) => {
    setDeletingMember(member)
    setDeleteDialogOpen(true)
  }

  const handleSave = async () => {
    if (!form.name.trim()) {
      toast.error("Name is required")
      return
    }
    if (!form.email.trim()) {
      toast.error("Email is required")
      return
    }

    setSaving(true)
    try {
      const endpoint = editingMember ? "update-member" : "create-member"
      const payload = {
        ...(editingMember && { id: editingMember.id }),
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        plan: form.plan,
        start_date: form.start_date,
        notes: form.notes.trim(),
      }

      const { error } = editingMember
        ? await dypai.api.put(endpoint, payload)
        : await dypai.api.post(endpoint, payload)
      if (error) {
        toast.error(error.message ?? "Failed to save")
        return
      }

      toast.success(editingMember ? "Member updated" : "Member added")
      setDialogOpen(false)
      loadMembers()
    } catch {
      toast.error("Something went wrong")
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!deletingMember) return
    setDeleting(true)
    try {
      const { error } = await dypai.api.delete("delete-member", {
        params: { id: deletingMember.id },
      })
      if (error) {
        toast.error(error.message ?? "Failed to delete")
        return
      }
      toast.success("Member removed")
      setDeleteDialogOpen(false)
      setDeletingMember(null)
      loadMembers()
    } catch {
      toast.error("Something went wrong")
    } finally {
      setDeleting(false)
    }
  }

  const handleSearch = (value: string) => {
    setSearch(value)
    setPage(1)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">All Members</h2>
          <p className="text-sm text-muted-foreground">
            Manage gym members and their memberships
          </p>
        </div>
        <Button onClick={openCreate} size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Add member
        </Button>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search members..."
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* Table */}
      <Card className="overflow-hidden">
        {/* Table header */}
        <div className="hidden sm:flex items-center gap-4 px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider bg-white/[0.02]">
          <div className="flex-1 min-w-0">Name</div>
          <div className="w-44">Email</div>
          <div className="hidden md:block w-28">Phone</div>
          <div className="w-20">Plan</div>
          <div className="w-20">Status</div>
          <div className="w-28">Join Date</div>
          <div className="w-20 text-right">Actions</div>
        </div>
        <Separator className="bg-white/[0.04]" />

        {loading ? (
          <TableSkeleton />
        ) : members.length === 0 ? (
          /* Empty state */
          <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/[0.04] border border-white/[0.06] mb-4">
              <Users className="h-6 w-6 text-muted-foreground" />
            </div>
            <p className="text-sm font-medium mb-1">No members found</p>
            <p className="text-xs text-muted-foreground mb-4 max-w-xs">
              {search
                ? "Try adjusting your search to find who you're looking for"
                : "Get started by adding your first gym member"}
            </p>
            {!search && (
              <Button onClick={openCreate} size="sm" variant="secondary">
                <Plus className="h-4 w-4 mr-2" />
                Add member
              </Button>
            )}
          </div>
        ) : (
          /* Table body */
          <div>
            {members.map((member, i) => (
              <div key={member.id}>
                <div
                  className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 px-4 py-3.5 hover:bg-white/[0.02] transition-colors cursor-pointer group"
                  onClick={() => navigate(`/members/${member.id}`)}
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate group-hover:text-primary transition-colors">
                      {member.name}
                    </p>
                  </div>
                  <div className="w-44 hidden sm:block">
                    <p className="text-sm text-muted-foreground truncate">
                      {member.email}
                    </p>
                  </div>
                  <div className="hidden md:block w-28 text-sm text-muted-foreground">
                    {member.phone}
                  </div>
                  <div className="w-20">
                    <span className={cn(
                      "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
                      planColors[member.plan]
                    )}>
                      {member.plan}
                    </span>
                  </div>
                  <div className="w-20">
                    <Badge variant={statusVariant[member.status] ?? "secondary"}>
                      {member.status}
                    </Badge>
                  </div>
                  <div className="hidden sm:block w-28 text-sm text-muted-foreground">
                    {formatDate(member.join_date)}
                  </div>
                  <div className="w-20 flex justify-end gap-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        openEdit(member)
                      }}
                      className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-white/[0.06] transition-colors opacity-0 group-hover:opacity-100"
                      aria-label="Edit"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        openDelete(member)
                      }}
                      className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:text-red-400 hover:bg-red-500/10 transition-colors opacity-0 group-hover:opacity-100"
                      aria-label="Delete"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                {i < members.length - 1 && <Separator className="bg-white/[0.04]" />}
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {!loading && members.length > 0 && (
          <>
            <Separator className="bg-white/[0.04]" />
            <div className="flex items-center justify-between px-4 py-3">
              <p className="text-xs text-muted-foreground">
                Page {page} of {totalPages}
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => p - 1)}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => p + 1)}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </>
        )}
      </Card>

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent onClose={() => setDialogOpen(false)}>
          <DialogHeader>
            <DialogTitle>
              {editingMember ? "Edit Member" : "Add New Member"}
            </DialogTitle>
            <DialogDescription>
              {editingMember
                ? "Update the member details below and save."
                : "Fill in the details to register a new gym member."}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="member-name" className="text-sm font-medium">
                Name
              </label>
              <Input
                id="member-name"
                placeholder="Full name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                autoFocus
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="member-email" className="text-sm font-medium">
                  Email
                </label>
                <Input
                  id="member-email"
                  type="email"
                  placeholder="email@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="member-phone" className="text-sm font-medium">
                  Phone
                </label>
                <Input
                  id="member-phone"
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="member-plan" className="text-sm font-medium">
                  Plan
                </label>
                <select
                  id="member-plan"
                  value={form.plan}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      plan: e.target.value as MemberFormData["plan"],
                    })
                  }
                  className={cn(
                    "flex h-10 w-full rounded-md border border-input bg-white/[0.02] px-3 py-2 text-sm text-foreground transition-colors",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  )}
                >
                  <option value="Basic">Basic</option>
                  <option value="Premium">Premium</option>
                  <option value="VIP">VIP</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="member-start-date" className="text-sm font-medium">
                  Start Date
                </label>
                <Input
                  id="member-start-date"
                  type="date"
                  value={form.start_date}
                  onChange={(e) => setForm({ ...form, start_date: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="member-notes" className="text-sm font-medium">
                Notes
              </label>
              <textarea
                id="member-notes"
                placeholder="Any special requirements, health notes, etc."
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                rows={3}
                className={cn(
                  "flex w-full rounded-md border border-input bg-white/[0.02] px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background resize-none"
                )}
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="ghost"
              onClick={() => setDialogOpen(false)}
              disabled={saving}
            >
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={saving}>
              {saving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : editingMember ? (
                "Save changes"
              ) : (
                "Add member"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete confirmation */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent onClose={() => setDeleteDialogOpen(false)}>
          <DialogHeader>
            <DialogTitle>Remove Member</DialogTitle>
            <DialogDescription>
              Are you sure you want to remove "{deletingMember?.name}"? This action
              cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="ghost"
              onClick={() => setDeleteDialogOpen(false)}
              disabled={deleting}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={deleting}
            >
              {deleting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Removing...
                </>
              ) : (
                "Remove"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

// ---------- Demo data ----------
const now = new Date()
const demoMembers: Member[] = [
  {
    id: "1",
    name: "Sarah Chen",
    email: "sarah.chen@email.com",
    phone: "(555) 123-4567",
    plan: "Premium",
    status: "active",
    join_date: new Date(now.getTime() - 30 * 86400000).toISOString(),
  },
  {
    id: "2",
    name: "James Rodriguez",
    email: "james.r@email.com",
    phone: "(555) 234-5678",
    plan: "VIP",
    status: "active",
    join_date: new Date(now.getTime() - 90 * 86400000).toISOString(),
  },
  {
    id: "3",
    name: "Emily Park",
    email: "emily.park@email.com",
    phone: "(555) 345-6789",
    plan: "VIP",
    status: "expired",
    join_date: new Date(now.getTime() - 365 * 86400000).toISOString(),
  },
  {
    id: "4",
    name: "Alex Thompson",
    email: "alex.t@email.com",
    phone: "(555) 456-7890",
    plan: "Basic",
    status: "active",
    join_date: new Date(now.getTime() - 14 * 86400000).toISOString(),
  },
  {
    id: "5",
    name: "Maria Santos",
    email: "maria.santos@email.com",
    phone: "(555) 567-8901",
    plan: "Premium",
    status: "frozen",
    join_date: new Date(now.getTime() - 180 * 86400000).toISOString(),
  },
  {
    id: "6",
    name: "David Kim",
    email: "david.kim@email.com",
    phone: "(555) 678-9012",
    plan: "Basic",
    status: "active",
    join_date: new Date(now.getTime() - 7 * 86400000).toISOString(),
  },
  {
    id: "7",
    name: "Lisa Johnson",
    email: "lisa.j@email.com",
    phone: "(555) 789-0123",
    plan: "Premium",
    status: "active",
    join_date: new Date(now.getTime() - 60 * 86400000).toISOString(),
  },
]
