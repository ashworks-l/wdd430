"use server";

import { auth } from "@/auth";
import { sql } from "@vercel/postgres";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

const ProjectFormSchema = z.object({
  title: z.string().trim().min(1, "Title is required."),
  description: z.string().trim().min(1, "Description is required."),
  type: z.enum(["opensource", "school"]),
  technologies: z
    .string()
    .transform((value) =>
      value
        .split(",")
        .map((technology) => technology.trim())
        .filter(Boolean)
    )
    .pipe(
      z.array(z.string()).min(1, "Enter at least one technology.")
    ),
  github: z.preprocess(
    (value) => (value === "" ? undefined : value),
    z.string().url("Enter a valid GitHub URL.").optional()
  ),
  demo: z.preprocess(
    (value) => (value === "" ? undefined : value),
    z.string().url("Enter a valid demo URL.").optional()
  ),
});

async function requireOwnerSession() {
  const session = await auth();
  const ownerEmail = process.env.OWNER_EMAIL?.trim().toLowerCase();
  const sessionEmail = session?.user?.email?.trim().toLowerCase();

  if (!ownerEmail || !sessionEmail || sessionEmail !== ownerEmail) {
    redirect("/login");
  }
}

function validateProject(formData: FormData) {
  const result = ProjectFormSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    type: formData.get("type"),
    technologies: formData.get("technologies"),
    github: formData.get("github"),
    demo: formData.get("demo"),
  });

  if (!result.success) {
    const message = result.error.issues
      .map((issue) => issue.message)
      .join(" ");

    throw new Error(message);
  }

  return result.data;
}

function revalidateProjects() {
  revalidatePath("/projects");
  revalidatePath("/projects/opensource");
  revalidatePath("/projects/school");
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/projects");
}

export async function createProject(formData: FormData) {
  await requireOwnerSession();

  const project = validateProject(formData);
  const technologiesJson = JSON.stringify(project.technologies);

  await sql`
    INSERT INTO projects (
      title,
      description,
      type,
      technologies,
      github,
      demo
    )
    VALUES (
      ${project.title},
      ${project.description},
      ${project.type},
      ARRAY(
        SELECT jsonb_array_elements_text(${technologiesJson}::jsonb)
      ),
      ${project.github ?? null},
      ${project.demo ?? null}
    )
  `;

  revalidateProjects();

  redirect("/dashboard/projects");
}

export async function updateProject(
  id: number,
  formData: FormData
) {
  await requireOwnerSession();

  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Invalid project ID.");
  }

  const project = validateProject(formData);
  const technologiesJson = JSON.stringify(project.technologies);

  await sql`
    UPDATE projects
    SET
      title = ${project.title},
      description = ${project.description},
      type = ${project.type},
      technologies = ARRAY(
        SELECT jsonb_array_elements_text(${technologiesJson}::jsonb)
      ),
      github = ${project.github ?? null},
      demo = ${project.demo ?? null}
    WHERE id = ${id}
  `;

  revalidateProjects();

  redirect("/dashboard/projects");
}

export async function deleteProject(formData: FormData) {
  await requireOwnerSession();

  const idValue = formData.get("id");
  const id = Number(idValue);

  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Invalid project ID.");
  }

  await sql`
    DELETE FROM projects
    WHERE id = ${id}
  `;

  revalidateProjects();

  redirect("/dashboard/projects");
}
