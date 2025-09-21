"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Button, Input } from "@/components/ui";

export function WorkspaceForm() {
  const router = useRouter();
  const [workspaceName, setWorkspaceName] = React.useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!workspaceName.trim()) return;
    
    // Simulate creating workspace and redirect
    setTimeout(() => {
      router.push(`/dashboard`);
    }, 500);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium">
          Workspace Name
        </label>
        <Input
          id="name"
          placeholder="e.g., My Awesome Project"
          value={workspaceName}
          onChange={(e) => setWorkspaceName(e.target.value)}
          required
          minLength={3}
        />
      </div>
      
      <Button type="submit" disabled={!workspaceName.trim()}>
        Create workspace
      </Button>
    </form>
  );
}