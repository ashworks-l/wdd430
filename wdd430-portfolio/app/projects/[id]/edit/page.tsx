import { redirect } from "next/navigation";

export const instant = false;

interface EditProjectPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditProjectPage({
  params,
}: EditProjectPageProps) {
  const { id } = await params;
  redirect(`/dashboard/projects/${encodeURIComponent(id)}/edit`);
}
