
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getProjectById } from "@/lib/projects-db";
import { updateProject } from "@/lib/actions";

interface EditProjectPageProps {
  params: Promise<{
    id: string;
  }>;
}

async function EditProjectForm({
  params,
}: EditProjectPageProps) {
  const { id: idParam } = await params;
  const id = Number(idParam);

  if (!Number.isInteger(id) || id <= 0) {
    notFound();
  }

  const project = await getProjectById(id);

  if (!project) {
    notFound();
  }

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">
        Edit Project
      </h1>

      <p className="mt-3 text-gray-600">
        Update the information for {project.title}.
      </p>

      <form
        action={updateProject.bind(null, id)}
        className="mt-8 max-w-2xl space-y-5"
      >
        <input
          type="hidden"
          name="id"
          value={project.id}
        />

        <div>
          <label htmlFor="title" className="mb-2 block font-medium">
            Project Title
          </label>
          <input
            id="title"
            name="title"
            required
            defaultValue={project.title}
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div>
          <label htmlFor="description" className="mb-2 block font-medium">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            required
            rows={5}
            defaultValue={project.description}
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div>
          <label htmlFor="type" className="mb-2 block font-medium">
            Project Type
          </label>
          <select
            id="type"
            name="type"
            required
            defaultValue={project.type}
            className="w-full rounded-lg border p-3"
          >
            <option value="school">School</option>
            <option value="opensource">Open Source</option>
          </select>
        </div>

        <div>
          <label htmlFor="technologies" className="mb-2 block font-medium">
            Technologies
          </label>
          <input
            id="technologies"
            name="technologies"
            required
            defaultValue={project.technologies.join(", ")}
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div>
          <label htmlFor="github" className="mb-2 block font-medium">
            GitHub URL
          </label>
          <input
            id="github"
            name="github"
            type="url"
            defaultValue={project.github ?? ""}
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div>
          <label htmlFor="demo" className="mb-2 block font-medium">
            Demo URL
          </label>
          <input
            id="demo"
            name="demo"
            type="url"
            defaultValue={project.demo ?? ""}
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div className="flex flex-wrap gap-3 pt-3">
          <button
            type="submit"
            className="rounded-lg bg-green-700 px-5 py-3 font-medium text-white hover:bg-green-800"
          >
            Save Changes
          </button>

          <Link
            href="/projects"
            className="rounded-lg border px-5 py-3 font-medium hover:bg-gray-50"
          >
            Cancel
          </Link>
        </div>
      </form>
    </main>
  );
}

export default function EditProjectPage({
  params,
}: EditProjectPageProps) {
  return (
    <Suspense
      fallback={
        <main className="p-8">
          <p>Loading project...</p>
        </main>
      }
    >
      <EditProjectForm params={params} />
    </Suspense>
  );
}

