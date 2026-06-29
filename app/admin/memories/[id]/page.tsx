import { notFound } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { MemoryForm } from "@/components/admin/MemoryForm";
import { requireAdmin } from "@/lib/auth";
import { getMemoryById } from "@/lib/data";

export default async function EditMemoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  const memory = await getMemoryById(id);

  if (!memory) {
    notFound();
  }

  return (
    <AdminShell>
      <MemoryForm memory={memory} />
    </AdminShell>
  );
}
