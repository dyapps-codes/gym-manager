import { useEffect, useState, useCallback } from "react"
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
import { cn } from "@/lib/utils"
import { dypai } from "@/lib/dypai"
import { toast } from "sonner"
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Loader2,
  CalendarDays,
  Users,
  Clock,
} from "lucide-react"

// ---------- Types ----------
interface GymClass {
  id: string
  name: string
  instructor: string
  day: string
  time: string
  capacity: number
  enrolled: number
}

interface ClassFormData {
  name: string
  instructor: string
  day: string
  time: string
  capacity: string
}

const emptyForm: ClassFormData = {
  name: "",
  instructor: "",
  day: "Monday",
  time: "09:00",
  capacity: "20",
}

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

// ---------- Skeletons ----------
function TableSkeleton() {
  return (
    <div className="space-y-0">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 px-4 py-3.5">
          <div className="h-4 w-28 rounded skeleton-shimmer" />
          <div className="hidden sm:block h-4 w-28 rounded skeleton-shimmer" />
          <div className="h-4 w-24 rounded skeleton-shimmer" />
          <div className="hidden md:block h-4 w-16 rounded skeleton-shimmer" />
          <div className="h-5 w-20 rounded-full skeleton-shimmer" />
          <div className="h-4 w-16 rounded skeleton-shimmer ml-auto" />
        </div>
      ))}
    </div>
  )
}

// ---------- Component ----------
export function Classes() {
  const [classes, setClasses] = useState<GymClass[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")

  // Dialog state
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingClass, setEditingClass] = useState<GymClass | null>(null)
  const [form, setForm] = useState<ClassFormData>(emptyForm)
  const [saving, setSaving] = useState(false)

  // Delete state
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [deletingClass, setDeletingClass] = useState<GymClass | null>(null)
  const [deleting, setDeleting] = useState(false)

  const loadClasses = useCallback(async () => {
    setLoading(true)
    try {
      const { data } = await dypai.api.get("list-classes", {
        params: { search },
      })

      if (data) {
        setClasses(Array.isArray(data) ? data : (data.classes ?? []))
      } else {
        setClasses(demoClasses)
      }
    } catch {
      setClasses(demoClasses)
    } finally {
      setLoading(false)
    }
  }, [search])

  useEffect(() => {
    loadClasses()
  }, [loadClasses])

  // ---------- Handlers ----------
  const openCreate = () => {
    setEditingClass(null)
    setForm(emptyForm)
    setDialogOpen(true)
  }

  const openEdit = (cls: GymClass) => {
    setEditingClass(cls)
    setForm({
      name: cls.name,
      instructor: cls.instructor,
      day: cls.day,
      time: cls.time,
      capacity: String(cls.capacity),
    })
    setDialogOpen(true)
  }

  const openDelete = (cls: GymClass) => {
    setDeletingClass(cls)
    setDeleteDialogOpen(true)
  }

  const handleSave = async () => {
    if (!form.name.trim()) {
      toast.error("Class name is required")
      return
    }
    if (!form.instructor.trim()) {
      toast.error("Instructor is required")
      return
    }

    setSaving(true)
    try {
      const endpoint = editingClass ? "update-class" : "create-class"
      const payload = {
        ...(editingClass && { id: editingClass.id }),
        name: form.name.trim(),
        instructor: form.instructor.trim(),
        day: form.day,
        time: form.time,
        capacity: parseInt(form.capacity) || 20,
      }

      const { error } = editingClass
        ? await dypai.api.put(endpoint, payload)
        : await dypai.api.post(endpoint, payload)
      if (error) {
        toast.error(error.message ?? "Failed to save")
        return
      }

      toast.success(editingClass ? "Class updated" : "Class created")
      setDialogOpen(false)
      loadClasses()
    } catch {
      toast.error("Something went wrong")
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!deletingClass) return
    setDeleting(true)
    try {
      const { error } = await dypai.api.delete("delete-class", {
        params: { id: deletingClass.id },
      })
      if (error) {
        toast.error(error.message ?? "Failed to delete")
        return
      }
      toast.success("Class removed")
      setDeleteDialogOpen(false)
      setDeletingClass(null)
      loadClasses()
    } catch {
      toast.error("Something went wrong")
    } finally {
      setDeleting(false)
    }
  }

  const handleSearch = (value: string) => {
    setSearch(value)
  }

  const getCapacityVariant = (enrolled: number, capacity: number) => {
    const ratio = enrolled / capacity
    if (ratio >= 1) return "destructive"
    if (ratio >= 0.8) return "warning"
    return "success"
  }

  // Filter based on search
  const filtered = search
    ? classes.filter(
        (c) =>
          c.name.toLowerCase().includes(search.toLowerCase()) ||
          c.instructor.toLowerCase().includes(search.toLowerCase()) ||
          c.day.toLowerCase().includes(search.toLowerCase())
      )
    : classes

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">All Classes</h2>
          <p className="text-sm text-muted-foreground">
            Manage your gym class schedule
          </p>
        </div>
        <Button onClick={openCreate} size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Add class
        </Button>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search classes..."
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* Table */}
      <Card className="overflow-hidden">
        {/* Table header */}
        <div className="hidden sm:flex items-center gap-4 px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider bg-white/[0.02]">
          <div className="flex-1 min-w-0">Class</div>
          <div className="w-32">Instructor</div>
          <div className="w-28">Schedule</div>
          <div className="hidden md:block w-16">Time</div>
          <div className="w-28">Capacity</div>
          <div className="w-20 text-right">Actions</div>
        </div>
        <Separator className="bg-white/[0.04]" />

        {loading ? (
          <TableSkeleton />
        ) : filtered.length === 0 ? (
          /* Empty state */
          <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/[0.04] border border-white/[0.06] mb-4">
              <CalendarDays className="h-6 w-6 text-muted-foreground" />
            </div>
            <p className="text-sm font-medium mb-1">No classes found</p>
            <p className="text-xs text-muted-foreground mb-4 max-w-xs">
              {search
                ? "Try adjusting your search to find the class you're looking for"
                : "Get started by creating your first gym class"}
            </p>
            {!search && (
              <Button onClick={openCreate} size="sm" variant="secondary">
                <Plus className="h-4 w-4 mr-2" />
                Create class
              </Button>
            )}
          </div>
        ) : (
          /* Table body */
          <div>
            {filtered.map((cls, i) => (
              <div key={cls.id}>
                <div
                  className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 px-4 py-3.5 hover:bg-white/[0.02] transition-colors cursor-pointer group"
                  onClick={() => openEdit(cls)}
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate group-hover:text-primary transition-colors">
                      {cls.name}
                    </p>
                  </div>
                  <div className="w-32 hidden sm:block">
                    <p className="text-sm text-muted-foreground truncate">
                      {cls.instructor}
                    </p>
                  </div>
                  <div className="w-28">
                    <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                      <CalendarDays className="h-3.5 w-3.5" />
                      {cls.day}
                    </span>
                  </div>
                  <div className="hidden md:block w-16">
                    <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" />
                      {cls.time}
                    </span>
                  </div>
                  <div className="w-28">
                    <div className="flex items-center gap-2">
                      <Badge variant={getCapacityVariant(cls.enrolled, cls.capacity)}>
                        <Users className="h-3 w-3 mr-1" />
                        {cls.enrolled}/{cls.capacity}
                      </Badge>
                    </div>
                  </div>
                  <div className="w-20 flex justify-end gap-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        openEdit(cls)
                      }}
                      className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-white/[0.06] transition-colors opacity-0 group-hover:opacity-100"
                      aria-label="Edit"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        openDelete(cls)
                      }}
                      className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:text-red-400 hover:bg-red-500/10 transition-colors opacity-0 group-hover:opacity-100"
                      aria-label="Delete"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                {i < filtered.length - 1 && <Separator className="bg-white/[0.04]" />}
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent onClose={() => setDialogOpen(false)}>
          <DialogHeader>
            <DialogTitle>
              {editingClass ? "Edit Class" : "Add New Class"}
            </DialogTitle>
            <DialogDescription>
              {editingClass
                ? "Update the class details below and save."
                : "Fill in the details to create a new gym class."}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="class-name" className="text-sm font-medium">
                Class Name
              </label>
              <Input
                id="class-name"
                placeholder="e.g. CrossFit, Yoga, Boxing"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                autoFocus
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="class-instructor" className="text-sm font-medium">
                Instructor
              </label>
              <Input
                id="class-instructor"
                placeholder="Instructor name"
                value={form.instructor}
                onChange={(e) => setForm({ ...form, instructor: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label htmlFor="class-day" className="text-sm font-medium">
                  Day
                </label>
                <select
                  id="class-day"
                  value={form.day}
                  onChange={(e) => setForm({ ...form, day: e.target.value })}
                  className={cn(
                    "flex h-10 w-full rounded-md border border-input bg-white/[0.02] px-3 py-2 text-sm text-foreground transition-colors",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  )}
                >
                  {days.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="class-time" className="text-sm font-medium">
                  Time
                </label>
                <Input
                  id="class-time"
                  type="time"
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="class-capacity" className="text-sm font-medium">
                  Capacity
                </label>
                <Input
                  id="class-capacity"
                  type="number"
                  min="1"
                  placeholder="20"
                  value={form.capacity}
                  onChange={(e) => setForm({ ...form, capacity: e.target.value })}
                />
              </div>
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
              ) : editingClass ? (
                "Save changes"
              ) : (
                "Create class"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete confirmation */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent onClose={() => setDeleteDialogOpen(false)}>
          <DialogHeader>
            <DialogTitle>Remove Class</DialogTitle>
            <DialogDescription>
              Are you sure you want to remove "{deletingClass?.name}"? This action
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
const demoClasses: GymClass[] = [
  {
    id: "1",
    name: "CrossFit",
    instructor: "Coach Mike",
    day: "Monday",
    time: "07:00",
    capacity: 25,
    enrolled: 22,
  },
  {
    id: "2",
    name: "Yoga Flow",
    instructor: "Ana Rivera",
    day: "Monday",
    time: "09:00",
    capacity: 30,
    enrolled: 18,
  },
  {
    id: "3",
    name: "Boxing",
    instructor: "Jake Wilson",
    day: "Tuesday",
    time: "18:00",
    capacity: 20,
    enrolled: 20,
  },
  {
    id: "4",
    name: "HIIT Circuit",
    instructor: "Coach Mike",
    day: "Wednesday",
    time: "06:30",
    capacity: 20,
    enrolled: 15,
  },
  {
    id: "5",
    name: "Pilates",
    instructor: "Sofia Grant",
    day: "Wednesday",
    time: "10:00",
    capacity: 15,
    enrolled: 12,
  },
  {
    id: "6",
    name: "Spin Class",
    instructor: "Tom Harris",
    day: "Thursday",
    time: "07:00",
    capacity: 30,
    enrolled: 28,
  },
  {
    id: "7",
    name: "Kickboxing",
    instructor: "Jake Wilson",
    day: "Friday",
    time: "17:30",
    capacity: 20,
    enrolled: 14,
  },
  {
    id: "8",
    name: "Strength Training",
    instructor: "Coach Mike",
    day: "Saturday",
    time: "09:00",
    capacity: 15,
    enrolled: 10,
  },
  {
    id: "9",
    name: "Zumba",
    instructor: "Ana Rivera",
    day: "Saturday",
    time: "11:00",
    capacity: 35,
    enrolled: 30,
  },
]
