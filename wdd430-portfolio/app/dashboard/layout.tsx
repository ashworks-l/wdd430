
import type { Metadata } from "next";
import Link from "next/link";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { logout } from "./actions";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Manage your portfolio projects and content.",
  robots: {
    index: false,
    follow: false,
  },
};

export const instant = false;

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  const ownerEmail = process.env.OWNER_EMAIL?.trim().toLowerCase();
  const sessionEmail = session?.user?.email?.trim().toLowerCase();

  if (!ownerEmail || !sessionEmail || sessionEmail !== ownerEmail) {
    redirect("/login");
  }

  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-8">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b pb-5">
        <div>
          <p className="text-sm text-slate-500">Signed in as</p>
          <p className="font-medium">{sessionEmail}</p>
        </div>

        <form action={logout}>
          <button
            type="submit"
            className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-slate-50"
          >
            Sign Out
          </button>
        </form>
      </header>

      <nav className="mb-8 flex flex-wrap gap-5 border-b pb-4">
        <Link href="/dashboard" className="font-medium hover:underline">
          Dashboard
        </Link>

        <Link
          href="/dashboard/projects"
          className="font-medium hover:underline"
        >
          Manage Projects
        </Link>

        <Link
          href="/dashboard/projects/new"
          className="font-medium hover:underline"
        >
          Add Project
        </Link>

        <Link href="/projects" className="font-medium hover:underline">
          View Public Portfolio
        </Link>
      </nav>

      {children}
    </section>
  );
}
