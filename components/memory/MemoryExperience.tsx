"use client";

import { motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  FiCalendar,
  FiCamera,
  FiClock,
  FiDownload,
  FiGift,
  FiHeart,
  FiMessageCircle,
  FiMoon,
  FiMusic,
  FiPause,
  FiPlay,
  FiShare2,
  FiStar,
  FiVolume2,
} from "react-icons/fi";
import { themes } from "@/lib/themes";
import type { Memory } from "@/lib/types";

const mascotMessages = [
  "Meow~ I saved this chapter for you.",
  "Tap a photo when your heart feels ready.",
  "This memory is glowing today.",
  "I can guard this love letter for you.",
  "You two made ordinary days feel magical.",
  "Stay a little longer. The soft parts are here.",
];

const vowLines = [
  "To keep choosing the same hand.",
  "To remember the tiny ordinary magic.",
  "To make a home out of laughter.",
];

function getTogetherSince(date: string) {
  const start = new Date(date).getTime();
  const diff = Math.max(Date.now() - start, 0);
  const minutes = Math.floor(diff / 60000);
  return {
    days: Math.floor(minutes / 1440),
    hours: Math.floor((minutes % 1440) / 60),
    minutes: minutes % 60,
  };
}

function floatingPieces(count: number) {
  return Array.from({ length: count }, (_, index) => ({
    id: index,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    delay: Math.random() * 5,
    duration: 8 + Math.random() * 9,
    size: 12 + Math.random() * 20,
  }));
}

export function MemoryExperience({ memory }: { memory: Memory }) {
  const theme = themes[memory.theme];
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [letterOpen, setLetterOpen] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);
  const [mascotMood, setMascotMood] = useState<"awake" | "happy" | "sleepy">("awake");
  const [mascotHearts, setMascotHearts] = useState<Array<{ id: number; x: number }>>([]);
  const [counter, setCounter] = useState(() => getTogetherSince(memory.anniversary_date));
  const [bursts, setBursts] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [paws, setPaws] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [mounted, setMounted] = useState(false); // ini
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const pieces = useMemo(
    () => mounted
      ? floatingPieces(memory.animations_enabled ? 30 : 0)
      : [],
    [memory.animations_enabled, mounted],
  );
  const isNight = memory.theme === "starry-night";
  useEffect(() => {
  setMounted(true);
  }, []);

  const anniversary = new Date(memory.anniversary_date);
  const invitationDate = Number.isNaN(anniversary.getTime())
    ? "Our favorite day"
    : new Intl.DateTimeFormat(
      "id-ID",
      {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      }
    ).format(anniversary);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCounter(getTogetherSince(memory.anniversary_date));
    }, 60000);
    return () => window.clearInterval(interval);
  }, [memory.anniversary_date]);

  useEffect(() => {
    fetch("/api/scan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ memoryId: memory.id }),
      keepalive: true,
    }).catch(() => undefined);
  }, [memory.id]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    if (isPlaying) {
      audio.play().catch(() => setIsPlaying(false));
    } else {
      audio.pause();
    }
  }, [isPlaying, volume]);

  useEffect(() => {
    if (!memory.animations_enabled) return;
    const onMove = (event: MouseEvent) => {
      setPaws((items) => [
        ...items.slice(-12),
        { id: Date.now() + Math.random(), x: event.clientX, y: event.clientY },
      ]);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [memory.animations_enabled]);

  useEffect(() => {
    if (!memory.animations_enabled) return;
    const messageTimer = window.setInterval(() => {
      setMessageIndex((index) => (index + 1) % mascotMessages.length);
    }, 6200);
    const moodTimer = window.setInterval(() => {
      setMascotMood((mood) => (mood === "sleepy" ? "awake" : "sleepy"));
    }, 14000);

    return () => {
      window.clearInterval(messageTimer);
      window.clearInterval(moodTimer);
    };
  }, [memory.animations_enabled]);

  function addBurst(event: React.MouseEvent<HTMLElement>) {
    if (!memory.animations_enabled) return;
    setBursts((items) => [
      ...items.slice(-10),
      { id: Date.now(), x: event.clientX, y: event.clientY },
    ]);
  }

  async function share() {
    if (navigator.share) {
      await navigator.share({
        title: memory.couple_names,
        text: memory.love_quote,
        url: window.location.href,
      });
    } else {
      await navigator.clipboard.writeText(window.location.href);
    }
  }

  function petMascot(event: React.MouseEvent<HTMLButtonElement>) {
    event.stopPropagation();
    setMascotMood("happy");
    setMessageIndex(Math.floor(Math.random() * mascotMessages.length));
    setMascotHearts((items) => [
      ...items.slice(-5),
      { id: Date.now(), x: 24 + Math.random() * 62 },
    ]);
    window.setTimeout(() => setMascotMood("awake"), 2200);
  }

  return (
    <div
      className={`relative min-h-screen overflow-hidden bg-linear-to-br ${theme.background}`}
      onClick={addBurst}
    >
      {memory.music_url ? <audio ref={audioRef} loop src={memory.music_url} /> : null}

      <div className="pointer-events-none fixed inset-0 z-0 opacity-80">
        <div className="absolute inset-0 memory-paper-texture" />
        <div className="absolute left-1/2 top-0 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-white/35 blur-3xl" />
        <div className="absolute -left-32 top-1/3 h-80 w-80 rounded-full bg-pink-200/35 blur-3xl" />
        <div className="absolute -right-24 bottom-12 h-96 w-96 rounded-full bg-violet-200/30 blur-3xl" />
      </div>

      {memory.animations_enabled ? (
        <>
          <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
            {pieces.map((piece, index) => (
              <motion.span
                animate={{
                  y: ["110vh", "-15vh"],
                  x: [0, index % 2 ? 40 : -36, 0],
                  rotate: [0, index % 2 ? 18 : -18, 0],
                  opacity: [0, 0.85, 0],
                }}
                className="absolute text-pink-400/55 drop-shadow-sm"
                initial={false}
                key={piece.id}
                style={{
                  left: piece.left,
                  top: piece.top,
                  fontSize: piece.size,
                }}
                transition={{
                  duration: piece.duration,
                  delay: piece.delay,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                {index % 5 === 0 ? "✦" : index % 4 === 0 ? "♡" : index % 3 === 0 ? "❀" : "♥"}
              </motion.span>
            ))}
            {isNight ? (
              <motion.div
                animate={{ y: [0, -8, 0], rotate: [0, -3, 0] }}
                className="absolute right-8 top-10 text-7xl text-violet-100/80"
                transition={{ duration: 5, repeat: Infinity }}
              >
                <FiMoon />
              </motion.div>
            ) : null}
          </div>
          {bursts.map((burst) => (
            <motion.div
              animate={{ scale: 2.8, opacity: 0, y: -30 }}
              className="pointer-events-none fixed z-50 text-2xl"
              initial={{ scale: 0, opacity: 1, y: 0 }}
              key={burst.id}
              style={{ left: burst.x, top: burst.y }}
              transition={{ duration: 0.9 }}
            >
              💗
            </motion.div>
          ))}
          {paws.map((paw) => (
            <motion.div
              animate={{ opacity: 0, scale: 1.3, y: -8 }}
              className="pointer-events-none fixed z-40 text-xs font-black text-rose-400/45"
              initial={{ opacity: 0.7, scale: 0.8 }}
              key={paw.id}
              style={{ left: paw.x, top: paw.y }}
              transition={{ duration: 1.1 }}
            >
              ♡
            </motion.div>
          ))}
        </>
      ) : null}

      <main className="relative z-10 mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-8">
        <section className="relative grid min-h-[94svh] content-center gap-8 py-8 md:grid-cols-[1fr_0.86fr] md:items-center">
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-3 rounded-full border border-white/80 bg-white/65 px-4 py-2 text-sm font-black text-rose-600 shadow-sm backdrop-blur">
              <FiHeart /> You are invited into this memory
            </div>

            <motion.div
              animate={{ opacity: 1, scale: 1 }}
              className="mt-7 max-w-2xl rounded-[2.25rem] border border-white/80 bg-white/58 p-6 shadow-[0_28px_110px_rgba(244,114,182,0.2)] backdrop-blur-xl sm:p-8"
              initial={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.9, delay: 0.1 }}
            >
              <div className="mx-auto mb-5 flex max-w-sm items-center gap-3 text-rose-300">
                <span className="h-px flex-1 bg-current" />
                <FiStar />
                <span className="h-px flex-1 bg-current" />
              </div>
              <p className="text-center text-xs font-black uppercase tracking-[0.3em] text-rose-500">
                Digital Keepsake
              </p>
              <h1 className="invitation-serif mt-5 text-center text-5xl leading-[0.98] sm:text-7xl lg:text-8xl">
                {memory.couple_names}
              </h1>
              <p className="mx-auto mt-6 max-w-xl text-center text-xl font-medium leading-8 opacity-75">
                “{memory.love_quote}”
              </p>
              <div className="mx-auto mt-7 grid max-w-lg gap-3 rounded-[1.75rem] border border-rose-100/80 bg-white/55 p-4 text-center shadow-inner sm:grid-cols-3">
                <div>
                  <FiCalendar className="mx-auto text-rose-500" />
                  <p className="mt-2 text-xs font-black uppercase tracking-[0.18em] opacity-55">Since</p>
                  <p className="mt-1 text-sm font-black">{invitationDate}</p>
                </div>
                <div>
                  <FiGift className="mx-auto text-rose-500" />
                  <p className="mt-2 text-xs font-black uppercase tracking-[0.18em] opacity-55">Theme</p>
                  <p className="mt-1 text-sm font-black">{theme.name}</p>
                </div>
                <div>
                  <FiClock className="mx-auto text-rose-500" />
                  <p className="mt-2 text-xs font-black uppercase tracking-[0.18em] opacity-55">Views</p>
                  <p className="mt-1 text-sm font-black">{memory.view_count} saved</p>
                </div>
              </div>
            </motion.div>

            <p className="mt-6 max-w-2xl text-lg leading-8 opacity-75">{memory.short_description}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button className="memory-action" type="button" onClick={share}>
                <FiShare2 /> Share this page
              </button>
              <button className="memory-action" type="button" onClick={() => window.print()}>
                <FiDownload /> Save as PDF
              </button>
            </div>
          </motion.div>

          <motion.div
            animate={{ opacity: 1, rotate: 1, scale: 1 }}
            className="relative mx-auto w-full max-w-md"
            initial={{ opacity: 0, rotate: -3, scale: 0.94 }}
            transition={{ duration: 0.9, delay: 0.22 }}
          >
            <div className="absolute -inset-5 rounded-[3rem] bg-white/45 blur-2xl" />
            <div className="washi-tape left-9 top-1 z-20 rotate-[-8deg]" />
            <div className="relative rounded-[2.5rem] border border-white/90 bg-white/72 p-3 shadow-[0_35px_120px_rgba(244,114,182,0.34)] backdrop-blur">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt={`${memory.couple_names} cover`}
                className="aspect-[4/5] w-full rounded-[2rem] object-cover"
                src={memory.cover_image_url}
              />
              <div className="absolute inset-x-7 bottom-7 rounded-[1.75rem] border border-white/70 bg-white/78 p-4 text-center shadow-lg backdrop-blur">
                <p className="text-xs font-black uppercase tracking-[0.24em] text-rose-500">
                  {memory.relationship_title}
                </p>
                <p className="invitation-serif mt-1 text-3xl">Our Story</p>
              </div>
            </div>
          </motion.div>
        </section>

        <section className="py-10">
          <motion.div
            className={`${theme.surface} rounded-[2.5rem] border border-white/75 p-5 shadow-[0_24px_90px_rgba(244,114,182,0.16)] backdrop-blur-xl sm:p-7`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <p className="memory-eyebrow text-center">Together For</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {[
                ["Days", counter.days],
                ["Hours", counter.hours],
                ["Minutes", counter.minutes],
              ].map(([label, value], index) => (
                <motion.div
                  className="rounded-[2rem] border border-white/70 bg-white/50 p-6 text-center shadow-inner"
                  key={label}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <p className="invitation-serif text-5xl">{value}</p>
                  <p className="mt-2 text-sm font-black uppercase tracking-[0.22em] opacity-55">
                    {label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        <section className="py-12">
          <div className="mx-auto max-w-3xl text-center">
            <p className="memory-eyebrow">Ceremony Of Us</p>
            <h2 className="memory-title invitation-serif">Promises in small handwriting</h2>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {vowLines.map((line, index) => (
              <motion.div
                className="keepsake-card p-6 text-center"
                initial={{ opacity: 0, y: 26 }}
                key={line}
                transition={{ delay: index * 0.09 }}
                viewport={{ once: true }}
                whileHover={{ y: -6, rotate: index === 1 ? 0 : index ? 1 : -1 }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                <span className="mx-auto grid size-11 place-items-center rounded-full bg-rose-100 text-rose-500">
                  <FiHeart />
                </span>
                <p className="mt-5 text-lg font-black leading-7">{line}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="py-12">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="memory-eyebrow">Photo Gallery</p>
              <h2 className="memory-title invitation-serif">Little saved moments</h2>
            </div>
            <div className="hidden items-center gap-2 rounded-full bg-white/60 px-4 py-2 text-sm font-black text-rose-500 shadow-sm backdrop-blur sm:flex">
              <FiCamera /> Kawaii film roll
            </div>
          </div>
          <div className="filmstrip overflow-hidden rounded-[2.25rem] border border-white/70 bg-white/40 p-4 shadow-[0_26px_90px_rgba(244,114,182,0.16)] backdrop-blur">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {memory.photos.map((photo, index) => (
                <motion.figure
                  className="polaroid group"
                  initial={{ opacity: 0, y: 24, rotate: index % 2 ? 2 : -2 }}
                  key={photo.id}
                  transition={{ delay: index * 0.07 }}
                  viewport={{ once: true, margin: "-80px" }}
                  whileHover={{ y: -10, rotate: 0, scale: 1.02 }}
                  whileInView={{ opacity: 1, y: 0 }}
                >
                  <span className="washi-tape left-1/2 top-0 -translate-x-1/2 rotate-3" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt={photo.caption ?? "Memory photo"}
                    className="aspect-square w-full rounded-xl object-cover"
                    src={photo.url}
                  />
                  <figcaption className="mt-4 truncate text-center text-sm font-black text-zinc-500">
                    {photo.caption ?? "Sweet memory"}
                  </figcaption>
                  <span className="absolute -right-2 -top-2 text-3xl opacity-0 transition group-hover:opacity-100">
                    ✦
                  </span>
                </motion.figure>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12">
          <p className="memory-eyebrow text-center">Timeline</p>
          <h2 className="memory-title invitation-serif text-center">How the story grew</h2>
          <div className="relative mt-10 space-y-8 before:absolute before:left-4 before:top-2 before:h-full before:w-px before:bg-white/80 md:before:left-1/2">
            {memory.timeline_items.map((item, index) => (
              <motion.article
                className={`relative grid gap-4 md:grid-cols-2 ${index % 2 ? "md:text-left" : "md:text-right"}`}
                initial={{ opacity: 0, y: 30 }}
                key={item.id}
                transition={{ duration: 0.65 }}
                viewport={{ once: true }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                <div className={index % 2 ? "md:col-start-2" : ""}>
                  <div className="keepsake-card ml-10 p-5 md:ml-0">
                    <time className="text-sm font-black text-rose-500">
                      {
                      new Intl.DateTimeFormat(
                        "id-ID",
                        {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                          timeZone: "UTC",
                        }
                      ).format(new Date(item.date))
                    }
                    </time>
                    <h3 className="invitation-serif mt-2 text-4xl">{item.title}</h3>
                    <p className="mt-3 leading-7 opacity-70">{item.description}</p>
                    {item.image_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        alt={item.title}
                        className="mt-4 aspect-video w-full rounded-2xl object-cover shadow-lg"
                        src={item.image_url}
                      />
                    ) : null}
                  </div>
                </div>
                <motion.span
                  animate={{ scale: [1, 1.16, 1] }}
                  className="absolute left-0 top-6 grid size-8 place-items-center rounded-full bg-rose-400 text-white shadow-lg md:left-1/2 md:-translate-x-1/2"
                  transition={{ duration: 2.2, repeat: Infinity, delay: index * 0.2 }}
                >
                  ♥
                </motion.span>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="py-14">
          <div className={`${theme.surface} mx-auto max-w-3xl rounded-[2.75rem] border border-white/75 p-5 shadow-[0_28px_100px_rgba(244,114,182,0.2)] backdrop-blur sm:p-8`}>
            <p className="memory-eyebrow text-center">Love Letter</p>
            <h2 className="memory-title invitation-serif text-center">A letter kept close</h2>
            <button
              className="relative mt-8 block w-full rounded-[2.25rem] bg-rose-100/80 p-6 text-left shadow-inner sm:p-8"
              onClick={() => setLetterOpen(true)}
              type="button"
            >
              <motion.div
                animate={{ rotateX: letterOpen ? 160 : 0, y: letterOpen ? -8 : 0 }}
                className="mx-auto h-32 max-w-md origin-top rounded-t-[2rem] bg-linear-to-br from-rose-300 to-pink-200 shadow-lg"
                transition={{ duration: 0.8, type: "spring" }}
              />
              <motion.div
                animate={{ y: letterOpen ? -28 : 0 }}
                className="mx-auto -mt-10 max-w-md rounded-b-[2rem] border border-rose-100 bg-white p-6 shadow-xl"
                transition={{ duration: 0.8, type: "spring" }}
              >
                <p className="typewriter text-lg leading-8 text-zinc-700">
                  {letterOpen ? memory.long_letter : "Tap to open the letter waiting inside..."}
                </p>
              </motion.div>
            </button>
          </div>
        </section>

        <section className="pb-28">
          <div className={`${theme.surface} rounded-[2rem] border border-white/70 p-6 shadow-xl backdrop-blur`}>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="memory-eyebrow">Guest Book</p>
                <h2 className="invitation-serif text-4xl">Leave a tiny blessing</h2>
              </div>
              <FiMessageCircle className="text-3xl text-rose-400" />
            </div>
            <form className="mt-5 grid gap-3 md:grid-cols-[1fr_auto]">
              <input className="field-input" placeholder="Write something sweet..." />
              <button className="primary-button" type="button">
                Send love
              </button>
            </form>
          </div>
        </section>
      </main>

      <div className="fixed bottom-5 left-5 z-30 flex items-center gap-3 rounded-full border border-white/70 bg-white/75 p-2 shadow-xl backdrop-blur">
        <button
          className="icon-button"
          disabled={!memory.music_url}
          onClick={() => setIsPlaying((playing) => !playing)}
          type="button"
        >
          {isPlaying ? <FiPause /> : <FiPlay />}
        </button>
        <FiMusic className="text-rose-500" />
        <FiVolume2 className="hidden text-zinc-500 sm:block" />
        <input
          className="hidden accent-rose-500 sm:block"
          max="1"
          min="0"
          onChange={(event) => setVolume(Number(event.target.value))}
          step="0.05"
          type="range"
          value={volume}
        />
      </div>

      <motion.button
        animate={{
          y: mascotMood === "sleepy" ? [0, 2, 0] : [0, -6, 0],
          rotate: mascotMood === "happy" ? [0, -2, 2, 0] : 0,
        }}
        aria-label="Pet the memory cat mascot"
        className={`cat-companion fixed bottom-5 right-5 z-30 ${mascotMood}`}
        onClick={petMascot}
        transition={{ duration: mascotMood === "happy" ? 0.55 : 2.8, repeat: Infinity }}
        type="button"
      >
        {mascotHearts.map((heart) => (
          <motion.span
            animate={{ opacity: 0, y: -58, scale: 1.6, rotate: 12 }}
            className="cat-reaction-heart"
            initial={{ opacity: 1, y: 0, scale: 0.6 }}
            key={heart.id}
            style={{ left: heart.x }}
            transition={{ duration: 1.1 }}
          >
            ♥
          </motion.span>
        ))}
        <span className="cat-message">
          <span className="cat-message-kicker">
            {mascotMood === "sleepy" ? "sleepy guide" : mascotMood === "happy" ? "happy guide" : "memory guide"}
          </span>
          {mascotMessages[messageIndex]}
        </span>
        <span className="cat-stage" aria-hidden="true">
          <span className="cat-tail" />
          <span className="cat-body">
            <span className="cat-paw left" />
            <span className="cat-paw right" />
          </span>
          <span className="cat-head">
            <span className="cat-ear left" />
            <span className="cat-ear right" />
            <span className="cat-eye left" />
            <span className="cat-eye right" />
            <span className="cat-cheek left" />
            <span className="cat-cheek right" />
            <span className="cat-mouth" />
          </span>
          <span className="cat-z z-one">z</span>
          <span className="cat-z z-two">Z</span>
        </span>
      </motion.button>
    </div>
  );
}
