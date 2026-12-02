import { sql } from "@vercel/postgres";

export interface PortfolioUser {
  id: number;
  name: string;
  email: string;
  password_hash: string;
}

export async function getUserByEmail(
  email: string
): Promise<PortfolioUser | null> {
  const normalizedEmail = email.trim().toLowerCase();

  const result = await sql`
    SELECT id, name, email, password_hash
    FROM portfolio_users
    WHERE LOWER(email) = ${normalizedEmail}
    LIMIT 1
  `;

  const user = result.rows[0] as PortfolioUser | undefined;

  return user ?? null;
}
