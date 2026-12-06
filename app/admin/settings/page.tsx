import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Settings, Database, Globe, Bell } from "lucide-react";

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-balance">Settings</h1>
        <p className="text-muted-foreground">
          Read-only overview. Editing settings from this page is not available yet.
        </p>
      </div>

      <div className="grid gap-6">
        {/* General Settings */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              <CardTitle>General settings</CardTitle>
            </div>
            <CardDescription>
              Basic site configuration
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <label htmlFor="site-name" className="text-sm font-medium">Site name</label>
              <Input id="site-name" defaultValue="VibeStack" readOnly />
            </div>
            <div className="grid gap-2">
              <label htmlFor="site-description" className="text-sm font-medium">Site description</label>
              <Input 
                id="site-description" 
                defaultValue="Curated AI tools for developers"
                readOnly
              />
            </div>
          </CardContent>
        </Card>

        {/* Database Status */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Database className="h-5 w-5" />
              <CardTitle>Database</CardTitle>
            </div>
            <CardDescription>
              Database connection status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Connection status</p>
                <p className="text-sm text-muted-foreground">Supabase PostgreSQL</p>
              </div>
              <Badge className="rounded-none bg-secondary text-caption font-semibold text-success">Connected</Badge>
            </div>
          </CardContent>
        </Card>

        {/* SEO Settings */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Globe className="h-5 w-5" />
              <CardTitle>SEO settings</CardTitle>
            </div>
            <CardDescription>
              Search engine optimization
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <span className="text-sm font-medium">Enable sitemap</span>
                <p className="text-sm text-muted-foreground">
                  Automatically generate sitemap.xml
                </p>
              </div>
              <input type="checkbox" defaultChecked disabled aria-label="Enable sitemap" className="h-4 w-4" />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <span className="text-sm font-medium">Enable RSS feed</span>
                <p className="text-sm text-muted-foreground">
                  Generate RSS feed for blog posts
                </p>
              </div>
              <input type="checkbox" defaultChecked disabled aria-label="Enable RSS feed" className="h-4 w-4" />
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              <CardTitle>Notifications</CardTitle>
            </div>
            <CardDescription>
              Email and notification settings
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <span className="text-sm font-medium">New tool submissions</span>
                <p className="text-sm text-muted-foreground">
                  Get notified when users submit new tools
                </p>
              </div>
              <input type="checkbox" disabled aria-label="New tool submissions" className="h-4 w-4" />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <span className="text-sm font-medium">Webhook failures</span>
                <p className="text-sm text-muted-foreground">
                  Notify when Stripe webhook processing fails
                </p>
              </div>
              <input type="checkbox" disabled aria-label="Webhook failures" className="h-4 w-4" />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <span className="text-sm font-medium">Weekly reports</span>
                <p className="text-sm text-muted-foreground">
                  Receive weekly analytics reports
                </p>
              </div>
              <input type="checkbox" disabled aria-label="Weekly reports" className="h-4 w-4" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
