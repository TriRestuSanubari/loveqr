import Link from "next/link";
import { FiHeart, FiHome, FiLogOut, FiPlusCircle } from "react-icons/fi";
import { logout } from "@/lib/actions";

export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#fff7fb] text-zinc-950">
      <aside className="fixed inset-x-0 bottom-0 z-30 border-t border-white/80 bg-white/80 px-4 py-3 shadow-[0_-12px_40px_rgba(244,114,182,0.16)] backdrop-blur-xl md:inset-y-4 md:left-4 md:right-auto md:w-64 md:rounded-[2rem] md:border md:py-6">
        <div className="hidden px-4 md:block">
          <Link href="/" className="flex items-center gap-3 text-xl font-black text-rose-600">
            <span className="grid size-11 place-items-center rounded-2xl bg-rose-100">
              <FiHeart />
            </span>
            LoveQR
          </Link>
          <p className="mt-3 text-sm leading-6 text-zinc-500">
            QR memory pages, tiny romance operations center.
          </p>
        </div>
        <nav className="mx-auto flex max-w-md items-center justify-around gap-2 md:mt-10 md:max-w-none md:flex-col md:items-stretch">
          <Link className="admin-nav-link" href="/admin">
            <FiHome /> <span>Dashboard</span>
          </Link>
          <Link className="admin-nav-link" href="/admin/memories/new">
            <FiPlusCircle /> <span>Create</span>
          </Link>
          <form action={logout}>
            <button className="admin-nav-link w-full" type="submit">
              <FiLogOut /> <span>Logout</span>
            </button>
          </form>
        </nav>
      </aside>
      <main className="px-4 pb-28 pt-6 md:ml-72 md:px-8 md:pb-10">
        {children}
      </main>
    </div>
  );
}
