import Link from "next/link";
import { Suspense } from "react";
import { getProjects } from "@/lib/projects-db";
import DeleteProjectButton from "@/app/projects/DeleteProjectButton";

export default function DashboardProjectsPage() {
  return (
    <main>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Manage Projects</h1>
          <p className="mt-2 text-slate-600">
            Manage the projects displayed in your public portfolio.
          </p>
        </div>

        <Link
          href="/dashboard/projects/new"
          className="rounded-lg bg-green-700 px-5 py-3 font-medium text-white hover:bg-green-800"
        >
          + Add Project
        </Link>
      </div>

      <Suspense fallback={<p className="mt-8">Loading projects...</p>}>
        <ProjectList />
      </Suspense>
    </main>
  );
}

async function ProjectList() {
  const projects = await getProjects();

  if (projects.length === 0) {
    return <p className="mt-8">No projects found.</p>;
  }

  return (
    <div className="mt-8 grid gap-6 md:grid-cols-2">
      {projects.map((project) => (
        <article
          key={project.id}
          className="rounded-lg border p-6 shadow-sm"
        >
          <h2 className="text-xl font-bold">{project.title}</h2>

          <p className="mt-2">{project.description}</p>

          <p className="mt-3 text-sm font-semibold">
            Type: {project.type}
          </p>

          <p className="mt-2 text-sm">
            Technologies: {project.technologies.join(", ")}
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href={`/dashboard/projects/${project.id}/edit`}
              className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
            >
              Edit
            </Link>

            <DeleteProjectButton id={project.id} />
          </div>
        </article>
      ))}
    </div>
  );
}
