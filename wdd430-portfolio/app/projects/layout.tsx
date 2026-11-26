
import Link from "next/link";

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="p-6">
      <nav className="mb-6 flex flex-wrap items-center gap-6 border-b pb-4">
        <Link href="/projects" prefetch={false}>
          Overview
        </Link>

        <Link href="/projects/opensource" prefetch={false}>
          Open Source
        </Link>

        <Link href="/projects/school" prefetch={false}>
          School
        </Link>

        <Link
          href="/projects/new"
          className="rounded-lg bg-green-700 px-4 py-2 text-white hover:bg-green-800"
        >
          + Add Project
        </Link>
      </nav>

      {children}
    </section>
  );
}
