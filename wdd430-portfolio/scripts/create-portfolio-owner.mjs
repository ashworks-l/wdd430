import { sql } from "@vercel/postgres";
import bcrypt from "bcryptjs";

const email = process.env.OWNER_EMAIL?.trim().toLowerCase();
const password = process.env.OWNER_PASSWORD;
const name = process.env.OWNER_NAME?.trim() || "Portfolio Owner";

if (!email || !password) {
  throw new Error("OWNER_EMAIL and OWNER_PASSWORD are required.");
}

if (password.length < 12) {
  throw new Error("Use a password with at least 12 characters.");
}

await sql`
  CREATE TABLE IF NOT EXISTS portfolio_users (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )
`;

const passwordHash = await bcrypt.hash(password, 12);

await sql`
  INSERT INTO portfolio_users (name, email, password_hash)
  VALUES (${name}, ${email}, ${passwordHash})
  ON CONFLICT (email)
  DO UPDATE SET
    name = EXCLUDED.name,
    password_hash = EXCLUDED.password_hash
`;

console.log("Portfolio owner created or updated successfully.");
