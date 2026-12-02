import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { auth } from "@/auth";
import NavLinks from "./NavLinks";

async function AuthenticatedNavigation() {
  await connection();

  const session = await auth();

  return <NavLinks isLoggedIn={Boolean(session?.user)} />;
}

export default function Header() {
  return (
    <header className="bg-slate-900 px-6 py-5 text-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between">
        <Link href="/" className="text-xl font-bold">
          My Portfolio
        </Link>

        <Suspense
          fallback={
            <div className="flex gap-6">
              <span>Home</span>
              <span>About</span>
              <span>Contact</span>
              <span>Projects</span>
            </div>
          }
        >
          <AuthenticatedNavigation />
        </Suspense>
      </nav>
    </header>
  );
}
