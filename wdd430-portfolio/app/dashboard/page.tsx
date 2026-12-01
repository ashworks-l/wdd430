import Link from "next/link";

export default function DashboardPage() {
  return (
    <main>
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>

      <p className="mt-3 text-slate-600">
        Welcome to your portfolio administration area.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <Link
          href="/dashboard/projects"
          className="rounded-xl border p-6 shadow-sm transition hover:bg-slate-50"
        >
          <h2 className="text-xl font-bold">Manage Projects</h2>
          <p className="mt-2 text-slate-600">
            View, edit, and delete your portfolio projects.
          </p>
        </Link>

        <Link
          href="/dashboard/projects/new"
          className="rounded-xl border p-6 shadow-sm transition hover:bg-slate-50"
        >
          <h2 className="text-xl font-bold">Add New Project</h2>
          <p className="mt-2 text-slate-600">
            Add a project to your public portfolio.
          </p>
        </Link>
      </div>
    </main>
  );
}
