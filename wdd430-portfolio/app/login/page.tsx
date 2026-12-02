
import type { Metadata } from "next";
import LoginForm from "./LoginForm";

export const metadata: Metadata = {
  title: "Admin Login",
  description: "Sign in to manage portfolio projects.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function LoginPage() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-6 py-12">
      <section className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-slate-900">
          Admin Login
        </h1>

        <p className="mt-3 text-slate-600">
          Sign in to manage your portfolio projects.
        </p>

        <LoginForm />
      </section>
    </main>
  );
}
