import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { dypai } from "@/lib/dypai"
import { toast } from "sonner"
import { Loader2, Save, Building2, Globe } from "lucide-react"

interface SettingsForm {
  business_name: string
  logo_url: string
  contact_email: string
  timezone: string
}

const emptySettings: SettingsForm = {
  business_name: "",
  logo_url: "",
  contact_email: "",
  timezone: "UTC",
}

function SettingsSkeleton() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="h-4 w-24 rounded skeleton-shimmer" />
        <div className="h-10 w-full rounded skeleton-shimmer" />
      </div>
      <div className="space-y-2">
        <div className="h-4 w-20 rounded skeleton-shimmer" />
        <div className="h-10 w-full rounded skeleton-shimmer" />
      </div>
      <div className="space-y-2">
        <div className="h-4 w-28 rounded skeleton-shimmer" />
        <div className="h-10 w-full rounded skeleton-shimmer" />
      </div>
    </div>
  )
}

export function Settings() {
  const [form, setForm] = useState<SettingsForm>(emptySettings)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    loadSettings()
  }, [])

  const loadSettings = async () => {
    setLoading(true)
    try {
      const { data } = await dypai.api.get("get-settings")
      const row = Array.isArray(data) ? data[0] : data
      if (row) {
        setForm({
          business_name: row.business_name ?? "",
          logo_url: row.logo_url ?? "",
          contact_email: row.contact_email ?? "",
          timezone: row.timezone ?? "UTC",
        })
      }
    } catch {
      // Settings endpoint not configured yet — use defaults
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.business_name.trim()) {
      toast.error("Gym name is required")
      return
    }

    setSaving(true)
    try {
      const { error } = await dypai.api.post("update-settings", form)
      if (error) {
        toast.error(error.message ?? "Failed to save settings")
        return
      }
      toast.success("Settings saved successfully")
    } catch {
      toast.error("Something went wrong")
    } finally {
      setSaving(false)
    }
  }

  const updateField = (key: keyof SettingsForm, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <div className="max-w-2xl space-y-8 animate-fade-in">
      {/* Gym info */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
              <Building2 className="h-4 w-4 text-primary" />
            </div>
            <div>
              <CardTitle className="text-base">Gym Information</CardTitle>
              <CardDescription>
                Basic details about your gym
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <SettingsSkeleton />
          ) : (
            <form onSubmit={handleSave} className="space-y-5">
              <div className="space-y-2">
                <label htmlFor="business_name" className="text-sm font-medium">
                  Gym Name
                </label>
                <Input
                  id="business_name"
                  placeholder="My Gym"
                  value={form.business_name}
                  onChange={(e) => updateField("business_name", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="logo_url" className="text-sm font-medium">
                  Logo URL
                </label>
                <Input
                  id="logo_url"
                  type="url"
                  placeholder="https://example.com/logo.png"
                  value={form.logo_url}
                  onChange={(e) => updateField("logo_url", e.target.value)}
                />
                <p className="text-xs text-muted-foreground">
                  Direct link to your logo image (PNG or SVG recommended)
                </p>
              </div>

              <div className="space-y-2">
                <label htmlFor="contact_email" className="text-sm font-medium">
                  Contact Email
                </label>
                <Input
                  id="contact_email"
                  type="email"
                  placeholder="contact@mygym.com"
                  value={form.contact_email}
                  onChange={(e) => updateField("contact_email", e.target.value)}
                />
              </div>

              <Separator className="bg-white/[0.04]" />

              <div className="flex justify-end">
                <Button type="submit" disabled={saving}>
                  {saving ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="mr-2 h-4 w-4" />
                      Save changes
                    </>
                  )}
                </Button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>

      {/* App configuration */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/10 border border-violet-500/20">
              <Globe className="h-4 w-4 text-violet-400" />
            </div>
            <div>
              <CardTitle className="text-base">App Configuration</CardTitle>
              <CardDescription>
                Regional and display preferences
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-2">
              <div className="h-4 w-20 rounded skeleton-shimmer" />
              <div className="h-10 w-full rounded skeleton-shimmer" />
            </div>
          ) : (
            <div className="space-y-5">
              <div className="space-y-2">
                <label htmlFor="timezone" className="text-sm font-medium">
                  Timezone
                </label>
                <Input
                  id="timezone"
                  placeholder="UTC"
                  value={form.timezone}
                  onChange={(e) => updateField("timezone", e.target.value)}
                />
                <p className="text-xs text-muted-foreground">
                  Used for class scheduling and date formatting (e.g. America/New_York)
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
