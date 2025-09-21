import Image from "next/image";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Separator,
} from "@/components/ui";
import { WorkspaceForm } from "./workspace-form";

export const metadata = {
  title: "Create a workspace",
  description: "Create a new workspace to organize your projects.",
};

export default function WorkspaceSetupPage() {
  return (
    <div className="flex h-screen items-center justify-center">
      <section className="flex size-full flex-col items-center justify-center gap-14 px-4">
        <h1 className="text-center font-heading text-4xl font-bold [text-shadow:_0_4px_0_#e1e1e1] dark:bg-gradient-to-br dark:from-neutral-200 dark:to-neutral-600 dark:bg-clip-text dark:text-transparent dark:[text-shadow:none] sm:text-5xl md:text-6xl">
          Create your first
          <br />
          workspace
        </h1>

        <Card className="z-10 h-fit w-full max-w-xl shadow-lg">
          <CardHeader>
            <CardTitle>Create a new workspace.</CardTitle>
            <CardDescription>
              Workspaces are where you can organize your projects and invite
              collaborators.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <WorkspaceForm />
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
