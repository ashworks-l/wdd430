
import Link from "next/link";
import { createProject } from "@/lib/actions";

export default function NewProjectPage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">
        Add New Project
      </h1>

      <p className="mt-3 text-gray-600">
        Enter the information for your new project.
      </p>

      <form
        action={createProject}
        className="mt-8 max-w-2xl space-y-5"
      >
        <div>
          <label htmlFor="title" className="mb-2 block font-medium">
            Project Title
          </label>

          <input
            id="title"
            name="title"
            type="text"
            required
            className="w-full rounded-lg border p-3"
            placeholder="Project title"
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
            className="w-full rounded-lg border p-3"
            placeholder="Describe your project"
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
            defaultValue="school"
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
            type="text"
            required
            className="w-full rounded-lg border p-3"
            placeholder="Next.js, TypeScript, Tailwind CSS"
          />

          <p className="mt-1 text-sm text-gray-500">
            Separate technologies with commas.
          </p>
        </div>

        <div>
          <label htmlFor="github" className="mb-2 block font-medium">
            GitHub URL
          </label>

          <input
            id="github"
            name="github"
            type="url"
            className="w-full rounded-lg border p-3"
            placeholder="https://github.com/username/project"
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
            className="w-full rounded-lg border p-3"
            placeholder="https://example.com"
          />
        </div>

        <div className="flex flex-wrap gap-3 pt-3">
          <button
            type="submit"
            className="rounded-lg bg-green-700 px-5 py-3 font-medium text-white hover:bg-green-800"
          >
            Create Project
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

