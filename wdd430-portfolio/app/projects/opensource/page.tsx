
import type { Metadata } from "next";
import ProjectList from "../ProjectList";

export const metadata: Metadata = {
  title: "Open Source Projects",
  description:
    "Discover my open source web development projects and the technologies used to build them.",
};

export default function OpenSourcePage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">
        Open Source Projects
      </h1>

      <p className="mt-4">
        Here are my open source projects.
      </p>

      <ProjectList type="opensource" />
    </main>
  );
}
