import { useEffect, useState } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { projects } from "../data/portfolio";

const animasi = `
@keyframes pd-up { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
@keyframes pd-fade { from { opacity: 0; transform: scale(1.04); } to { opacity: 1; transform: none; } }
@keyframes pd-line { from { width: 0; } to { width: 4rem; } }
.pd-up { animation: pd-up .7s cubic-bezier(.2,.7,.2,1) both; }
.pd-fade { animation: pd-fade .6s ease both; }
.pd-line { animation: pd-line .9s .3s cubic-bezier(.2,.7,.2,1) both; }
@media (prefers-reduced-motion: reduce) { .pd-up, .pd-fade, .pd-line { animation: none; } .pd-line { width: 4rem; } }
`;

function ImageGallery({ images, alt }: { images: string[]; alt: string }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // Foto berganti sendiri tiap 4 detik, berhenti saat kursor di atasnya.
  useEffect(() => {
    if (paused || images.length < 2) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % images.length), 4000);
    return () => clearTimeout(timer);
  }, [index, paused, images.length]);

  if (images.length === 0) {
    return (
      <div className="flex aspect-[16/9] w-full items-center justify-center rounded-2xl border border-line bg-panel">
        <span className="font-display text-8xl font-bold text-accent">{alt.charAt(0)}</span>
      </div>
    );
  }

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="group aspect-[16/9] w-full overflow-hidden rounded-2xl border border-line bg-panel shadow-xl">
        <div key={index} className="pd-fade h-full w-full">
          <img
            src={images[index]}
            alt={alt}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      </div>
      {images.length > 1 && (
        <div className="mt-5 flex justify-center gap-3">
          {images.map((src, i) => (
            <button
              key={src}
              onClick={() => setIndex(i)}
              aria-label={`Lihat foto ${i + 1}`}
              className={`h-14 w-24 overflow-hidden rounded-lg border-2 transition-all duration-300 hover:-translate-y-1 ${
                i === index ? "border-accent" : "border-line opacity-50 hover:opacity-100"
              }`}
            >
              <img src={src} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (index === -1) {
    return <Navigate to="/" replace />;
  }

  const item = projects[index];
  const jeda = (detik: number) => ({ animationDelay: `${detik}s` });
  const kartu =
    "group rounded-2xl border border-line bg-panel p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-lg";
  const lainnya = [1, 2]
    .map((n) => projects[(index + n) % projects.length])
    .filter((p) => p.slug !== item.slug);

  return (
    <div className="min-h-screen overflow-hidden">
      <style>{animasi}</style>
      {/* key={slug} membuat animasi diputar ulang tiap pindah karya */}
      <div key={slug}>
        <header className="relative overflow-hidden bg-paper px-6 pb-40 pt-10 sm:px-10">
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 85% 20%, rgba(255,90,54,.45), transparent 40%), radial-gradient(circle at 5% 100%, rgba(255,90,54,.25), transparent 35%), radial-gradient(rgba(255,255,255,.12) 1px, transparent 1px)",
              backgroundSize: "100% 100%, 100% 100%, 22px 22px",
            }}
          />
          <span
            aria-hidden
            className="pointer-events-none absolute -bottom-6 right-4 select-none font-display text-[9rem] font-bold leading-none text-white opacity-5 sm:text-[16rem]"
          >
            {item.year}
          </span>

          <div className="relative mx-auto max-w-5xl">
            <Link
              to="/#karya"
              className="pd-up inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 font-body text-sm text-white transition-all hover:-translate-x-1 hover:border-accent"
            >
              ← Kembali ke Karya
            </Link>

            <div className="pd-up mt-12 flex items-center gap-4" style={jeda(0.08)}>
              <span className="pd-line block h-[3px] bg-accent" />
              <p className="font-body text-sm uppercase tracking-[0.2em] text-accent">
                Karya {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
              </p>
            </div>

            <h1
              className="pd-up mt-4 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl md:text-7xl"
              style={jeda(0.16)}
            >
              {item.title}
            </h1>

            <p
              className="pd-up mt-5 max-w-2xl font-body text-base leading-relaxed text-white opacity-75 sm:text-lg"
              style={jeda(0.24)}
            >
              {item.description}
            </p>
          </div>
        </header>

        <main className="px-6 pb-20 sm:px-10">
          <div className="pd-up relative mx-auto -mt-28 max-w-5xl" style={jeda(0.32)}>
            <ImageGallery images={item.images} alt={item.title} />
          </div>

          <div className="pd-up mx-auto mt-14 grid max-w-5xl gap-10 md:grid-cols-[1fr_18rem]" style={jeda(0.4)}>
            <section>
              <h2 className="font-display text-3xl font-bold text-paper">Ceritanya</h2>
              <span className="mt-3 block h-1 w-12 rounded-full bg-accent" />
              <p className="mt-6 whitespace-pre-line font-body text-base leading-loose text-paper-dim sm:text-lg">
                {item.story}
              </p>
            </section>

            <aside className="h-fit rounded-2xl border border-line bg-panel p-6 shadow-lg md:sticky md:top-8">
              <p className="font-body text-xs uppercase tracking-[0.2em] text-paper-dim">Tahun</p>
              <p className="mt-1 font-display text-4xl font-bold text-accent">{item.year}</p>

              <p className="mt-6 border-t border-line pt-6 font-body text-xs uppercase tracking-[0.2em] text-paper-dim">
                Yang dipakai
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-line px-3 py-1.5 font-body text-xs text-paper transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              {item.link && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary mt-6 flex w-full justify-center transition-transform hover:-translate-y-1"
                >
                  Lihat karya asli →
                </a>
              )}
            </aside>
          </div>

          <div className="mx-auto mt-20 max-w-5xl border-t border-line pt-10">
            <h2 className="font-display text-2xl font-bold text-paper">Karya lainnya</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {lainnya.map((p) => (
                <Link key={p.slug} to={`/karya/${p.slug}`} className={kartu}>
                  <span className="font-body text-xs text-paper-dim">{p.year}</span>
                  <span className="mt-2 block font-display text-xl font-bold text-paper group-hover:text-accent">
                    {p.title} →
                  </span>
                  <span className="mt-2 block font-body text-sm leading-relaxed text-paper-dim">
                    {p.description}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}