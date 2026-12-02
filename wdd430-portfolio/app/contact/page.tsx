
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Me",
  description:
    "Get in touch with me about web development, projects, and opportunities.",
};

export default function ContactPage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">
        Contact Me
      </h1>

      <p className="mt-4">
        Welcome to my contact page!
        Feel free to get in touch with me.
      </p>
    </main>
  );
}
