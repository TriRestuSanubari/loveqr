import { AdminShell } from "@/components/admin/AdminShell";
import { MemoryForm } from "@/components/admin/MemoryForm";
import { requireAdmin } from "@/lib/auth";

export default async function NewMemoryPage() {
  await requireAdmin();

  return (
    <AdminShell>
      <MemoryForm />
    </AdminShell>
  );
}
