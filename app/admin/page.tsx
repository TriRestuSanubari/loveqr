import Link from "next/link";
import { FaQrcode } from "react-icons/fa6";
import { FiEye, FiHeart, FiImage, FiPlus } from "react-icons/fi";
import { AdminShell } from "@/components/admin/AdminShell";
import { QrTools } from "@/components/admin/QrTools";
import { StatsCard } from "@/components/admin/StatsCard";
import { requireAdmin } from "@/lib/auth";
import { getDashboardStats, getPublicUrl } from "@/lib/data";
import { deleteMemory } from "@/lib/actions";

export default async function AdminPage() {
  await requireAdmin();
  const stats = await getDashboardStats();

  return (
    <AdminShell>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="admin-eyebrow">Admin Dashboard</p>
          <h1 className="admin-title">Memory command center</h1>
        </div>
        <Link className="primary-button" href="/admin/memories/new">
          <FiPlus /> New memory
        </Link>
      </div>

      <section className="mt-6 grid gap-4 md:grid-cols-3">
        <StatsCard icon={FiHeart} label="Memory pages" value={stats.totalMemories} tone="bg-rose-100 text-rose-600" />
        <StatsCard icon={FaQrcode} label="Total QR scans" value={stats.totalScans} tone="bg-violet-100 text-violet-600" />
        <StatsCard icon={FiImage} label="Photos uploaded" value={stats.totalPhotos} tone="bg-amber-100 text-amber-600" />
      </section>

      <section className="mt-6 grid gap-5 lg:grid-cols-[1fr_360px]">
        <div className="admin-panel">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="admin-eyebrow">Recent memories</p>
              <h2 className="section-title">Manage stories</h2>
            </div>
          </div>
          <div className="mt-4 space-y-3">
            {stats.recentMemories.map((memory) => (
              <article className="rounded-[1.5rem] border border-rose-100 bg-white/70 p-4 shadow-sm" key={memory.id}>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-black">{memory.couple_names}</h3>
                    <p className="mt-1 text-sm text-zinc-500">{memory.relationship_title}</p>
                    <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-rose-500">
                      <FiEye /> {memory.view_count} views
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Link className="secondary-button" href={`/memory/${memory.slug}`} target="_blank">
                      Preview
                    </Link>
                    <Link className="secondary-button" href={`/admin/memories/${memory.id}`}>
                      Edit
                    </Link>
                    <form action={deleteMemory}>
                      <input name="id" type="hidden" value={memory.id} />
                      <button className="danger-button" type="submit">
                        Delete
                      </button>
                    </form>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className="admin-panel">
          <p className="admin-eyebrow">QR Generator</p>
          <h2 className="section-title">Shareable links</h2>
          <div className="mt-4 space-y-4">
            {stats.recentMemories.slice(0, 2).map((memory) => (
              <QrTools key={memory.id} url={getPublicUrl(memory.slug)} />
            ))}
          </div>
        </aside>
      </section>
    </AdminShell>
  );
}
