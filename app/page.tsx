import Link from "next/link";
import { FaQrcode } from "react-icons/fa6";
import { FiArrowRight, FiHeart, FiImage, FiMusic } from "react-icons/fi";

const features = [
  { icon: FaQrcode, label: "QR story links" },
  { icon: FiImage, label: "Polaroid galleries" },
  { icon: FiMusic, label: "Music and letters" },
  { icon: FiHeart, label: "Cute themes" },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#fff8fb] text-zinc-950">
      <section className="relative grid min-h-[92svh] content-center px-4 py-10 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(251,113,133,0.22),transparent_30%),radial-gradient(circle_at_80%_10%,rgba(196,181,253,0.24),transparent_28%),linear-gradient(135deg,#fff7fb,#fff,#f5f3ff)]" />
        <div className="relative mx-auto grid w-full max-w-6xl gap-10 md:grid-cols-[1fr_0.82fr] md:items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/75 bg-white/70 px-4 py-2 text-sm font-bold text-rose-600 shadow-sm backdrop-blur">
              <FiHeart /> QR-based digital memory website
            </p>
            <h1 className="mt-6 max-w-3xl text-5xl font-black leading-tight text-zinc-950 sm:text-6xl lg:text-7xl">
              LoveQR
            </h1>
            <p className="mt-5 max-w-2xl text-xl leading-8 text-zinc-600">
              Create a beautiful story page, generate a QR code, and let a scan open a tiny interactive scrapbook for someone special.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link className="primary-button" href="/admin">
                Open dashboard <FiArrowRight />
              </Link>
              <Link className="secondary-button" href="/memory/billa">
                View demo
              </Link>
            </div>
            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {features.map((feature) => (
                <div className="rounded-3xl border border-white/80 bg-white/70 p-4 shadow-sm backdrop-blur" key={feature.label}>
                  <feature.icon className="text-2xl text-rose-500" />
                  <p className="mt-3 font-bold">{feature.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-[3rem] bg-rose-200/40 blur-3xl" />
            <div className="relative rounded-[2.5rem] border border-white/80 bg-white/75 p-4 shadow-[0_30px_100px_rgba(244,114,182,0.24)] backdrop-blur">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt="Romantic scrapbook preview"
                className="aspect-[4/5] w-full rounded-[2rem] object-cover"
                src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1200&q=80"
              />
              <div className="absolute bottom-8 left-8 right-8 rounded-3xl bg-white/78 p-4 shadow-lg backdrop-blur">
                <p className="text-sm font-bold text-rose-500">Nabilla Putri Afdar</p>
                <p className="mt-1 text-lg font-black">Every love story is beautiful.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
