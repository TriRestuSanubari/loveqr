import Link from "next/link";
import { FiHeart, FiLock, FiMail } from "react-icons/fi";
import { login } from "@/lib/actions";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <main className="grid min-h-screen place-items-center bg-[linear-gradient(135deg,#fff7fb,#fff,#f5f3ff)] px-4 py-10 text-zinc-950">
      <form action={login} className="w-full max-w-md rounded-[2rem] border border-white/80 bg-white/78 p-6 shadow-[0_30px_100px_rgba(244,114,182,0.2)] backdrop-blur">
        <Link href="/" className="mx-auto grid size-16 place-items-center rounded-3xl bg-rose-100 text-3xl text-rose-500">
          <FiHeart />
        </Link>
        <h1 className="mt-6 text-center text-3xl font-black">Welcome back</h1>
        <p className="mt-2 text-center text-zinc-500">Sign in to manage LoveQR memories.</p>
        {error ? <p className="mt-4 rounded-2xl bg-rose-50 p-3 text-sm font-semibold text-rose-600">{error}</p> : null}
        <label className="field-label mt-6">
          Email
          <span className="relative block">
            <FiMail className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input className="field-input pl-11" name="email" type="email" required placeholder="admin@loveqr.app" />
          </span>
        </label>
        <label className="field-label mt-4">
          Password
          <span className="relative block">
            <FiLock className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input className="field-input pl-11" name="password" type="password" required placeholder="••••••••" />
          </span>
        </label>
        <label className="mt-4 flex items-center gap-3 text-sm font-semibold text-zinc-600">
          <input className="size-4 accent-rose-500" name="remember" type="checkbox" />
          Remember me
        </label>
        <button className="primary-button mt-6 w-full justify-center" type="submit">
          Login
        </button>
        <p className="mt-5 text-center text-xs leading-5 text-zinc-400">
          Made with love by LoveQR team
        </p>
      </form>
    </main>
  );
}
