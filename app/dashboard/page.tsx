import Link from "next/link";
import { Button } from "@/components/ui";

export const metadata = {
  title: "Dashboard",
  description: "Your workspaces",
};

export default function DashboardPage() {
  return (
    <div className="container mx-auto py-10">
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Manage your workspaces and documents.
          </p>
        </div>
        
        <div className="flex gap-4">
          <Link href="/dashboard/new-workspace">
            <Button>Create New Workspace</Button>
          </Link>
        </div>
        
        <div className="grid gap-6">
          <div className="p-6 border rounded-lg">
            <h3 className="text-lg font-semibold mb-2">Welcome to Lipi</h3>
            <p className="text-muted-foreground">
              Start by creating your first workspace to organize your documents and projects.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
