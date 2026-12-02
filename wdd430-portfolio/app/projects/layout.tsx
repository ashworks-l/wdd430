
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore my web development projects, including open source and school projects.",
};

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
      </nav>

      {children}
    </section>
  );
}
